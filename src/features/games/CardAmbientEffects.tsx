interface SnowParticle {
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  kind: 'dot' | 'crystal' | 'streak';
}

function buildBlizzardParticles(count: number): SnowParticle[] {
  const list: SnowParticle[] = [];
  for (let i = 0; i < count; i += 1) {
    // Deterministic pseudo-random distribution (SSR/render-safe, zero hydration mismatch)
    const s1 = Math.sin(i * 12.9898 + 4.1414) * 43758.5453;
    const r1 = s1 - Math.floor(s1);
    const s2 = Math.sin(i * 78.233 + 1.618) * 24634.6345;
    const r2 = s2 - Math.floor(s2);
    const s3 = Math.sin(i * 39.425 + 9.271) * 19341.1234;
    const r3 = s3 - Math.floor(s3);

    // Spread from -18% to 105% so diagonal wind fills the left side seamlessly too
    const left = -18 + (i / count) * 124 + (r1 - 0.5) * 6;
    const kind: SnowParticle['kind'] =
      i % 6 === 0 ? 'crystal' : i % 4 === 0 ? 'streak' : 'dot';

    const size =
      kind === 'crystal'
        ? 9 + Math.round(r2 * 6)
        : kind === 'streak'
          ? 12 + Math.round(r2 * 10)
          : 3.5 + r2 * 4.5;

    // Fast blizzard speeds (1.05s to 2.45s)
    const duration =
      kind === 'streak'
        ? 1.0 + r3 * 0.65
        : kind === 'crystal'
          ? 1.85 + r3 * 0.95
          : 1.2 + r3 * 1.1;

    const delay = -(r1 * duration);
    const opacity =
      kind === 'streak'
        ? 0.42 + r2 * 0.3
        : kind === 'crystal'
          ? 0.68 + r2 * 0.24
          : 0.65 + r2 * 0.3;

    list.push({ left, size, duration, delay, opacity, kind });
  }
  return list;
}

const CARD_BLIZZARD = buildBlizzardParticles(42);

interface CalmSnowParticle {
  left: number;
  size: number;
  duration: number;
  delay: number;
  swayDuration: number;
  opacity: number;
  isCrystal: boolean;
}

const ARENA_CALM_SNOW: readonly CalmSnowParticle[] = [
  { left: 6, size: 3, duration: 7.4, delay: -1.6, swayDuration: 3.8, opacity: 0.45, isCrystal: false },
  { left: 14, size: 7, duration: 8.8, delay: -5.2, swayDuration: 4.5, opacity: 0.36, isCrystal: true },
  { left: 23, size: 2.5, duration: 6.9, delay: -3.1, swayDuration: 3.4, opacity: 0.42, isCrystal: false },
  { left: 32, size: 3.5, duration: 7.8, delay: -6.4, swayDuration: 4.0, opacity: 0.48, isCrystal: false },
  { left: 41, size: 7, duration: 9.2, delay: -2.0, swayDuration: 4.6, opacity: 0.34, isCrystal: true },
  { left: 50, size: 3, duration: 7.1, delay: -4.7, swayDuration: 3.6, opacity: 0.44, isCrystal: false },
  { left: 59, size: 2.5, duration: 6.6, delay: -1.1, swayDuration: 3.3, opacity: 0.4, isCrystal: false },
  { left: 68, size: 8, duration: 9.0, delay: -7.1, swayDuration: 4.4, opacity: 0.35, isCrystal: true },
  { left: 77, size: 3.5, duration: 7.6, delay: -2.8, swayDuration: 3.9, opacity: 0.46, isCrystal: false },
  { left: 86, size: 2.5, duration: 6.8, delay: -5.5, swayDuration: 3.5, opacity: 0.42, isCrystal: false },
  { left: 93, size: 7, duration: 8.5, delay: -3.9, swayDuration: 4.2, opacity: 0.36, isCrystal: true },
];

interface CandyParticle {
  left: number;
  size: number;
  duration: number;
  delay: number;
  swayDuration: number;
  spinDuration: number;
  color: string;
  accent: string;
  variant: 'wrapper' | 'mint' | 'dot';
}

const CARD_CANDY_PARTICLES: readonly CandyParticle[] = [
  { left: 8, size: 16, duration: 8.2, delay: -2.2, swayDuration: 4.0, spinDuration: 9, color: '#E11D48', accent: '#FECDD3', variant: 'wrapper' },
  { left: 19, size: 11, duration: 7.2, delay: -5.6, swayDuration: 3.5, spinDuration: 7, color: '#F59E0B', accent: '#FDE68A', variant: 'dot' },
  { left: 30, size: 15, duration: 9.0, delay: -1.1, swayDuration: 4.2, spinDuration: 11, color: '#DC2626', accent: '#FFFFFF', variant: 'mint' },
  { left: 42, size: 16, duration: 7.9, delay: -6.8, swayDuration: 3.8, spinDuration: 8.5, color: '#EC4899', accent: '#FBCFE8', variant: 'wrapper' },
  { left: 54, size: 10, duration: 6.9, delay: -3.4, swayDuration: 3.2, spinDuration: 6.5, color: '#FB7185', accent: '#FFE4E6', variant: 'dot' },
  { left: 66, size: 16, duration: 8.7, delay: -7.9, swayDuration: 4.1, spinDuration: 10, color: '#DC2626', accent: '#FCA5A5', variant: 'wrapper' },
  { left: 78, size: 14, duration: 8.0, delay: -4.2, swayDuration: 3.9, spinDuration: 8, color: '#E11D48', accent: '#FFFFFF', variant: 'mint' },
  { left: 90, size: 15, duration: 7.5, delay: -1.7, swayDuration: 3.6, spinDuration: 9.5, color: '#F59E0B', accent: '#FEF3C7', variant: 'wrapper' },
];

const ARENA_EXTRA_CANDIES: readonly CandyParticle[] = [
  { left: 14, size: 14, duration: 9.6, delay: -8.3, swayDuration: 4.4, spinDuration: 11, color: '#DC2626', accent: '#FCA5A5', variant: 'wrapper' },
  { left: 36, size: 12, duration: 9.2, delay: -3.9, swayDuration: 4.0, spinDuration: 9, color: '#EC4899', accent: '#FFFFFF', variant: 'mint' },
  { left: 60, size: 14, duration: 10.0, delay: -6.2, swayDuration: 4.5, spinDuration: 10.5, color: '#F59E0B', accent: '#FDE68A', variant: 'wrapper' },
  { left: 84, size: 11, duration: 8.8, delay: -5.0, swayDuration: 3.7, spinDuration: 8, color: '#E11D48', accent: '#FECDD3', variant: 'dot' },
];

interface AmbientOverlayProps {
  density?: 'card' | 'arena';
}

export function FallingSnowOverlay({ density = 'card' }: AmbientOverlayProps) {
  if (density === 'arena') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
      >
        {ARENA_CALM_SNOW.map((flake, idx) => (
          <div
            key={idx}
            style={{
              left: `${flake.left}%`,
              animation: `card-fall-y ${flake.duration}s linear ${flake.delay}s infinite`,
              willChange: 'transform',
            }}
            className="absolute inset-y-0"
          >
            <div
              style={{
                opacity: flake.opacity,
                animation: `card-sway-x ${flake.swayDuration}s ease-in-out ${flake.delay}s infinite`,
                willChange: 'transform',
              }}
              className="text-sky-500/65 dark:text-sky-100/80"
            >
              {flake.isCrystal ? (
                <svg
                  width={flake.size}
                  height={flake.size}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <line x1="12" y1="2" x2="12" y2="22" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                  <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
                </svg>
              ) : (
                <span
                  style={{ width: flake.size, height: flake.size }}
                  className="block rounded-full bg-sky-400/70 dark:bg-white/80"
                />
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
    >
      {CARD_BLIZZARD.map((flake, idx) => (
        <div
          key={idx}
          style={{
            left: `${flake.left}%`,
            animation: `card-blizzard-fall ${flake.duration}s linear ${flake.delay}s infinite`,
            willChange: 'transform',
          }}
          className="absolute inset-y-0"
        >
          <div
            style={{ opacity: flake.opacity }}
            className="text-sky-500/80 dark:text-white"
          >
            {flake.kind === 'crystal' ? (
              <svg
                width={flake.size}
                height={flake.size}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                style={{
                  animation: `card-spin-slow ${flake.duration * 2.2}s linear ${flake.delay}s infinite`,
                }}
              >
                <line x1="12" y1="2" x2="12" y2="22" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
              </svg>
            ) : flake.kind === 'streak' ? (
              <span
                style={{
                  width: 2,
                  height: flake.size,
                  transform: 'rotate(-24deg)',
                }}
                className="block rounded-full bg-gradient-to-b from-transparent via-sky-400/75 to-sky-500/85 dark:via-white/80 dark:to-white"
              />
            ) : (
              <span
                style={{ width: flake.size, height: flake.size }}
                className="block rounded-full bg-sky-400/85 dark:bg-white shadow-[0_0_8px_rgba(56,189,248,0.65)] dark:shadow-[0_0_10px_rgba(255,255,255,0.85)]"
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

interface PlaneDropCandy {
  left: number;
  dir: 'right' | 'left';
  size: number;
  spinDuration: number;
  color: string;
  accent: string;
  variant: 'wrapper' | 'mint' | 'dot';
}

const PLANE_CYCLE_SEC = 6.4;

const CARD_PLANE_DROPS: readonly PlaneDropCandy[] = [
  // Left-to-right pass drops
  { left: 10, dir: 'right', size: 15, spinDuration: 1.5, color: '#E11D48', accent: '#FECDD3', variant: 'wrapper' },
  { left: 26, dir: 'right', size: 13, spinDuration: 1.3, color: '#F59E0B', accent: '#FDE68A', variant: 'dot' },
  { left: 42, dir: 'right', size: 15, spinDuration: 1.6, color: '#DC2626', accent: '#FFFFFF', variant: 'mint' },
  { left: 58, dir: 'right', size: 16, spinDuration: 1.4, color: '#EC4899', accent: '#FBCFE8', variant: 'wrapper' },
  { left: 74, dir: 'right', size: 13, spinDuration: 1.3, color: '#FB7185', accent: '#FFE4E6', variant: 'dot' },
  { left: 88, dir: 'right', size: 15, spinDuration: 1.5, color: '#DC2626', accent: '#FCA5A5', variant: 'wrapper' },
  // Right-to-left return pass drops
  { left: 84, dir: 'left', size: 14, spinDuration: 1.4, color: '#E11D48', accent: '#FFFFFF', variant: 'mint' },
  { left: 68, dir: 'left', size: 16, spinDuration: 1.6, color: '#F59E0B', accent: '#FEF3C7', variant: 'wrapper' },
  { left: 52, dir: 'left', size: 13, spinDuration: 1.2, color: '#EC4899', accent: '#FBCFE8', variant: 'dot' },
  { left: 36, dir: 'left', size: 15, spinDuration: 1.5, color: '#DC2626', accent: '#FCA5A5', variant: 'wrapper' },
  { left: 20, dir: 'left', size: 14, spinDuration: 1.4, color: '#E11D48', accent: '#FFFFFF', variant: 'mint' },
  { left: 6, dir: 'left', size: 15, spinDuration: 1.5, color: '#F59E0B', accent: '#FDE68A', variant: 'wrapper' },
];

function computeDropDelaySec(leftPct: number, dir: 'right' | 'left'): number {
  const halfCycle = PLANE_CYCLE_SEC / 2;
  const fraction =
    dir === 'right' ? (leftPct + 12) / 118 : (106 - leftPct) / 118;
  const clamped = Math.max(0, Math.min(1, fraction));
  const triggerAt = dir === 'right' ? clamped * halfCycle : halfCycle + clamped * halfCycle;
  // Offset negative so the drop cycle starts already active on initial render
  return triggerAt - PLANE_CYCLE_SEC;
}

function CandyShapeSvg({
  variant,
  size,
  color,
  accent,
}: {
  variant: 'wrapper' | 'mint' | 'dot';
  size: number;
  color: string;
  accent: string;
}) {
  if (variant === 'wrapper') {
    return (
      <svg
        width={size * 1.45}
        height={size}
        viewBox="0 0 36 22"
        fill="none"
      >
        <polygon points="9,11 1,4 2,18" fill={accent} />
        <polygon points="27,11 35,4 34,18" fill={accent} />
        <ellipse cx="18" cy="11" rx="9.5" ry="7" fill={color} />
        <line
          x1="14"
          y1="5.5"
          x2="22"
          y2="16.5"
          stroke="white"
          strokeOpacity="0.85"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (variant === 'mint') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9.5" fill="white" />
        <path
          d="M12 4 A8 8 0 0 1 19 9 M20 12 A8 8 0 0 1 15 19 M12 20 A8 8 0 0 1 5 15 M4 12 A8 8 0 0 1 9 5"
          stroke={color}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="8" fill={color} />
      <path
        d="M6.5 7.5 A5 5 0 0 1 11.5 5"
        stroke="white"
        strokeOpacity="0.7"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FallingCandyOverlay({ density = 'card' }: AmbientOverlayProps) {
  if (density === 'card') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
      >
        {/* Mini Plane Cruising Back & Forth Across Top of Selector Card */}
        <div
          style={{
            animation: `card-mini-plane-flight ${PLANE_CYCLE_SEC}s linear 0s infinite`,
            willChange: 'transform',
          }}
          className="absolute inset-x-0 top-3"
        >
          <div
            style={{
              animation: `card-mini-plane-flip ${PLANE_CYCLE_SEC}s step-end 0s infinite`,
              willChange: 'transform',
            }}
            className="inline-block opacity-35 dark:opacity-35"
          >
            <svg width="46" height="22" viewBox="0 0 64 30" fill="none">
              <path d="M8 16 L2 5 L12 5 L18 14 Z" fill="#DC2626" />
              <path
                d="M7 16 Q20 8 44 10 Q57 11 59 16 Q57 22 41 22 Q20 22 7 18 Z"
                fill="#FFFFFF"
                stroke="#94A3B8"
                strokeWidth="1.2"
              />
              <path d="M10 16 L55 15 L55 18 L10 18 Z" fill="#DC2626" />
              <path d="M34 11 Q42 6 48 11 Z" fill="#38BDF8" />
              <rect x="24" y="16" width="16" height="4.5" rx="2.2" fill="#B91C1C" />
              <ellipse cx="61" cy="16" rx="1.6" ry="7.5" fill="#52525B" />
            </svg>
          </div>
        </div>

        {/* Gravity-Accelerated Candies Dropping Straight Down as Plane Passes Overhead */}
        {CARD_PLANE_DROPS.map((drop, idx) => {
          const delaySec = computeDropDelaySec(drop.left, drop.dir);
          const animName =
            drop.dir === 'right'
              ? 'card-plane-drop-right'
              : 'card-plane-drop-left';

          return (
            <div
              key={idx}
              style={{
                left: `${drop.left}%`,
                animation: `${animName} ${PLANE_CYCLE_SEC}s linear ${delaySec.toFixed(2)}s infinite`,
                willChange: 'transform, opacity',
              }}
              className="absolute inset-y-0"
            >
              <div
                style={{
                  animation: `card-spin-slow ${drop.spinDuration}s linear ${delaySec.toFixed(2)}s infinite`,
                  willChange: 'transform',
                }}
              >
                <CandyShapeSvg
                  variant={drop.variant}
                  size={drop.size}
                  color={drop.color}
                  accent={drop.accent}
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // Inside the game arena: keep existing calm background candy fall unchanged
  const candies = [...CARD_CANDY_PARTICLES, ...ARENA_EXTRA_CANDIES];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
    >
      {candies.map((candy, idx) => (
        <div
          key={idx}
          style={{
            left: `${candy.left}%`,
            animation: `card-fall-y ${candy.duration}s linear ${candy.delay}s infinite`,
            willChange: 'transform',
          }}
          className="absolute inset-y-0"
        >
          <div
            style={{
              animation: `card-sway-x ${candy.swayDuration}s ease-in-out ${candy.delay}s infinite`,
              willChange: 'transform',
            }}
          >
            <div
              style={{
                animation: `card-spin-slow ${candy.spinDuration}s linear ${candy.delay}s infinite`,
                willChange: 'transform',
              }}
              className="opacity-28 dark:opacity-26"
            >
              <CandyShapeSvg
                variant={candy.variant}
                size={candy.size}
                color={candy.color}
                accent={candy.accent}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
