interface SnowParticle {
  left: number;
  size: number;
  duration: number;
  delay: number;
  swayDuration: number;
  opacity: number;
  isCrystal: boolean;
}

const CARD_SNOW_PARTICLES: readonly SnowParticle[] = [
  { left: 6, size: 7, duration: 7.2, delay: -1.4, swayDuration: 3.6, opacity: 0.72, isCrystal: false },
  { left: 14, size: 13, duration: 9.4, delay: -6.1, swayDuration: 4.4, opacity: 0.65, isCrystal: true },
  { left: 22, size: 6, duration: 6.8, delay: -3.2, swayDuration: 3.2, opacity: 0.6, isCrystal: false },
  { left: 31, size: 11, duration: 8.6, delay: -7.5, swayDuration: 4.1, opacity: 0.58, isCrystal: true },
  { left: 39, size: 5, duration: 6.4, delay: -2.1, swayDuration: 2.9, opacity: 0.68, isCrystal: false },
  { left: 48, size: 14, duration: 10.2, delay: -4.8, swayDuration: 4.8, opacity: 0.62, isCrystal: true },
  { left: 56, size: 6, duration: 7.5, delay: -0.9, swayDuration: 3.5, opacity: 0.64, isCrystal: false },
  { left: 64, size: 10, duration: 8.9, delay: -5.4, swayDuration: 4.0, opacity: 0.56, isCrystal: true },
  { left: 72, size: 7, duration: 6.9, delay: -2.7, swayDuration: 3.3, opacity: 0.7, isCrystal: false },
  { left: 80, size: 12, duration: 9.1, delay: -8.0, swayDuration: 4.3, opacity: 0.64, isCrystal: true },
  { left: 88, size: 5, duration: 6.5, delay: -3.9, swayDuration: 3.1, opacity: 0.62, isCrystal: false },
  { left: 94, size: 9, duration: 8.1, delay: -1.8, swayDuration: 3.8, opacity: 0.6, isCrystal: true },
];

const ARENA_EXTRA_SNOW: readonly SnowParticle[] = [
  { left: 10, size: 5, duration: 8.8, delay: -4.5, swayDuration: 3.9, opacity: 0.5, isCrystal: false },
  { left: 26, size: 9, duration: 11.2, delay: -9.1, swayDuration: 4.7, opacity: 0.48, isCrystal: true },
  { left: 44, size: 6, duration: 9.6, delay: -2.9, swayDuration: 3.4, opacity: 0.52, isCrystal: false },
  { left: 60, size: 11, duration: 10.8, delay: -6.7, swayDuration: 4.5, opacity: 0.45, isCrystal: true },
  { left: 76, size: 5, duration: 8.3, delay: -5.2, swayDuration: 3.7, opacity: 0.55, isCrystal: false },
  { left: 91, size: 10, duration: 10.1, delay: -7.9, swayDuration: 4.2, opacity: 0.48, isCrystal: true },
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
  { left: 8, size: 16, duration: 8.6, delay: -2.2, swayDuration: 4.1, spinDuration: 9, color: '#EC4899', accent: '#FBCFE8', variant: 'wrapper' },
  { left: 18, size: 11, duration: 7.4, delay: -5.6, swayDuration: 3.5, spinDuration: 7, color: '#F59E0B', accent: '#FDE68A', variant: 'dot' },
  { left: 29, size: 15, duration: 9.5, delay: -1.1, swayDuration: 4.4, spinDuration: 11, color: '#DC2626', accent: '#FFFFFF', variant: 'mint' },
  { left: 41, size: 16, duration: 8.2, delay: -6.8, swayDuration: 3.8, spinDuration: 8.5, color: '#0EA5E9', accent: '#BAE6FD', variant: 'wrapper' },
  { left: 53, size: 10, duration: 7.1, delay: -3.4, swayDuration: 3.2, spinDuration: 6.5, color: '#8B5CF6', accent: '#DDD6FE', variant: 'dot' },
  { left: 65, size: 16, duration: 9.1, delay: -7.9, swayDuration: 4.3, spinDuration: 10, color: '#10B981', accent: '#A7F3D0', variant: 'wrapper' },
  { left: 77, size: 14, duration: 8.4, delay: -4.2, swayDuration: 3.9, spinDuration: 8, color: '#EC4899', accent: '#FFFFFF', variant: 'mint' },
  { left: 89, size: 15, duration: 7.9, delay: -1.7, swayDuration: 3.6, spinDuration: 9.5, color: '#F59E0B', accent: '#FEF3C7', variant: 'wrapper' },
];

const ARENA_EXTRA_CANDIES: readonly CandyParticle[] = [
  { left: 13, size: 14, duration: 10.4, delay: -8.3, swayDuration: 4.5, spinDuration: 11, color: '#DC2626', accent: '#FCA5A5', variant: 'wrapper' },
  { left: 35, size: 12, duration: 9.8, delay: -3.9, swayDuration: 4.0, spinDuration: 9, color: '#10B981', accent: '#FFFFFF', variant: 'mint' },
  { left: 59, size: 14, duration: 10.8, delay: -6.2, swayDuration: 4.6, spinDuration: 10.5, color: '#F59E0B', accent: '#FDE68A', variant: 'wrapper' },
  { left: 83, size: 11, duration: 9.2, delay: -5.0, swayDuration: 3.7, spinDuration: 8, color: '#8B5CF6', accent: '#DDD6FE', variant: 'dot' },
];

interface AmbientOverlayProps {
  density?: 'card' | 'arena';
}

export function FallingSnowOverlay({ density = 'card' }: AmbientOverlayProps) {
  const flakes =
    density === 'arena'
      ? [...CARD_SNOW_PARTICLES, ...ARENA_EXTRA_SNOW]
      : CARD_SNOW_PARTICLES;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
    >
      {flakes.map((flake, idx) => (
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
            className="text-sky-500/55 dark:text-sky-100/80"
          >
            {flake.isCrystal ? (
              <svg
                width={flake.size}
                height={flake.size}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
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
                className="block rounded-full bg-sky-400/55 dark:bg-white/80 shadow-[0_0_6px_rgba(125,211,252,0.55)] dark:shadow-[0_0_8px_rgba(255,255,255,0.65)]"
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export function FallingCandyOverlay({ density = 'card' }: AmbientOverlayProps) {
  const candies =
    density === 'arena'
      ? [...CARD_CANDY_PARTICLES, ...ARENA_EXTRA_CANDIES]
      : CARD_CANDY_PARTICLES;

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
              className="opacity-30 dark:opacity-28"
            >
              {candy.variant === 'wrapper' ? (
                <svg
                  width={candy.size * 1.45}
                  height={candy.size}
                  viewBox="0 0 36 22"
                  fill="none"
                >
                  <polygon points="9,11 1,4 2,18" fill={candy.accent} />
                  <polygon points="27,11 35,4 34,18" fill={candy.accent} />
                  <ellipse cx="18" cy="11" rx="9.5" ry="7" fill={candy.color} />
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
              ) : candy.variant === 'mint' ? (
                <svg
                  width={candy.size}
                  height={candy.size}
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle cx="12" cy="12" r="9.5" fill="white" />
                  <path
                    d="M12 4 A8 8 0 0 1 19 9 M20 12 A8 8 0 0 1 15 19 M12 20 A8 8 0 0 1 5 15 M4 12 A8 8 0 0 1 9 5"
                    stroke={candy.color}
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg
                  width={candy.size}
                  height={candy.size}
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <circle cx="10" cy="10" r="8" fill={candy.color} />
                  <path
                    d="M6.5 7.5 A5 5 0 0 1 11.5 5"
                    stroke="white"
                    strokeOpacity="0.7"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
