import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Puzzle,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { EASE_OUT_EXPO } from '../../config';
import { TRANSLATIONS } from '../../data';
import { Language, Theme } from '../../types';
import {
  createShuffledOrder,
  generateSlicedLogoPuzzle,
  PuzzleGridSize,
  SlicedPuzzleAssets,
} from './puzzleCanvas';
import {
  playSelectSound,
  playSwapSound,
  playVictorySound,
} from './puzzleSound';

type GameState = 'READY' | 'PLAYING' | 'SOLVED';

interface BestRecord {
  moves: number;
  seconds: number;
}

type BestRecordsMap = Partial<Record<PuzzleGridSize, BestRecord>>;

interface DragSession {
  pointerId: number;
  sourceSlot: number;
  pieceId: number;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
  active: boolean;
}

const STORAGE_KEY = 'eestec-bl-puzzle-best-v1';
const DRAG_THRESHOLD_PX = 6;

const DIFFICULTIES: { size: PuzzleGridSize; key: 'easy' | 'medium' | 'hard' }[] =
  [
    { size: 2, key: 'easy' },
    { size: 3, key: 'medium' },
    { size: 4, key: 'hard' },
  ];

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function loadBestRecords(): BestRecordsMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as BestRecordsMap;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveBestRecords(records: BestRecordsMap) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

interface LogoPuzzleGameProps {
  language: Language;
  theme: Theme;
}

export function LogoPuzzleGame({ language, theme }: LogoPuzzleGameProps) {
  const t = TRANSLATIONS[language].games;
  const prefersReducedMotion = useReducedMotion();

  const [gridSize, setGridSize] = useState<PuzzleGridSize>(3);
  const [tiles, setTiles] = useState<number[]>(() => createShuffledOrder(9));
  const [gameState, setGameState] = useState<GameState>('READY');
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [activeDrag, setActiveDrag] = useState<DragSession | null>(null);
  const [dragOverSlot, setDragOverSlot] = useState<number | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [assets, setAssets] = useState<SlicedPuzzleAssets | null>(null);
  const [bestRecords, setBestRecords] = useState<BestRecordsMap>(loadBestRecords);
  const [isNewRecord, setIsNewRecord] = useState(false);

  const boardGridRef = useRef<HTMLDivElement | null>(null);
  const dragSessionRef = useRef<DragSession | null>(null);
  const hoverSlotRef = useRef<number | null>(null);
  const suppressClickRef = useRef(false);
  const suppressTimerRef = useRef<number | null>(null);

  const secondsRef = useRef(0);
  secondsRef.current = seconds;

  const gridSizeRef = useRef(gridSize);
  gridSizeRef.current = gridSize;

  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  // Generate or load cached sliced EESTEC logo tiles for current difficulty & theme
  useEffect(() => {
    let active = true;
    generateSlicedLogoPuzzle(gridSize, theme)
      .then((sliced) => {
        if (active) setAssets(sliced);
      })
      .catch(() => {
        if (active) setAssets(null);
      });

    return () => {
      active = false;
    };
  }, [gridSize, theme]);

  // Game timer runs only while actively playing
  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const interval = window.setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [gameState]);

  // Cleanup suppress click timer on unmount
  useEffect(() => {
    return () => {
      if (suppressTimerRef.current !== null) {
        window.clearTimeout(suppressTimerRef.current);
      }
    };
  }, []);

  const placedCount = useMemo(() => {
    let count = 0;
    for (let i = 0; i < tiles.length; i += 1) {
      if (tiles[i] === i) count += 1;
    }
    return count;
  }, [tiles]);

  const clearDragState = useCallback(() => {
    dragSessionRef.current = null;
    hoverSlotRef.current = null;
    setActiveDrag(null);
    setDragOverSlot(null);
  }, []);

  const resetPuzzle = useCallback(
    (targetSize: PuzzleGridSize) => {
      clearDragState();
      setGridSize(targetSize);
      setTiles(createShuffledOrder(targetSize * targetSize));
      setGameState('READY');
      setMoves(0);
      setSeconds(0);
      setSelectedSlot(null);
      setShowPreview(false);
      setIsNewRecord(false);
    },
    [clearDragState],
  );

  const performSwap = useCallback(
    (slotA: number, slotB: number) => {
      if (gameState === 'SOLVED' || slotA === slotB) return;

      const nextTiles = [...tiles];
      const temp = nextTiles[slotA];
      nextTiles[slotA] = nextTiles[slotB];
      nextTiles[slotB] = temp;

      const nextMoves = moves + 1;
      const landedCorrect =
        nextTiles[slotA] === slotA || nextTiles[slotB] === slotB;
      const solved = nextTiles.every((pieceId, index) => pieceId === index);

      setTiles(nextTiles);
      setMoves(nextMoves);
      setSelectedSlot(null);
      clearDragState();

      if (solved) {
        setGameState('SOLVED');
        setShowPreview(false);
        playVictorySound(soundEnabled);

        const elapsed = secondsRef.current;
        const currentBest = bestRecords[gridSize];
        const beatRecord =
          !currentBest ||
          nextMoves < currentBest.moves ||
          (nextMoves === currentBest.moves && elapsed < currentBest.seconds);

        if (beatRecord) {
          const updated: BestRecordsMap = {
            ...bestRecords,
            [gridSize]: { moves: nextMoves, seconds: elapsed },
          };
          setBestRecords(updated);
          saveBestRecords(updated);
          setIsNewRecord(true);
        } else {
          setIsNewRecord(false);
        }
      } else {
        if (gameState === 'READY') {
          setGameState('PLAYING');
        }
        playSwapSound(soundEnabled, landedCorrect);
      }
    },
    [bestRecords, clearDragState, gameState, gridSize, moves, soundEnabled, tiles],
  );

  const performSwapRef = useRef(performSwap);
  performSwapRef.current = performSwap;

  // Unified pointer drag-and-drop listeners (works reliably on desktop mouse, trackpad, and touch)
  useEffect(() => {
    const computeSlotAtPoint = (clientX: number, clientY: number): number | null => {
      const boardEl = boardGridRef.current;
      if (!boardEl) return null;
      const rect = boardEl.getBoundingClientRect();
      if (
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom
      ) {
        return null;
      }

      const size = gridSizeRef.current;
      const col = Math.min(
        size - 1,
        Math.max(0, Math.floor(((clientX - rect.left) / rect.width) * size)),
      );
      const row = Math.min(
        size - 1,
        Math.max(0, Math.floor(((clientY - rect.top) / rect.height) * size)),
      );
      return row * size + col;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const session = dragSessionRef.current;
      if (!session || e.pointerId !== session.pointerId) return;

      const dist = Math.hypot(
        e.clientX - session.startX,
        e.clientY - session.startY,
      );

      if (!session.active) {
        if (dist < DRAG_THRESHOLD_PX) return;
        session.active = true;
        setSelectedSlot(null);
        playSelectSound(soundEnabledRef.current);
      }

      session.currentX = e.clientX;
      session.currentY = e.clientY;
      setActiveDrag({ ...session });

      const targetSlot = computeSlotAtPoint(e.clientX, e.clientY);
      if (hoverSlotRef.current !== targetSlot) {
        hoverSlotRef.current = targetSlot;
        setDragOverSlot(targetSlot);
      }
    };

    const handlePointerEnd = (e: PointerEvent) => {
      const session = dragSessionRef.current;
      if (!session || e.pointerId !== session.pointerId) return;

      const wasDragging = session.active;
      const sourceSlot = session.sourceSlot;
      const targetSlot =
        e.type === 'pointerup'
          ? computeSlotAtPoint(e.clientX, e.clientY) ?? hoverSlotRef.current
          : null;

      dragSessionRef.current = null;
      hoverSlotRef.current = null;
      setActiveDrag(null);
      setDragOverSlot(null);

      if (wasDragging) {
        suppressClickRef.current = true;
        if (suppressTimerRef.current !== null) {
          window.clearTimeout(suppressTimerRef.current);
        }
        suppressTimerRef.current = window.setTimeout(() => {
          suppressClickRef.current = false;
          suppressTimerRef.current = null;
        }, 120);

        if (targetSlot !== null && targetSlot !== sourceSlot) {
          performSwapRef.current(sourceSlot, targetSlot);
        }
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerEnd);
    window.addEventListener('pointercancel', handlePointerEnd);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerEnd);
      window.removeEventListener('pointercancel', handlePointerEnd);
    };
  }, []);

  const handleTilePointerDown = (
    e: ReactPointerEvent<HTMLButtonElement>,
    slotIndex: number,
    pieceId: number,
  ) => {
    if (gameState === 'SOLVED' || showPreview) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    const rect = e.currentTarget.getBoundingClientRect();
    dragSessionRef.current = {
      pointerId: e.pointerId,
      sourceSlot: slotIndex,
      pieceId,
      startX: e.clientX,
      startY: e.clientY,
      currentX: e.clientX,
      currentY: e.clientY,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
      width: rect.width,
      height: rect.height,
      active: false,
    };
    hoverSlotRef.current = slotIndex;
  };

  const handleTileClick = (slotIndex: number) => {
    if (suppressClickRef.current) return;
    if (gameState === 'SOLVED' || showPreview) return;

    if (selectedSlot === null) {
      setSelectedSlot(slotIndex);
      playSelectSound(soundEnabled);
      return;
    }

    if (selectedSlot === slotIndex) {
      setSelectedSlot(null);
      return;
    }

    performSwap(selectedSlot, slotIndex);
  };

  const currentBest = bestRecords[gridSize];
  const nextDifficulty: PuzzleGridSize | null =
    gridSize === 2 ? 3 : gridSize === 3 ? 4 : null;

  const isMedium = gridSize === 3;
  const isHard = gridSize === 4;

  const cardTierClasses = isHard
    ? 'border-[#DC2626]/75 dark:border-[#F97316]/75 shadow-[0_0_42px_-4px_rgba(220,38,38,0.44),0_0_20px_-2px_rgba(249,115,22,0.36),inset_0_0_24px_-8px_rgba(239,68,68,0.18)] dark:shadow-[0_0_52px_-4px_rgba(239,68,68,0.52),0_0_24px_-2px_rgba(249,115,22,0.44),inset_0_0_28px_-6px_rgba(249,115,22,0.24)]'
    : isMedium
      ? 'border-orange-500/45 dark:border-orange-400/45 shadow-[0_0_26px_-5px_rgba(249,115,22,0.28),0_0_12px_-3px_rgba(220,38,38,0.15)] dark:shadow-[0_0_32px_-5px_rgba(249,115,22,0.34),0_0_14px_-3px_rgba(239,68,68,0.2)]'
      : 'border-black/10 dark:border-white/10 shadow-sm shadow-black/[0.03] dark:shadow-none';

  return (
    <div className="relative">
      {/* Difficulty-based Glowing / Burning Aura Layers */}
      <AnimatePresence>
        {isMedium && (
          <motion.div
            key="medium-ember-glow"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.65 }
                : { opacity: [0.5, 0.82, 0.5] }
            }
            exit={{ opacity: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.25 }
                : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
            }
            className="pointer-events-none absolute -inset-2 -z-10 rounded-2xl bg-gradient-to-br from-amber-500/22 via-orange-500/18 to-[#DC2626]/20 dark:from-amber-400/24 dark:via-orange-500/24 dark:to-[#EF4444]/24 blur-xl"
          />
        )}

        {isHard && (
          <motion.div
            key="hard-fire-aura"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none absolute inset-0 -z-10"
          >
            {/* Wide Fiery Heat Haze */}
            <motion.div
              animate={
                prefersReducedMotion
                  ? { opacity: 0.85, scale: 1 }
                  : {
                      opacity: [0.68, 1, 0.76, 0.96, 0.68],
                      scale: [0.995, 1.012, 0.998, 1.008, 0.995],
                    }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.2 }
                  : { duration: 2.3, repeat: Infinity, ease: 'easeInOut' }
              }
              className="absolute -inset-3 rounded-2xl bg-gradient-to-tr from-[#DC2626]/42 via-orange-500/34 to-amber-400/32 dark:from-[#EF4444]/48 dark:via-orange-500/42 dark:to-amber-400/36 blur-2xl"
            />

            {/* Tight Intense Burning Rim */}
            <motion.div
              animate={
                prefersReducedMotion
                  ? { opacity: 0.7 }
                  : { opacity: [0.55, 0.92, 0.62, 0.88, 0.55] }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.2 }
                  : { duration: 1.7, repeat: Infinity, ease: 'easeInOut' }
              }
              className="absolute -inset-[3px] rounded-[15px] bg-gradient-to-r from-[#DC2626]/70 via-orange-500/65 to-amber-400/60 dark:from-[#EF4444]/80 dark:via-orange-500/75 dark:to-amber-400/65 blur-[6px]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <section
        aria-labelledby="slagalica-heading"
        className={`relative rounded-xl border bg-white/88 dark:bg-[#111114]/94 overflow-hidden transition-[border-color,box-shadow] duration-300 ${cardTierClasses}`}
      >
        {/* Top Accent Hairline (escalates subtly with difficulty) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 z-20 transition-all duration-300 ${
            isHard
              ? 'h-[2.5px] bg-gradient-to-r from-[#DC2626] via-orange-500 to-amber-400'
              : isMedium
                ? 'h-[2px] bg-gradient-to-r from-[#DC2626]/85 via-orange-400/65 to-amber-300/30'
                : 'h-[2px] bg-gradient-to-r from-[#DC2626]/75 via-[#DC2626]/25 to-transparent'
          }`}
        />

        {/* Subtle Inner Fiery Edge Wash for Medium & Hard */}
        {(isMedium || isHard) && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 bottom-0 z-0 transition-opacity duration-300 ${
              isHard
                ? 'h-24 bg-gradient-to-t from-[#DC2626]/[0.09] via-orange-500/[0.04] to-transparent dark:from-[#EF4444]/[0.14] dark:via-orange-500/[0.07]'
                : 'h-16 bg-gradient-to-t from-orange-500/[0.05] to-transparent dark:from-orange-500/[0.08]'
            }`}
          />
        )}

        {/* Top Game Header & Difficulty Selector (Background Puzzle Icon like Home Activity Cards) */}
        <div className="relative overflow-hidden border-b border-black/10 dark:border-white/10 px-5 py-5 sm:px-7 sm:py-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <Puzzle
            aria-hidden="true"
            strokeWidth={1.2}
            className={`pointer-events-none select-none absolute -right-4 -bottom-6 sm:-right-5 sm:-bottom-7 h-32 w-32 sm:h-40 sm:w-40 -rotate-12 transition-colors duration-300 ${
              isHard
                ? 'text-orange-600/[0.11] dark:text-orange-400/[0.12]'
                : isMedium
                  ? 'text-orange-600/[0.09] dark:text-orange-400/[0.10]'
                  : 'text-[#DC2626]/[0.08] dark:text-[#EF4444]/[0.09]'
            }`}
          />

          <div className="relative z-10 min-w-0">
            <h2
              id="slagalica-heading"
              className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0A0A0B] dark:text-white"
            >
              {t.puzzleTitle}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
              {t.puzzleDescription}
            </p>
          </div>

          {/* Difficulty Segmented Control */}
          <div
            role="group"
            aria-label={t.difficultyLabel}
            className="relative z-10 inline-flex self-start lg:self-auto items-center gap-1 rounded-lg border border-black/10 dark:border-white/12 bg-white/80 dark:bg-[#18181B]/90 backdrop-blur-xs p-1 shrink-0"
          >
            {DIFFICULTIES.map(({ size, key }) => {
              const active = gridSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => resetPuzzle(size)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
                    active
                      ? size === 4
                        ? 'bg-gradient-to-r from-[#DC2626] to-orange-600 text-white shadow-xs'
                        : size === 3
                          ? 'bg-[#DC2626] dark:bg-[#EF4444] text-white shadow-xs'
                          : 'bg-[#DC2626] dark:bg-[#EF4444] text-white shadow-xs'
                      : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0A0A0B] dark:hover:text-white'
                  }`}
                >
                  {t.difficulties[key]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean HUD Strip & Utility Toolbar */}
        <div className="relative z-10 border-b border-black/8 dark:border-white/8 bg-black/[0.015] dark:bg-white/[0.015] px-5 py-3 sm:px-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          {/* Metrics (Zero-pill clean tabular typography) */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[#71717A] dark:text-[#A1A1AA]">
                {t.movesLabel}
              </span>
              <span className="font-mono font-semibold tabular-nums text-[#0A0A0B] dark:text-white">
                {moves}
              </span>
            </div>

            <span
              aria-hidden="true"
              className="text-black/20 dark:text-white/20 select-none"
            >
              ·
            </span>

            <div className="flex items-baseline gap-1.5">
              <span className="text-[#71717A] dark:text-[#A1A1AA]">
                {t.timeLabel}
              </span>
              <span className="font-mono font-semibold tabular-nums text-[#0A0A0B] dark:text-white">
                {formatTime(seconds)}
              </span>
            </div>

            <span
              aria-hidden="true"
              className="text-black/20 dark:text-white/20 select-none"
            >
              ·
            </span>

            <div className="flex items-baseline gap-1.5">
              <span className="text-[#71717A] dark:text-[#A1A1AA]">
                {t.placedLabel}
              </span>
              <span className="font-mono font-semibold tabular-nums text-[#0A0A0B] dark:text-white">
                {placedCount}/{gridSize * gridSize}
              </span>
            </div>

            <span
              aria-hidden="true"
              className="hidden sm:inline text-black/20 dark:text-white/20 select-none"
            >
              ·
            </span>

            <div className="hidden sm:flex items-baseline gap-1.5">
              <span className="text-[#71717A] dark:text-[#A1A1AA]">
                {t.bestLabel}
              </span>
              <span className="font-mono font-semibold tabular-nums text-[#DC2626] dark:text-[#EF4444]">
                {currentBest
                  ? `${currentBest.moves} / ${formatTime(currentBest.seconds)}`
                  : t.noRecordLabel}
              </span>
            </div>
          </div>

          {/* Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                clearDragState();
                setShowPreview((prev) => !prev);
              }}
              disabled={!assets || gameState === 'SOLVED'}
              className={`inline-flex h-8.5 items-center gap-1.5 rounded-md border px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
                showPreview
                  ? 'border-[#DC2626] dark:border-[#EF4444] bg-[#DC2626]/10 dark:bg-[#EF4444]/15 text-[#DC2626] dark:text-[#EF4444]'
                  : 'border-black/12 dark:border-white/15 bg-white/75 dark:bg-white/[0.04] text-[#27272A] dark:text-[#E4E4E7] hover:border-[#DC2626]/60 dark:hover:border-[#EF4444]/60'
              }`}
            >
              {showPreview ? (
                <>
                  <EyeOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.hidePreviewLabel}</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.previewLabel}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => resetPuzzle(gridSize)}
              className="inline-flex h-8.5 items-center gap-1.5 rounded-md border border-black/12 dark:border-white/15 bg-white/75 dark:bg-white/[0.04] hover:border-[#DC2626]/60 dark:hover:border-[#EF4444]/60 hover:text-[#DC2626] dark:hover:text-[#EF4444] px-3 text-xs font-semibold text-[#27272A] dark:text-[#E4E4E7] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.shuffleLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              aria-label={soundEnabled ? t.soundOnAria : t.soundOffAria}
              title={soundEnabled ? t.soundOnAria : t.soundOffAria}
              className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-md border border-black/12 dark:border-white/15 bg-white/75 dark:bg-white/[0.04] hover:border-[#DC2626]/60 dark:hover:border-[#EF4444]/60 text-[#27272A] dark:text-[#E4E4E7] hover:text-[#DC2626] dark:hover:text-[#EF4444] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Interactive Puzzle Board Arena */}
        <div className="relative z-10 p-4 sm:p-7">
          <div className="mx-auto max-w-[780px]">
            <div
              className={`relative w-full aspect-[5/3] rounded-xl overflow-hidden transition-all duration-300 ${
                gameState === 'SOLVED'
                  ? 'ring-2 ring-[#DC2626] dark:ring-[#EF4444] shadow-lg shadow-[#DC2626]/15 dark:shadow-[#EF4444]/15 bg-transparent p-0'
                  : 'border border-black/12 dark:border-white/12 bg-black/[0.04] dark:bg-white/[0.03] p-1.5 sm:p-2'
              }`}
            >
              {!assets ? (
                <div className="flex h-full w-full items-center justify-center text-sm text-[#71717A] dark:text-[#A1A1AA]">
                  {t.loadingLogoLabel}
                </div>
              ) : (
                <div
                  ref={boardGridRef}
                  style={{
                    gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
                    gridTemplateRows: `repeat(${gridSize}, minmax(0, 1fr))`,
                  }}
                  className={`grid h-full w-full transition-all duration-300 ${
                    gameState === 'SOLVED' ? 'gap-0' : 'gap-1 sm:gap-1.5'
                  }`}
                >
                  {tiles.map((pieceId, slotIndex) => {
                    const isSelected = selectedSlot === slotIndex;
                    const isDraggedSource =
                      activeDrag !== null && activeDrag.sourceSlot === slotIndex;
                    const isDropTarget =
                      activeDrag !== null &&
                      dragOverSlot === slotIndex &&
                      activeDrag.sourceSlot !== slotIndex;

                    return (
                      <motion.button
                        key={pieceId}
                        layout={!prefersReducedMotion && activeDrag === null}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.2,
                          ease: EASE_OUT_EXPO,
                        }}
                        type="button"
                        onPointerDown={(e) =>
                          handleTilePointerDown(e, slotIndex, pieceId)
                        }
                        onClick={() => handleTileClick(slotIndex)}
                        aria-label={`${t.tileAria} ${slotIndex + 1}`}
                        aria-pressed={isSelected}
                        className={`group relative h-full w-full overflow-hidden select-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#DC2626] ${
                          gameState === 'SOLVED'
                            ? 'rounded-none cursor-default'
                            : 'rounded-[5px] sm:rounded-md touch-none cursor-grab active:cursor-grabbing border border-black/10 dark:border-white/12'
                        } ${
                          isDraggedSource
                            ? 'opacity-30 scale-[0.97] border-dashed border-[#DC2626]/65 dark:border-[#EF4444]/65'
                            : isSelected
                              ? 'z-20 ring-2 ring-[#DC2626] dark:ring-[#EF4444] scale-[1.02] shadow-md'
                              : isDropTarget
                                ? 'z-20 ring-2 ring-[#DC2626] dark:ring-[#EF4444] scale-[1.02] brightness-105 shadow-sm'
                                : gameState !== 'SOLVED'
                                  ? 'hover:brightness-[1.04] hover:border-[#DC2626]/45 dark:hover:border-[#EF4444]/45'
                                  : ''
                        }`}
                      >
                        <img
                          src={assets.tileUrls[pieceId]}
                          alt=""
                          draggable={false}
                          className="h-full w-full object-cover pointer-events-none block select-none"
                        />
                      </motion.button>
                    );
                  })}
                </div>
              )}

              {/* Toggleable Complete Logo Reference Preview Overlay */}
              <AnimatePresence>
                {showPreview && assets && gameState !== 'SOLVED' && (
                  <motion.button
                    type="button"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    onClick={() => setShowPreview(false)}
                    aria-label={t.hidePreviewLabel}
                    className="absolute inset-0 z-30 h-full w-full cursor-pointer bg-black/10 backdrop-blur-[1px] p-1.5 sm:p-2"
                  >
                    <img
                      src={assets.previewUrl}
                      alt="EESTEC LC Banja Luka"
                      className="h-full w-full rounded-lg object-cover shadow-lg ring-1 ring-black/15 dark:ring-white/20"
                    />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            {/* Quiet Instruction Line OR Celebratory Completion Bar (Never Obscures Assembled Logo) */}
            <AnimatePresence mode="wait">
              {gameState === 'SOLVED' ? (
                <motion.div
                  key="solved-banner"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                  className="mt-5 rounded-xl border border-[#DC2626]/30 dark:border-[#EF4444]/35 bg-[#DC2626]/[0.05] dark:bg-[#EF4444]/[0.08] px-4 py-4 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DC2626] dark:bg-[#EF4444] text-white">
                      <Trophy className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <p className="font-display text-base font-bold text-[#0A0A0B] dark:text-white">
                          {t.solvedTitle}
                        </p>
                        {isNewRecord && (
                          <>
                            <span
                              aria-hidden="true"
                              className="text-[#DC2626]/40 dark:text-[#EF4444]/50"
                            >
                              ·
                            </span>
                            <span className="text-xs font-semibold text-[#DC2626] dark:text-[#EF4444]">
                              {t.newRecordLabel}
                            </span>
                          </>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] tabular-nums">
                        {t.movesLabel}:{' '}
                        <strong className="text-[#0A0A0B] dark:text-white">
                          {moves}
                        </strong>{' '}
                        · {t.timeLabel}:{' '}
                        <strong className="text-[#0A0A0B] dark:text-white">
                          {formatTime(seconds)}
                        </strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => resetPuzzle(gridSize)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] dark:bg-[#DC2626] dark:hover:bg-[#EF4444] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                    >
                      <RotateCcw
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{t.playAgainLabel}</span>
                    </button>

                    {nextDifficulty && (
                      <button
                        type="button"
                        onClick={() => resetPuzzle(nextDifficulty)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.05] hover:border-[#DC2626] dark:hover:border-[#EF4444] hover:text-[#DC2626] dark:hover:text-[#EF4444] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0A0A0B] dark:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                      >
                        <span>{t.nextDifficultyLabel}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.p
                  key="hint-line"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 text-center text-xs text-[#71717A] dark:text-[#A1A1AA]"
                >
                  {selectedSlot !== null
                    ? t.selectedTileHint
                    : t.puzzleHintInstruction}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Floating Dragged Tile Ghost (Pointer Drag-and-Drop on PC & Touch) */}
      {activeDrag && assets && (
        <div
          aria-hidden="true"
          style={{
            width: activeDrag.width,
            height: activeDrag.height,
            transform: `translate3d(${activeDrag.currentX - activeDrag.offsetX}px, ${activeDrag.currentY - activeDrag.offsetY}px, 0) scale(1.04)`,
          }}
          className="fixed left-0 top-0 z-50 pointer-events-none rounded-md overflow-hidden ring-2 ring-[#DC2626] dark:ring-[#EF4444] shadow-2xl shadow-black/35 will-change-transform"
        >
          <img
            src={assets.tileUrls[activeDrag.pieceId]}
            alt=""
            draggable={false}
            className="h-full w-full object-cover block select-none"
          />
        </div>
      )}
    </div>
  );
}
