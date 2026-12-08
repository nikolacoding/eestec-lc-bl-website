import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  Gift,
  Heart,
  Play,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { EASE_OUT_EXPO } from '../../config';
import { TRANSLATIONS } from '../../data';
import { Language } from '../../types';
import { FallingSnowOverlay } from './CardAmbientEffects';
import {
  generatePairsForLevel,
  generateRoundForLevel,
  SantaPair,
  SantaRound,
  STAGE_MULTIPLIERS,
} from './secretSantaData';
import {
  playGiftCorrectSound,
  playGiftWrongSound,
  playLevelClearSound,
  playSantaGameOverSound,
} from './secretSantaSound';

type SantaPhase =
  | 'TITLE_MENU'
  | 'MEMORIZE'
  | 'RECALL'
  | 'LEVEL_CLEARED'
  | 'GAME_OVER';

const STORAGE_KEY = 'eestec-bl-secret-santa-best-v1';
const MAX_LIVES = 3;

const GIFT_PALETTES = [
  {
    box: '#DC2626',
    lid: '#EF4444',
    ribbon: '#FEF3C7',
    bow: '#FDE68A',
  },
  {
    box: '#059669',
    lid: '#10B981',
    ribbon: '#FEE2E2',
    bow: '#FECACA',
  },
  {
    box: '#2563EB',
    lid: '#3B82F6',
    ribbon: '#FEF9C3',
    bow: '#FDE047',
  },
  {
    box: '#D97706',
    lid: '#F59E0B',
    ribbon: '#FFFFFF',
    bow: '#FEF2F2',
  },
  {
    box: '#7C3AED',
    lid: '#8B5CF6',
    ribbon: '#FCE7F3',
    bow: '#FBCFE8',
  },
] as const;

function loadBestLevel(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveBestLevel(level: number) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(level));
  } catch {
    // Ignore storage quota errors
  }
}

function getMemorizeDurationMs(level: number): number {
  return Math.min(24000, 4200 + level * 2200);
}

function getGiftGridClass(count: number): string {
  if (count <= 2) return 'grid-cols-2 max-w-md mx-auto';
  if (count <= 4) return 'grid-cols-2 sm:grid-cols-4 max-w-2xl mx-auto';
  if (count <= 6) return 'grid-cols-2 sm:grid-cols-3 max-w-2xl mx-auto';
  if (count <= 8) return 'grid-cols-2 sm:grid-cols-4 max-w-3xl mx-auto';
  if (count <= 12) return 'grid-cols-3 sm:grid-cols-4 max-w-4xl mx-auto';
  return 'grid-cols-3 sm:grid-cols-4 md:grid-cols-5 max-w-4xl mx-auto';
}

interface GiftBoxSvgProps {
  paletteIndex: number;
  isMatched: boolean;
  isWrong: boolean;
}

function GiftBoxSvg({ paletteIndex, isMatched, isWrong }: GiftBoxSvgProps) {
  const palette = GIFT_PALETTES[paletteIndex % GIFT_PALETTES.length];
  const boxColor = isMatched
    ? '#10B981'
    : isWrong
      ? '#991B1B'
      : palette.box;
  const lidColor = isMatched
    ? '#34D399'
    : isWrong
      ? '#DC2626'
      : palette.lid;
  const ribbonColor = isMatched
    ? '#ECFDF5'
    : isWrong
      ? '#FEE2E2'
      : palette.ribbon;
  const bowColor = isMatched
    ? '#A7F3D0'
    : isWrong
      ? '#FCA5A5'
      : palette.bow;

  return (
    <svg
      viewBox="0 0 80 76"
      aria-hidden="true"
      className="h-14 w-14 sm:h-16 sm:w-16 overflow-visible"
    >
      {/* Lid + Bow group (lifts slightly when matched!) */}
      <g
        style={{
          transform: isMatched ? 'translateY(-6px) rotate(-5deg)' : undefined,
          transformOrigin: '40px 26px',
          transition: 'transform 240ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Bow loops */}
        <path
          d="M40 20 C31 8, 20 11, 24 20 C27 24, 36 22, 40 20 Z"
          fill={bowColor}
        />
        <path
          d="M40 20 C49 8, 60 11, 56 20 C53 24, 44 22, 40 20 Z"
          fill={bowColor}
        />
        {/* Lid bar */}
        <rect x="11" y="20" width="58" height="13" rx="3.5" fill={lidColor} />
        {/* Lid vertical ribbon */}
        <rect x="35" y="20" width="10" height="13" fill={ribbonColor} />
        {/* Bow center knot */}
        <circle cx="40" cy="20" r="4.2" fill={ribbonColor} />
      </g>

      {/* Main gift box body */}
      <rect x="15" y="34" width="50" height="36" rx="4.5" fill={boxColor} />
      {/* Vertical ribbon on body */}
      <rect x="35" y="34" width="10" height="36" fill={ribbonColor} />
      {/* Subtle horizontal ribbon accent */}
      <rect
        x="15"
        y="48"
        width="50"
        height="7"
        fill={ribbonColor}
        fillOpacity="0.88"
      />
      {/* Soft top edge shadow under lid */}
      <rect
        x="15"
        y="34"
        width="50"
        height="3.5"
        fill="#000000"
        fillOpacity="0.14"
      />
    </svg>
  );
}

interface SecretSantaGameProps {
  language: Language;
}

export function SecretSantaGame({ language }: SecretSantaGameProps) {
  const t = TRANSLATIONS[language].games;
  const ts = t.secretSanta;
  const prefersReducedMotion = useReducedMotion();

  const [phase, setPhase] = useState<SantaPhase>('TITLE_MENU');
  const [level, setLevel] = useState(1);
  const [lives, setLives] = useState(MAX_LIVES);
  const [pairs, setPairs] = useState<SantaPair[]>([]);
  const [round, setRound] = useState<SantaRound | null>(null);
  const [promptIndex, setPromptIndex] = useState(0);
  const [matchedNames, setMatchedNames] = useState<string[]>([]);
  const [wrongNames, setWrongNames] = useState<string[]>([]);
  const [shakingName, setShakingName] = useState<string | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [memorizeProgress, setMemorizeProgress] = useState(100);
  const [bestLevel, setBestLevel] = useState<number>(loadBestLevel);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const timersRef = useRef<number[]>([]);
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  const bestLevelRef = useRef(bestLevel);
  bestLevelRef.current = bestLevel;

  const clearScheduledTimers = useCallback(() => {
    for (let i = 0; i < timersRef.current.length; i += 1) {
      window.clearTimeout(timersRef.current[i]);
    }
    timersRef.current = [];
  }, []);

  const scheduleTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((item) => item !== id);
      fn();
    }, ms);
    timersRef.current.push(id);
  }, []);

  useEffect(() => {
    return () => clearScheduledTimers();
  }, [clearScheduledTimers]);

  const recordLevelIfBest = useCallback((candidateLevel: number) => {
    if (candidateLevel > bestLevelRef.current) {
      bestLevelRef.current = candidateLevel;
      setBestLevel(candidateLevel);
      saveBestLevel(candidateLevel);
      setIsNewRecord(true);
    }
  }, []);

  const beginRecallRound = useCallback(
    (targetLevel: number, targetRoundIdx: number, levelPairs: SantaPair[]) => {
      const builtRound = generateRoundForLevel(
        targetLevel,
        targetRoundIdx,
        levelPairs,
      );
      setRound(builtRound);
      setPromptIndex(0);
      setMatchedNames([]);
      setWrongNames([]);
      setShakingName(null);
      setIsLocked(false);
      setPhase('RECALL');
    },
    [],
  );

  const startLevel = useCallback(
    (targetLevel: number) => {
      clearScheduledTimers();
      const levelPairs = generatePairsForLevel(targetLevel);
      setLevel(targetLevel);
      setPairs(levelPairs);
      setRound(null);
      setPromptIndex(0);
      setMatchedNames([]);
      setWrongNames([]);
      setShakingName(null);
      setIsLocked(false);
      setMemorizeProgress(100);
      setPhase('MEMORIZE');
    },
    [clearScheduledTimers],
  );

  const startNewGame = useCallback(() => {
    clearScheduledTimers();
    setLives(MAX_LIVES);
    setIsNewRecord(false);
    startLevel(1);
  }, [clearScheduledTimers, startLevel]);

  // Smooth countdown timer during MEMORIZE phase (can be skipped anytime with "I'm ready")
  useEffect(() => {
    if (phase !== 'MEMORIZE' || pairs.length === 0) return;

    const totalMs = getMemorizeDurationMs(level);
    const startAt = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startAt;
      const pct = Math.max(0, 100 - (elapsed / totalMs) * 100);
      setMemorizeProgress(pct);

      if (elapsed >= totalMs) {
        beginRecallRound(level, 0, pairs);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [beginRecallRound, level, pairs, phase]);

  const handleGiftClick = (giftName: string) => {
    if (phase !== 'RECALL' || !round || isLocked) return;
    if (matchedNames.includes(giftName) || wrongNames.includes(giftName)) return;

    const currentPrompt = round.prompts[promptIndex];
    if (!currentPrompt) return;

    if (giftName === currentPrompt.target) {
      playGiftCorrectSound(soundEnabledRef.current);
      const nextMatched = [...matchedNames, giftName];
      setMatchedNames(nextMatched);
      setIsLocked(true);

      const hasMorePrompts = promptIndex + 1 < round.prompts.length;
      if (hasMorePrompts) {
        scheduleTimeout(() => {
          setPromptIndex((prev) => prev + 1);
          setWrongNames([]);
          setIsLocked(false);
        }, 440);
        return;
      }

      // All pairs in the current round were matched!
      const hasMoreRounds = round.roundIndex + 1 < STAGE_MULTIPLIERS.length;
      if (hasMoreRounds) {
        scheduleTimeout(() => {
          beginRecallRound(level, round.roundIndex + 1, pairs);
        }, 560);
        return;
      }

      // All 3 rounds (2×, 2×, 4×) of this level cleared!
      recordLevelIfBest(level);
      playLevelClearSound(soundEnabledRef.current);
      scheduleTimeout(() => {
        setPhase('LEVEL_CLEARED');
        scheduleTimeout(() => {
          startLevel(level + 1);
        }, 1150);
      }, 420);
      return;
    }

    // Wrong gift clicked
    playGiftWrongSound(soundEnabledRef.current);
    const nextLives = lives - 1;
    setLives(nextLives);
    setWrongNames((prev) => [...prev, giftName]);
    setShakingName(giftName);

    scheduleTimeout(() => {
      setShakingName((curr) => (curr === giftName ? null : curr));
    }, 360);

    if (nextLives <= 0) {
      setIsLocked(true);
      recordLevelIfBest(level);
      scheduleTimeout(() => {
        playSantaGameOverSound(soundEnabledRef.current);
        setPhase('GAME_OVER');
      }, 360);
    }
  };

  const currentPrompt =
    phase === 'RECALL' && round ? round.prompts[promptIndex] : null;

  return (
    <section
      aria-labelledby="secret-santa-heading"
      className="relative rounded-2xl border border-emerald-700/20 dark:border-sky-300/20 bg-gradient-to-br from-[#EEF6FF] via-[#F8FAFC] to-[#ECFDF5] dark:from-[#0E1622] dark:via-[#10191C] dark:to-[#161116] overflow-hidden shadow-sm shadow-sky-950/[0.06] dark:shadow-[0_14px_36px_-16px_rgba(125,211,252,0.16)]"
    >
      {/* Live Falling Snow Across Entire Game Card */}
      <FallingSnowOverlay density="arena" />

      {/* Festive Top Ribbon (Holly Red -> Warm Gold -> Pine Green) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] bg-gradient-to-r from-[#B91C1C] via-[#D97706] to-[#15803D]"
      />

      {/* Header with Background Gift Watermark */}
      <div className="relative z-10 overflow-hidden border-b border-slate-800/10 dark:border-sky-200/15 px-5 py-5 sm:px-7 sm:py-6">
        <Gift
          aria-hidden="true"
          strokeWidth={1.2}
          className="pointer-events-none select-none absolute -right-4 -bottom-6 sm:-right-5 sm:-bottom-7 h-32 w-32 sm:h-40 sm:w-40 -rotate-12 text-[#B91C1C]/[0.1] dark:text-[#EF4444]/[0.12]"
        />

        <div className="relative z-10 min-w-0">
          <h2
            id="secret-santa-heading"
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111C24] dark:text-[#F8FAFC]"
          >
            {ts.title}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#425360] dark:text-[#A8B8C4] leading-relaxed">
            {ts.description}
          </p>
        </div>
      </div>

      {/* Festive HUD Strip & Utility Controls */}
      <div className="relative z-10 border-b border-slate-800/10 dark:border-sky-200/12 bg-white/40 dark:bg-black/20 backdrop-blur-[1px] px-5 py-3 sm:px-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[#71717A] dark:text-[#A1A1AA]">
              {ts.levelLabel}
            </span>
            <span className="font-mono font-bold tabular-nums text-[#0A0A0B] dark:text-white">
              {level}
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
              {ts.roundLabel}
            </span>
            <span className="font-mono font-semibold tabular-nums text-[#0A0A0B] dark:text-white">
              {round
                ? `${round.roundIndex + 1}/${STAGE_MULTIPLIERS.length}`
                : `1/${STAGE_MULTIPLIERS.length}`}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="text-black/20 dark:text-white/20 select-none"
          >
            ·
          </span>

          <div
            className="flex items-center gap-1.5"
            aria-label={`${ts.livesLabel}: ${lives}/${MAX_LIVES}`}
          >
            <span className="text-[#71717A] dark:text-[#A1A1AA]">
              {ts.livesLabel}
            </span>
            <span className="inline-flex items-center gap-1">
              {Array.from({ length: MAX_LIVES }).map((_, idx) => {
                const active = idx < lives;
                return (
                  <Heart
                    key={idx}
                    aria-hidden="true"
                    className={`h-4 w-4 transition-all duration-200 ${
                      active
                        ? 'fill-[#DC2626] text-[#DC2626] dark:fill-[#EF4444] dark:text-[#EF4444] scale-100'
                        : 'fill-transparent text-black/20 dark:text-white/20 scale-90'
                    }`}
                  />
                );
              })}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="hidden sm:inline text-black/20 dark:text-white/20 select-none"
          >
            ·
          </span>

          <div className="hidden sm:flex items-baseline gap-1.5">
            <span className="text-[#45564D]/80 dark:text-[#A7B8B0]">
              {ts.bestLevelLabel}
            </span>
            <span className="font-mono font-semibold tabular-nums text-[#B45309] dark:text-[#FBBF24]">
              {bestLevel > 0 ? `${ts.levelLabel} ${bestLevel}` : t.noRecordLabel}
            </span>
          </div>
        </div>

        {/* Utility Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          {phase !== 'TITLE_MENU' && (
            <button
              type="button"
              onClick={startNewGame}
              className="inline-flex h-8.5 items-center gap-1.5 rounded-md border border-emerald-800/15 dark:border-emerald-400/20 bg-white/80 dark:bg-white/[0.04] hover:border-[#B91C1C]/60 dark:hover:border-[#F87171]/60 hover:text-[#B91C1C] dark:hover:text-[#F87171] px-3 text-xs font-semibold text-[#14201A] dark:text-[#E4EAE7] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{ts.restartLabel}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-label={soundEnabled ? t.soundOnAria : t.soundOffAria}
            title={soundEnabled ? t.soundOnAria : t.soundOffAria}
            className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-md border border-emerald-800/15 dark:border-emerald-400/20 bg-white/80 dark:bg-white/[0.04] hover:border-[#B91C1C]/60 dark:hover:border-[#F87171]/60 text-[#14201A] dark:text-[#E4EAE7] hover:text-[#B91C1C] dark:hover:text-[#F87171] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Main Festive Play Arena */}
      <div className="relative z-10 p-5 sm:p-8 min-h-[380px] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {/* 1. TITLE MENU */}
          {phase === 'TITLE_MENU' && (
            <motion.div
              key="santa-title"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="mx-auto max-w-md text-center py-4"
            >
              <div className="mx-auto mb-4 flex justify-center">
                <GiftBoxSvg paletteIndex={0} isMatched={false} isWrong={false} />
              </div>

              <h3 className="font-display text-2xl font-bold text-[#0A0A0B] dark:text-white">
                {ts.title}
              </h3>

              <ul className="mt-4 space-y-2 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                <li>{ts.rulesLine1}</li>
                <li>{ts.rulesLine2}</li>
                <li>{ts.rulesLine3}</li>
              </ul>

              <button
                type="button"
                onClick={startNewGame}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] dark:bg-[#DC2626] dark:hover:bg-[#EF4444] px-6 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                <Play className="h-4 w-4 fill-current shrink-0" aria-hidden="true" />
                <span>{ts.startButton}</span>
              </button>
            </motion.div>
          )}

          {/* 2. MEMORIZE PAIRS PHASE */}
          {phase === 'MEMORIZE' && (
            <motion.div
              key={`santa-memorize-${level}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="mx-auto w-full max-w-2xl text-center space-y-6"
            >
              <div>
                <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#DC2626] dark:text-[#EF4444]">
                  {ts.levelLabel} {level}
                </p>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0A0A0B] dark:text-white">
                  {ts.memorizeTitle}
                </h3>
                <p className="mt-1.5 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                  {ts.memorizeSubtitle}
                </p>
              </div>

              {/* Pairs List */}
              <div
                className={`grid gap-3 ${
                  pairs.length === 1
                    ? 'grid-cols-1 max-w-sm mx-auto'
                    : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {pairs.map((pair, idx) => (
                  <motion.div
                    key={pair.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.24,
                      delay: prefersReducedMotion ? 0 : idx * 0.05,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="flex items-center justify-between gap-3 rounded-xl border border-emerald-700/18 dark:border-emerald-400/20 bg-white/85 dark:bg-emerald-950/35 px-5 py-4 shadow-xs"
                  >
                    <span className="font-display text-lg font-bold text-[#14201A] dark:text-[#F8FAF9] truncate">
                      {pair.first}
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-[#B91C1C] dark:text-[#F87171] shrink-0">
                      <span
                        aria-hidden="true"
                        className="h-px w-4 bg-amber-600/45 dark:bg-amber-400/45"
                      />
                      <Gift className="h-4 w-4" aria-hidden="true" />
                      <span
                        aria-hidden="true"
                        className="h-px w-4 bg-amber-600/45 dark:bg-amber-400/45"
                      />
                    </span>

                    <span className="font-display text-lg font-bold text-[#14201A] dark:text-[#F8FAF9] truncate">
                      {pair.second}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Countdown Progress Bar + Skip Button */}
              <div className="mx-auto max-w-sm space-y-4">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-emerald-900/10 dark:bg-emerald-400/15">
                  <div
                    style={{ width: `${memorizeProgress}%` }}
                    className="h-full bg-gradient-to-r from-[#B91C1C] via-[#D97706] to-[#15803D] transition-[width] duration-75 ease-linear"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => beginRecallRound(level, 0, pairs)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] dark:bg-[#DC2626] dark:hover:bg-[#EF4444] px-5 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                >
                  <span>{ts.readyButton}</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* 3. RECALL PHASE — GIFTS WITH NAMES UNDERNEATH */}
          {phase === 'RECALL' && round && currentPrompt && (
            <motion.div
              key={`santa-recall-${level}-${round.roundIndex}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
              className="w-full space-y-7"
            >
              {/* Active Target Prompt */}
              <div className="text-center space-y-1.5">
                <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#71717A] dark:text-[#A1A1AA]">
                  <span>
                    {ts.roundLabel} {round.roundIndex + 1}/
                    {STAGE_MULTIPLIERS.length}
                  </span>
                  {round.prompts.length > 1 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>
                        {ts.pairProgressLabel} {promptIndex + 1}/
                        {round.prompts.length}
                      </span>
                    </>
                  )}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentPrompt.pairId + currentPrompt.giver}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -5 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                  >
                    <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA]">
                      {ts.promptPrefix}
                    </p>
                    <h3 className="mt-0.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#DC2626] dark:text-[#EF4444]">
                      {currentPrompt.giver}
                    </h3>
                  </motion.div>
                </AnimatePresence>

                <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                  {ts.promptSuffix}
                </p>
              </div>

              {/* Gift Grid */}
              <div className={`grid gap-3.5 sm:gap-4 ${getGiftGridClass(round.gifts.length)}`}>
                {round.gifts.map((gift) => {
                  const isMatched = matchedNames.includes(gift.name);
                  const isWrong = wrongNames.includes(gift.name);
                  const isShaking = shakingName === gift.name;

                  return (
                    <motion.button
                      key={gift.id}
                      type="button"
                      disabled={isMatched || isWrong || isLocked}
                      onClick={() => handleGiftClick(gift.name)}
                      animate={
                        isShaking && !prefersReducedMotion
                          ? { x: [0, -7, 7, -5, 5, 0] }
                          : { x: 0 }
                      }
                      transition={{ duration: 0.32 }}
                      aria-label={`${ts.giftAriaPrefix} ${gift.name}`}
                      className={`group relative flex flex-col items-center justify-center rounded-xl border px-3 py-4 sm:py-5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] ${
                        isMatched
                          ? 'border-emerald-500/65 bg-emerald-500/[0.1] dark:bg-emerald-500/[0.15] cursor-default'
                          : isWrong
                            ? 'border-[#DC2626]/50 bg-[#DC2626]/[0.07] dark:bg-[#EF4444]/[0.1] opacity-55 cursor-not-allowed'
                            : 'border-emerald-800/14 dark:border-emerald-400/18 bg-white/88 dark:bg-emerald-950/30 hover:-translate-y-1 hover:border-amber-500/70 dark:hover:border-amber-400/65 hover:shadow-md hover:shadow-emerald-950/[0.06] dark:hover:shadow-none cursor-pointer'
                      }`}
                    >
                      {/* Corner status marker when matched or wrong */}
                      {isMatched && (
                        <span className="absolute right-2.5 top-2.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white">
                          <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                      )}
                      {isWrong && (
                        <span className="absolute right-2.5 top-2.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#DC2626] text-white">
                          <X className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                      )}

                      <div className="transition-transform duration-200 group-hover:scale-105">
                        <GiftBoxSvg
                          paletteIndex={gift.paletteIndex}
                          isMatched={isMatched}
                          isWrong={isWrong}
                        />
                      </div>

                      <span
                        className={`mt-3 font-display text-sm sm:text-base font-bold tracking-tight text-center leading-tight ${
                          isMatched
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : isWrong
                              ? 'text-[#DC2626] dark:text-[#FCA5A5] line-through'
                              : 'text-[#0A0A0B] dark:text-white'
                        }`}
                      >
                        {gift.name}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* 4. LEVEL CLEARED INTERSTITIAL */}
          {phase === 'LEVEL_CLEARED' && (
            <motion.div
              key={`santa-cleared-${level}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="mx-auto max-w-md text-center py-8 space-y-2.5"
            >
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-400">
                {ts.levelLabel} {level}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#0A0A0B] dark:text-white">
                {ts.levelClearedTitle}
              </h3>
              <p className="text-sm text-[#52525B] dark:text-[#A1A1AA]">
                {ts.levelClearedSubtitle}
              </p>
            </motion.div>
          )}

          {/* 5. GAME OVER */}
          {phase === 'GAME_OVER' && (
            <motion.div
              key="santa-gameover"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="mx-auto w-full max-w-lg text-center space-y-5 py-2"
            >
              <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#DC2626] dark:bg-[#EF4444] text-white">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-[#0A0A0B] dark:text-white">
                  {ts.gameOverTitle}
                </h3>
                <p className="mt-1.5 text-sm text-[#52525B] dark:text-[#A1A1AA] tabular-nums">
                  {ts.gameOverReachedPrefix}:{' '}
                  <strong className="font-mono text-base text-[#DC2626] dark:text-[#EF4444]">
                    {ts.levelLabel} {level}
                  </strong>
                </p>
                {isNewRecord && (
                  <p className="mt-1 text-xs font-semibold text-[#DC2626] dark:text-[#EF4444]">
                    {ts.newRecordLabel}
                  </p>
                )}
              </div>

              {/* Reveal this level's pairs for closure */}
              {pairs.length > 0 && (
                <div className="rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] px-4 py-4">
                  <p className="text-xs font-medium text-[#71717A] dark:text-[#A1A1AA] mb-2.5">
                    {ts.pairsWereLabel}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm font-semibold text-[#0A0A0B] dark:text-white">
                    {pairs.map((pair) => (
                      <span
                        key={pair.id}
                        className="inline-flex items-center gap-1.5"
                      >
                        <span>{pair.first}</span>
                        <span className="text-[#DC2626] dark:text-[#EF4444]">
                          —
                        </span>
                        <span>{pair.second}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <button
                  type="button"
                  onClick={startNewGame}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] dark:bg-[#DC2626] dark:hover:bg-[#EF4444] px-6 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                >
                  <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{ts.playAgainLabel}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
