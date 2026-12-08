import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Candy,
  Play,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { EASE_OUT_EXPO } from '../../config';
import { TRANSLATIONS } from '../../data';
import { Language, Theme } from '../../types';
import { FallingCandyOverlay } from './CardAmbientEffects';
import {
  Cloud,
  FallingCandy,
  FloatingText,
  getChildMouthTarget,
  GROUND_Y,
  Particle,
  PLANE_BASE_Y,
  PlaneEntity,
  renderCandyScene,
  WaitingChild,
  WORLD_H,
  WORLD_W,
} from './candyRenderer';
import {
  playCatchCandySound,
  playDropCandySound,
  playEmptyPassPenaltySound,
  playGameOverSound,
  playMissCandySound,
} from './candySound';

type CandyGameState = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';

const STORAGE_KEY = 'eestec-bl-slatkisi-best-v1';
const INITIAL_CANDIES = 10;
const CHILDREN_COUNT = 3;
const MIN_CHILD_SPACING = 148;
const CHILD_MARGIN_X = 92;

// Progressive difficulty bounds (strictly capped!)
const MAX_DIFFICULTY_HITS = 28;
const MIN_PLANE_SPEED = 205;
const MAX_PLANE_SPEED = 510;
const MAX_CHILD_SCALE = 1.05;
const MIN_CHILD_SCALE = 0.56;
const GRAVITY = 880;
const DROP_COOLDOWN_MS = 110;

// Fair skin with a light warm tan (never stark white)
const SKIN_TONES = ['#F5D3B8', '#F0C8A9', '#EBBF9E'] as const;
const SHIRT_VARIANTS = ['red', 'white', 'black'] as const;
const HAIR_COLORS = ['#27272A', '#5C3A21', '#78350F', '#92400E', '#B4833E'] as const;
const CANDY_STYLES: Array<{
  color: string;
  accent: string;
  variant: 'wrapper' | 'mint' | 'drop';
}> = [
  { color: '#DC2626', accent: '#FCA5A5', variant: 'wrapper' },
  { color: '#EC4899', accent: '#F9A8D4', variant: 'wrapper' },
  { color: '#F59E0B', accent: '#FDE68A', variant: 'drop' },
  { color: '#DC2626', accent: '#FFFFFF', variant: 'mint' },
  { color: '#8B5CF6', accent: '#DDD6FE', variant: 'wrapper' },
  { color: '#10B981', accent: '#A7F3D0', variant: 'drop' },
];

function rollShirtDesign(): {
  shirtPrint: WaitingChild['shirtPrint'];
  hasHeart: boolean;
} {
  const roll = Math.random();
  if (roll < 0.4) {
    return { shirtPrint: 'none', hasHeart: false };
  }
  if (roll < 0.6) {
    return { shirtPrint: 'eestec', hasHeart: false };
  }
  if (roll < 0.8) {
    return { shirtPrint: 'BL_CYR', hasHeart: Math.random() < 0.5 };
  }
  return { shirtPrint: 'BL_LAT', hasHeart: Math.random() < 0.5 };
}

function computeDifficulty(hits: number) {
  const t = Math.min(1, Math.max(0, hits / MAX_DIFFICULTY_HITS));
  const eased = 1 - Math.pow(1 - t, 1.65);
  return {
    planeSpeed: MIN_PLANE_SPEED + (MAX_PLANE_SPEED - MIN_PLANE_SPEED) * eased,
    childScale: MAX_CHILD_SCALE - (MAX_CHILD_SCALE - MIN_CHILD_SCALE) * eased,
    speedMultiplier: Number(
      (
        (MIN_PLANE_SPEED + (MAX_PLANE_SPEED - MIN_PLANE_SPEED) * eased) /
        MIN_PLANE_SPEED
      ).toFixed(1),
    ),
  };
}

function loadBestHits(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveBestHits(score: number) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(score));
  } catch {
    // Ignore storage errors
  }
}

function pickRandom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickNonOverlappingX(existingXs: number[]): number {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    const candidate =
      CHILD_MARGIN_X + Math.random() * (WORLD_W - CHILD_MARGIN_X * 2);
    if (existingXs.every((x) => Math.abs(x - candidate) >= MIN_CHILD_SPACING)) {
      return candidate;
    }
  }
  // Fallback evenly distributed slot
  const usable = WORLD_W - CHILD_MARGIN_X * 2;
  let bestX = CHILD_MARGIN_X + usable * 0.5;
  let bestMinDist = -1;
  for (let i = 0; i < 12; i += 1) {
    const candidate = CHILD_MARGIN_X + (usable * (i + 0.5)) / 12;
    const minDist = existingXs.reduce(
      (min, x) => Math.min(min, Math.abs(x - candidate)),
      Infinity,
    );
    if (minDist > bestMinDist) {
      bestMinDist = minDist;
      bestX = candidate;
    }
  }
  return bestX;
}

function createInitialClouds(): Cloud[] {
  return [
    { x: 140, y: 74, scale: 0.9, speed: 12 },
    { x: 430, y: 56, scale: 1.15, speed: 9 },
    { x: 710, y: 112, scale: 0.8, speed: 14 },
    { x: 280, y: 148, scale: 0.72, speed: 10 },
  ];
}

interface SimulationRefState {
  phase: CandyGameState;
  candiesCount: number;
  hits: number;
  streak: number;
  droppedThisPass: boolean;
  lastDropAt: number;
  nextEntityId: number;
  elapsed: number;
  candyPulse: number;
  plane: PlaneEntity;
  children: WaitingChild[];
  candiesInAir: FallingCandy[];
  particles: Particle[];
  floatingTexts: FloatingText[];
  clouds: Cloud[];
}

interface HudSnapshot {
  candies: number;
  hits: number;
  speedMultiplier: number;
}

interface CandyDropGameProps {
  language: Language;
  theme: Theme;
}

export function CandyDropGame({ language, theme }: CandyDropGameProps) {
  const t = TRANSLATIONS[language].games;
  const tc = t.candyGame;

  const [gameState, setGameState] = useState<CandyGameState>('TITLE_MENU');
  const [hud, setHud] = useState<HudSnapshot>({
    candies: INITIAL_CANDIES,
    hits: 0,
    speedMultiplier: 1.0,
  });
  const [bestHits, setBestHits] = useState<number>(loadBestHits);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<Theme>(theme);
  themeRef.current = theme;

  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  const bestHitsRef = useRef(bestHits);
  bestHitsRef.current = bestHits;

  const penaltyLabelRef = useRef(tc.emptyPassPenalty);
  penaltyLabelRef.current = tc.emptyPassPenalty;

  const spawnChild = useCallback(
    (
      nextId: number,
      existingXs: number[],
      scale: number,
      instantSpawn = false,
    ): WaitingChild => {
      const { shirtPrint, hasHeart } = rollShirtDesign();
      return {
        id: nextId,
        x: pickNonOverlappingX(existingXs),
        scale,
        spawnProgress: instantSpawn ? 1 : 0.15,
        gender: Math.random() < 0.5 ? 'male' : 'female',
        skinTone: pickRandom(SKIN_TONES),
        shirtVariant: pickRandom(SHIRT_VARIANTS),
        shirtPrint,
        hasHeart,
        hairColor: pickRandom(HAIR_COLORS),
        phase: Math.random() * Math.PI * 2,
        state: 'WAITING',
        caughtTimer: 0,
      };
    },
    [],
  );

  const buildInitialChildren = useCallback(
    (startId: number, scale: number): WaitingChild[] => {
      const list: WaitingChild[] = [];
      for (let i = 0; i < CHILDREN_COUNT; i += 1) {
        list.push(
          spawnChild(
            startId + i,
            list.map((c) => c.x),
            scale,
            true,
          ),
        );
      }
      return list;
    },
    [spawnChild],
  );

  const simRef = useRef<SimulationRefState | null>(null);
  if (!simRef.current) {
    const diff = computeDifficulty(0);
    simRef.current = {
      phase: 'TITLE_MENU',
      candiesCount: INITIAL_CANDIES,
      hits: 0,
      streak: 0,
      droppedThisPass: false,
      lastDropAt: 0,
      nextEntityId: 100,
      elapsed: 0,
      candyPulse: 0,
      plane: {
        x: -55,
        y: PLANE_BASE_Y,
        dir: 1,
        speed: diff.planeSpeed,
        propAngle: 0,
        hatchTimer: 0,
        bobPhase: 0,
      },
      children: buildInitialChildren(1, diff.childScale),
      candiesInAir: [],
      particles: [],
      floatingTexts: [],
      clouds: createInitialClouds(),
    };
  }

  const syncHud = useCallback((sim: SimulationRefState) => {
    const diff = computeDifficulty(sim.hits);
    setHud({
      candies: sim.candiesCount,
      hits: sim.hits,
      speedMultiplier: diff.speedMultiplier,
    });
  }, []);

  const startNewGame = useCallback(() => {
    const sim = simRef.current;
    if (!sim) return;

    const diff = computeDifficulty(0);
    sim.phase = 'PLAYING';
    sim.candiesCount = INITIAL_CANDIES;
    sim.hits = 0;
    sim.streak = 0;
    sim.droppedThisPass = false;
    sim.lastDropAt = 0;
    sim.candyPulse = 0;
    sim.plane = {
      x: -50,
      y: PLANE_BASE_Y,
      dir: 1,
      speed: diff.planeSpeed,
      propAngle: 0,
      hatchTimer: 0,
      bobPhase: 0,
    };
    sim.children = buildInitialChildren(sim.nextEntityId, diff.childScale);
    sim.nextEntityId += CHILDREN_COUNT + 1;
    sim.candiesInAir = [];
    sim.particles = [];
    sim.floatingTexts = [];

    setIsNewRecord(false);
    setGameState('PLAYING');
    syncHud(sim);
  }, [buildInitialChildren, syncHud]);

  const dropCandy = useCallback(() => {
    const sim = simRef.current;
    if (!sim || sim.phase !== 'PLAYING') return;
    if (sim.candiesCount <= 0) return;

    // Only drop while plane is over the visible arena
    if (sim.plane.x < 18 || sim.plane.x > WORLD_W - 18) return;

    const now = performance.now();
    if (now - sim.lastDropAt < DROP_COOLDOWN_MS) return;
    sim.lastDropAt = now;

    sim.candiesCount -= 1;
    sim.droppedThisPass = true;
    sim.plane.hatchTimer = 0.22;

    const style = pickRandom(CANDY_STYLES);
    const forwardDrift = sim.plane.dir * Math.min(sim.plane.speed * 0.14, 62);

    sim.candiesInAir.push({
      id: sim.nextEntityId++,
      x: sim.plane.x,
      y: sim.plane.y + 18,
      vx: forwardDrift,
      vy: 52,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() > 0.5 ? 1 : -1) * (3.2 + Math.random() * 2.4),
      color: style.color,
      accent: style.accent,
      variant: style.variant,
    });

    // Subtle puff at plane belly
    for (let i = 0; i < 4; i += 1) {
      sim.particles.push({
        x: sim.plane.x + (Math.random() - 0.5) * 10,
        y: sim.plane.y + 16,
        vx: (Math.random() - 0.5) * 35,
        vy: 15 + Math.random() * 25,
        radius: 2.5 + Math.random() * 2,
        color: '#FFFFFF',
        alpha: 0.7,
        life: 0.25,
        maxLife: 0.25,
        gravity: 0,
      });
    }

    playDropCandySound(soundEnabledRef.current);
    syncHud(sim);
  }, [syncHud]);

  // Keyboard support (Space / ArrowDown drops candy while playing)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowDown') {
        const sim = simRef.current;
        if (!sim) return;
        if (sim.phase === 'PLAYING') {
          e.preventDefault();
          dropCandy();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dropCandy]);

  // Main requestAnimationFrame simulation & HiDPI render loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const triggerGameOver = (sim: SimulationRefState) => {
      sim.phase = 'GAME_OVER';
      setGameState('GAME_OVER');
      playGameOverSound(soundEnabledRef.current);

      if (sim.hits > bestHitsRef.current) {
        bestHitsRef.current = sim.hits;
        setBestHits(sim.hits);
        saveBestHits(sim.hits);
        setIsNewRecord(true);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const sim = simRef.current;
      const canvas = canvasRef.current;

      if (sim && canvas) {
        sim.elapsed += dt;
        if (sim.candyPulse > 0) {
          sim.candyPulse = Math.max(0, sim.candyPulse - dt * 3.8);
        }

        // Drift clouds continuously
        for (let i = 0; i < sim.clouds.length; i += 1) {
          const c = sim.clouds[i];
          c.x += c.speed * dt;
          if (c.x > WORLD_W + 75) c.x = -75;
        }

        const diff = computeDifficulty(sim.hits);
        const targetSpeed =
          sim.phase === 'PLAYING' ? diff.planeSpeed : MIN_PLANE_SPEED * 0.72;

        // Smoothly accelerate plane toward target speed
        sim.plane.speed += (targetSpeed - sim.plane.speed) * Math.min(1, dt * 4);
        sim.plane.x += sim.plane.dir * sim.plane.speed * dt;
        sim.plane.bobPhase += dt * 2.8;
        sim.plane.y = PLANE_BASE_Y + Math.sin(sim.plane.bobPhase) * 4;
        sim.plane.propAngle += dt * 36;
        if (sim.plane.hatchTimer > 0) {
          sim.plane.hatchTimer = Math.max(0, sim.plane.hatchTimer - dt);
        }

        // Occasional plane exhaust puff
        if (Math.random() < dt * 11) {
          sim.particles.push({
            x: sim.plane.x - sim.plane.dir * 46,
            y: sim.plane.y + 4 + (Math.random() - 0.5) * 4,
            vx: -sim.plane.dir * (18 + Math.random() * 14),
            vy: (Math.random() - 0.5) * 10,
            radius: 3 + Math.random() * 2.5,
            color:
              themeRef.current === 'dark'
                ? 'rgba(203, 213, 225, 0.45)'
                : 'rgba(255, 255, 255, 0.72)',
            alpha: 0.6,
            life: 0.48,
            maxLife: 0.48,
            gravity: -6,
          });
        }

        // Handle plane turnaround at left/right edges
        const edgeMargin = 62;
        let turnedAround = false;
        let exitSide: 'left' | 'right' = 'right';

        if (sim.plane.dir === 1 && sim.plane.x > WORLD_W + edgeMargin) {
          sim.plane.x = WORLD_W + edgeMargin;
          sim.plane.dir = -1;
          turnedAround = true;
          exitSide = 'right';
        } else if (sim.plane.dir === -1 && sim.plane.x < -edgeMargin) {
          sim.plane.x = -edgeMargin;
          sim.plane.dir = 1;
          turnedAround = true;
          exitSide = 'left';
        }

        if (turnedAround && sim.phase === 'PLAYING') {
          if (!sim.droppedThisPass) {
            sim.candiesCount = Math.max(0, sim.candiesCount - 1);
            sim.candyPulse = 0.8;
            sim.streak = 0;

            sim.floatingTexts.push({
              x: exitSide === 'right' ? WORLD_W - 110 : 110,
              y: PLANE_BASE_Y + 32,
              text: penaltyLabelRef.current,
              color: '#EF4444',
              life: 1.15,
              maxLife: 1.15,
              scale: 0.95,
            });

            playEmptyPassPenaltySound(soundEnabledRef.current);
            syncHud(sim);

            if (sim.candiesCount <= 0 && sim.candiesInAir.length === 0) {
              triggerGameOver(sim);
            }
          }
          sim.droppedThisPass = false;
        }

        // Update children (scale progression, spawn pop-in, caught celebration -> respawn)
        for (let i = 0; i < sim.children.length; i += 1) {
          const child = sim.children[i];
          if (child.spawnProgress < 1) {
            child.spawnProgress = Math.min(1, child.spawnProgress + dt * 4.2);
          }

          if (sim.phase === 'PLAYING') {
            child.scale += (diff.childScale - child.scale) * Math.min(1, dt * 3.5);
          }

          if (child.state === 'CAUGHT') {
            child.caughtTimer -= dt;
            if (child.caughtTimer <= 0) {
              const otherXs = sim.children
                .filter((c) => c.id !== child.id)
                .map((c) => c.x);
              sim.children[i] = spawnChild(
                sim.nextEntityId++,
                otherXs,
                diff.childScale,
                false,
              );
            }
          }
        }

        // Update falling candies & check mouth catches or ground misses
        if (sim.candiesInAir.length > 0) {
          let hudDirty = false;
          const remainingCandies: FallingCandy[] = [];

          for (let i = 0; i < sim.candiesInAir.length; i += 1) {
            const candy = sim.candiesInAir[i];
            candy.vy += GRAVITY * dt;
            candy.x += candy.vx * dt;
            candy.y += candy.vy * dt;
            candy.rotation += candy.rotSpeed * dt;

            // Check collision against waiting children's open mouths
            let caughtBy: WaitingChild | null = null;
            for (let j = 0; j < sim.children.length; j += 1) {
              const child = sim.children[j];
              if (child.state !== 'WAITING' || child.spawnProgress < 0.5) {
                continue;
              }
              const mouth = getChildMouthTarget(child);
              const dx = (candy.x - mouth.x) / (mouth.rx + 8);
              const dy = (candy.y - mouth.y) / (mouth.ry + 8);
              if (dx * dx + dy * dy <= 1) {
                caughtBy = child;
                break;
              }
            }

            if (caughtBy) {
              caughtBy.state = 'CAUGHT';
              caughtBy.caughtTimer = 0.62;
              sim.candiesCount += 2;
              sim.candyPulse = 1;
              sim.hits += 1;
              sim.streak += 1;
              hudDirty = true;

              const mouth = getChildMouthTarget(caughtBy);

              // Celebratory sparkle burst
              const burstColors = ['#DC2626', '#F59E0B', '#10B981', '#EC4899', '#38BDF8'];
              for (let k = 0; k < 14; k += 1) {
                const angle = (Math.PI * 2 * k) / 14 + Math.random() * 0.3;
                const spd = 70 + Math.random() * 120;
                sim.particles.push({
                  x: mouth.x,
                  y: mouth.y,
                  vx: Math.cos(angle) * spd,
                  vy: Math.sin(angle) * spd - 45,
                  radius: 2.6 + Math.random() * 2.4,
                  color: burstColors[k % burstColors.length],
                  alpha: 1,
                  life: 0.55 + Math.random() * 0.25,
                  maxLife: 0.75,
                  gravity: 260,
                });
              }

              sim.floatingTexts.push({
                x: mouth.x,
                y: mouth.y - 24,
                text: '+2',
                color: '#10B981',
                life: 0.9,
                maxLife: 0.9,
                scale: 1.25,
              });

              playCatchCandySound(soundEnabledRef.current, sim.streak);

              if (sim.hits > bestHitsRef.current) {
                bestHitsRef.current = sim.hits;
                setBestHits(sim.hits);
                saveBestHits(sim.hits);
                setIsNewRecord(true);
              }
              continue;
            }

            // Missed and hit the ground
            if (candy.y >= GROUND_Y + 6) {
              sim.streak = 0;
              for (let k = 0; k < 6; k += 1) {
                sim.particles.push({
                  x: candy.x,
                  y: GROUND_Y + 4,
                  vx: (Math.random() - 0.5) * 90,
                  vy: -35 - Math.random() * 55,
                  radius: 2.2 + Math.random() * 1.8,
                  color: k % 2 === 0 ? candy.color : '#86EFAC',
                  alpha: 0.85,
                  life: 0.35,
                  maxLife: 0.35,
                  gravity: 340,
                });
              }
              playMissCandySound(soundEnabledRef.current);
              continue;
            }

            remainingCandies.push(candy);
          }

          sim.candiesInAir = remainingCandies;

          if (hudDirty) {
            syncHud(sim);
          }

          // Check game over once last falling candy resolves
          if (
            sim.phase === 'PLAYING' &&
            sim.candiesCount <= 0 &&
            sim.candiesInAir.length === 0
          ) {
            triggerGameOver(sim);
          }
        }

        // Update particles
        for (let i = sim.particles.length - 1; i >= 0; i -= 1) {
          const p = sim.particles[i];
          p.life -= dt;
          if (p.life <= 0) {
            sim.particles.splice(i, 1);
            continue;
          }
          p.vy += p.gravity * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.alpha = p.life / p.maxLife;
        }

        // Update floating text popups
        for (let i = sim.floatingTexts.length - 1; i >= 0; i -= 1) {
          const ft = sim.floatingTexts[i];
          ft.life -= dt;
          if (ft.life <= 0) {
            sim.floatingTexts.splice(i, 1);
            continue;
          }
          ft.y -= 36 * dt;
        }

        // Render HiDPI canvas cleanly
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetW = Math.max(1, Math.round(rect.width * dpr));
        const targetH = Math.max(1, Math.round(rect.height * dpr));

        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.setTransform(
            targetW / WORLD_W,
            0,
            0,
            targetH / WORLD_H,
            0,
            0,
          );
          renderCandyScene(
            ctx,
            {
              plane: sim.plane,
              children: sim.children,
              candies: sim.candiesInAir,
              particles: sim.particles,
              floatingTexts: sim.floatingTexts,
              clouds: sim.clouds,
              elapsed: sim.elapsed,
              candiesCount: sim.candiesCount,
              candyPulse: sim.candyPulse,
              isPlaying: sim.phase === 'PLAYING',
            },
            themeRef.current,
          );
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [spawnChild, syncHud]);

  const handleCanvasPointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (gameState === 'PLAYING') {
      e.preventDefault();
      dropCandy();
    }
  };

  return (
    <section
      aria-labelledby="slatkisi-heading"
      className="relative rounded-2xl border border-rose-500/22 dark:border-rose-400/25 bg-gradient-to-b from-[#FFF5F6] to-[#FFFFFF] dark:from-[#191116] dark:to-[#121115] overflow-hidden shadow-sm shadow-rose-950/[0.05] dark:shadow-[0_14px_36px_-16px_rgba(244,63,94,0.18)]"
    >
      {/* Live Falling Sweets Across Card */}
      <FallingCandyOverlay density="arena" />

      {/* Clean Rose-Crimson Top Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] bg-gradient-to-r from-[#E11D48] via-[#FB7185]/55 to-transparent"
      />

      {/* Game Header with Background Candy Watermark */}
      <div className="relative z-10 overflow-hidden border-b border-rose-900/10 dark:border-rose-300/15 px-5 py-5 sm:px-7 sm:py-6">
        <Candy
          aria-hidden="true"
          strokeWidth={1.2}
          className="pointer-events-none select-none absolute -right-4 -bottom-6 sm:-right-5 sm:-bottom-7 h-32 w-32 sm:h-40 sm:w-40 -rotate-12 text-[#E11D48]/[0.09] dark:text-[#FB7185]/[0.11]"
        />

        <div className="relative z-10 min-w-0">
          <h2
            id="slatkisi-heading"
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1C1216] dark:text-[#FAF7F8]"
          >
            {tc.title}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#5C4B51] dark:text-[#B4A6AB] leading-relaxed">
            {tc.description}
          </p>
        </div>
      </div>

      {/* Candy HUD Strip & Utility Controls */}
      <div className="relative z-10 border-b border-rose-900/10 dark:border-rose-300/12 bg-white/50 dark:bg-black/20 backdrop-blur-[1px] px-5 py-3 sm:px-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[#71717A] dark:text-[#A1A1AA]">
              {tc.candiesLabel}
            </span>
            <span
              className={`font-mono font-bold tabular-nums transition-colors ${
                hud.candies <= 2 && gameState === 'PLAYING'
                  ? 'text-[#DC2626] dark:text-[#EF4444]'
                  : 'text-[#0A0A0B] dark:text-white'
              }`}
            >
              {hud.candies}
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
              {tc.hitsLabel}
            </span>
            <span className="font-mono font-semibold tabular-nums text-[#0A0A0B] dark:text-white">
              {hud.hits}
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
              {tc.speedLabel}
            </span>
            <span className="font-mono font-semibold tabular-nums text-[#0A0A0B] dark:text-white">
              {hud.speedMultiplier.toFixed(1)}×
            </span>
          </div>

          <span
            aria-hidden="true"
            className="hidden sm:inline text-black/20 dark:text-white/20 select-none"
          >
            ·
          </span>

          <div className="hidden sm:flex items-baseline gap-1.5">
            <span className="text-[#5C4B51]/80 dark:text-[#B4A6AB]">
              {tc.bestLabel}
            </span>
            <span className="font-mono font-semibold tabular-nums text-[#E11D48] dark:text-[#FB7185]">
              {bestHits > 0 ? bestHits : t.noRecordLabel}
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {gameState !== 'TITLE_MENU' && (
            <button
              type="button"
              onClick={startNewGame}
              className="inline-flex h-8.5 items-center gap-1.5 rounded-md border border-rose-900/15 dark:border-rose-300/20 bg-white/80 dark:bg-white/[0.04] hover:border-[#E11D48]/60 dark:hover:border-[#FB7185]/60 hover:text-[#E11D48] dark:hover:text-[#FB7185] px-3 text-xs font-semibold text-[#1C1216] dark:text-[#EFE8EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{tc.restartLabel}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-label={soundEnabled ? t.soundOnAria : t.soundOffAria}
            title={soundEnabled ? t.soundOnAria : t.soundOffAria}
            className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-md border border-rose-900/15 dark:border-rose-300/20 bg-white/80 dark:bg-white/[0.04] hover:border-[#E11D48]/60 dark:hover:border-[#FB7185]/60 text-[#1C1216] dark:text-[#EFE8EA] hover:text-[#E11D48] dark:hover:text-[#FB7185] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Dedicated Canvas Play Arena */}
      <div className="relative z-10 p-4 sm:p-7">
        <div className="mx-auto max-w-[860px]">
          <div className="relative w-full aspect-[900/520] rounded-xl overflow-hidden border border-rose-500/20 dark:border-rose-400/22 bg-sky-100 dark:bg-[#0C1222] shadow-inner select-none">
            <canvas
              ref={canvasRef}
              onPointerDown={handleCanvasPointerDown}
              role="img"
              aria-label={tc.canvasAria}
              className={`block h-full w-full touch-none ${
                gameState === 'PLAYING' ? 'cursor-crosshair' : 'cursor-default'
              }`}
            />

            {/* Title Menu Overlay */}
            <AnimatePresence>
              {gameState === 'TITLE_MENU' && (
                <motion.div
                  key="candy-title-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="absolute inset-0 z-20 flex items-center justify-center bg-black/25 dark:bg-black/45 backdrop-blur-[2px] p-4"
                >
                  <div className="w-full max-w-md rounded-xl border border-pink-500/25 dark:border-pink-400/25 bg-[#FFFBFD]/95 dark:bg-[#17121E]/95 px-6 py-6 text-center shadow-xl">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1E1421] dark:text-[#FDF8FB]">
                      {tc.title}
                    </h3>

                    <ul className="mt-3.5 space-y-1.5 text-xs sm:text-sm text-[#574B5A] dark:text-[#B8ABB9]">
                      <li>{tc.rulesStart}</li>
                      <li>{tc.rulesHit}</li>
                      <li>{tc.rulesPass}</li>
                    </ul>

                    <button
                      type="button"
                      onClick={startNewGame}
                      className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-[#DB2777] hover:bg-[#BE185D] dark:bg-[#EC4899] dark:hover:bg-[#F472B6] px-5 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB2777]"
                    >
                      <Play className="h-4 w-4 fill-current shrink-0" aria-hidden="true" />
                      <span>{tc.startButton}</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Game Over Overlay */}
              {gameState === 'GAME_OVER' && (
                <motion.div
                  key="candy-gameover-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                  className="absolute inset-0 z-20 flex items-center justify-center bg-black/35 dark:bg-black/55 backdrop-blur-[2px] p-4"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
                    className="w-full max-w-sm rounded-xl border border-pink-500/25 dark:border-pink-400/25 bg-[#FFFBFD]/96 dark:bg-[#17121E]/96 px-6 py-6 text-center shadow-xl"
                  >
                    <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#DB2777] dark:bg-[#EC4899] text-white">
                      <Trophy className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-[#1E1421] dark:text-[#FDF8FB]">
                      {tc.gameOverTitle}
                    </h3>

                    <div className="mt-2 flex items-baseline justify-center gap-2">
                      <span className="font-mono text-3xl font-bold tabular-nums text-[#DB2777] dark:text-[#F472B6]">
                        {hud.hits}
                      </span>
                      <span className="text-sm text-[#574B5A] dark:text-[#B8ABB9]">
                        {tc.hitsLabel.toLowerCase()}
                      </span>
                    </div>

                    {isNewRecord && (
                      <p className="mt-1 text-xs font-semibold text-[#D97706] dark:text-[#FBBF24]">
                        {tc.newRecordLabel}
                      </p>
                    )}

                    <p className="mt-2 text-xs text-[#71717A] dark:text-[#B8ABB9] tabular-nums">
                      {tc.bestLabel}:{' '}
                      <strong className="text-[#1E1421] dark:text-white">
                        {bestHits}
                      </strong>
                    </p>

                    <button
                      type="button"
                      onClick={startNewGame}
                      className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-[#DB2777] hover:bg-[#BE185D] dark:bg-[#EC4899] dark:hover:bg-[#F472B6] px-5 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB2777]"
                    >
                      <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{tc.playAgainLabel}</span>
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className="mt-4 text-center text-xs text-[#71717A] dark:text-[#A1A1AA]">
            {tc.controlsHint}
          </p>
        </div>
      </div>
    </section>
  );
}
