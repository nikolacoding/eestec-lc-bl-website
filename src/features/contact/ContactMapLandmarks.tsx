interface CathedralLandmarkProps {
  className?: string;
}

export function CathedralLandmarkIcon({ className = '' }: CathedralLandmarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle stepped foundation plinth */}
      <path
        d="M 8 56 H 56 M 11 53 H 53"
        className="stroke-black/[0.28] dark:stroke-white/[0.26]"
        strokeWidth="1.25"
        strokeLinecap="round"
      />

      {/* Main nave body & flanking side bays */}
      <path
        d="M 13 53 V 38.5 C 13 36.2, 16.2 34.5, 19 34.5 C 21.8 34.5, 24 35.8, 24.5 37.5 M 51 53 V 38.5 C 51 36.2, 47.8 34.5, 45 34.5 C 42.2 34.5, 40 35.8, 39.5 37.5"
        className="fill-black/[0.03] dark:fill-white/[0.04] stroke-black/[0.34] dark:stroke-white/[0.30]"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Central elevated nave & semicircular Serbian-Byzantine gable arch */}
      <path
        d="M 24 53 V 34.5 A 8 7 0 0 1 40 34.5 V 53"
        className="fill-black/[0.035] dark:fill-white/[0.045] stroke-black/[0.36] dark:stroke-white/[0.32]"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Horizontal facade stone banding (travertine courses) */}
      <path
        d="M 13.5 44 H 24 M 40 44 H 50.5 M 24.5 37.5 H 39.5"
        className="stroke-black/[0.16] dark:stroke-white/[0.15]"
        strokeWidth="0.9"
      />

      {/* Central arched portal */}
      <path
        d="M 28.5 53 V 44.5 A 3.5 3.5 0 0 1 35.5 44.5 V 53"
        className="fill-black/[0.06] dark:fill-white/[0.08] stroke-black/[0.34] dark:stroke-white/[0.30]"
        strokeWidth="1.15"
      />

      {/* Side arched windows */}
      <path
        d="M 17.5 49 V 45.5 A 1.5 1.5 0 0 1 20.5 45.5 V 49 M 43.5 49 V 45.5 A 1.5 1.5 0 0 1 46.5 45.5 V 49"
        className="stroke-black/[0.24] dark:stroke-white/[0.22]"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Tall central cylindrical drum (tambour) */}
      <path
        d="M 25.5 29.5 V 20.5 H 38.5 V 29.5"
        className="fill-black/[0.03] dark:fill-white/[0.04] stroke-black/[0.34] dark:stroke-white/[0.30]"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Drum slit windows */}
      <path
        d="M 28.5 27 V 23.5 M 32 27 V 23 M 35.5 27 V 23.5"
        className="stroke-black/[0.24] dark:stroke-white/[0.22]"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Flanking left & right smaller drums */}
      <path
        d="M 15.5 35 V 27.5 H 22.5 V 35 M 41.5 35 V 27.5 H 48.5 V 35"
        className="fill-black/[0.03] dark:fill-white/[0.04] stroke-black/[0.32] dark:stroke-white/[0.28]"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />

      {/* Iconic golden central dome */}
      <path
        d="M 24.8 20.5 C 24.8 12.8, 39.2 12.8, 39.2 20.5 Z"
        className="fill-amber-500/[0.20] dark:fill-amber-400/[0.18] stroke-amber-700/[0.48] dark:stroke-amber-300/[0.44]"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />

      {/* Iconic golden flanking domes */}
      <path
        d="M 14.8 27.5 C 14.8 22.4, 23.2 22.4, 23.2 27.5 Z M 40.8 27.5 C 40.8 22.4, 49.2 22.4, 49.2 27.5 Z"
        className="fill-amber-500/[0.18] dark:fill-amber-400/[0.16] stroke-amber-700/[0.44] dark:stroke-amber-300/[0.40]"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />

      {/* Crosses atop main and flanking domes */}
      <path
        d="M 32 7.5 V 13.8 M 29.8 9.8 H 34.2 M 19 19 V 23 M 17.6 20.5 H 20.4 M 45 19 V 23 M 43.6 20.5 H 46.4"
        className="stroke-amber-700/[0.55] dark:stroke-amber-300/[0.50]"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface KastelLandmarkProps {
  className?: string;
}

export function KastelLandmarkIcon({ className = '' }: KastelLandmarkProps) {
  return (
    <svg
      viewBox="0 0 80 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle stepped riverside stone embankment */}
      <path
        d="M 5 55 H 75 M 9 52 H 71"
        className="stroke-black/[0.28] dark:stroke-white/[0.26]"
        strokeWidth="1.25"
        strokeLinecap="round"
      />

      {/* Left & Right crenelated curtain rampart walls */}
      <path
        d="M 23 52 V 34 H 26.5 V 36.5 H 29.5 V 34 H 33 V 52 M 47 52 V 34 H 50.5 V 36.5 H 53.5 V 34 H 57 V 52"
        className="fill-stone-600/[0.06] dark:fill-stone-300/[0.05] stroke-black/[0.34] dark:stroke-white/[0.30]"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Central stone gatehouse (kapija) with battlements */}
      <path
        d="M 33 52 V 27 H 36 V 29.8 H 38.5 V 27 H 41.5 V 29.8 H 44 V 27 H 47 V 52"
        className="fill-stone-600/[0.08] dark:fill-stone-300/[0.065] stroke-black/[0.36] dark:stroke-white/[0.32]"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Left & Right flat-topped crenellated stone bastion towers */}
      <path
        d="M 9.5 52 L 11 25.5 V 21 H 14 V 23.5 H 16.5 V 21 H 19.5 V 23.5 H 22 V 21 H 24 V 25.5 L 23 52 M 57 52 L 56 25.5 V 21 H 58 V 23.5 H 60.5 V 21 H 63.5 V 23.5 H 66 V 21 H 69 V 25.5 L 70.5 52"
        className="fill-stone-600/[0.08] dark:fill-stone-300/[0.065] stroke-black/[0.36] dark:stroke-white/[0.32]"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bastion parapet cornice bands */}
      <path
        d="M 10.8 26.5 H 24 M 56 26.5 H 69.2"
        className="stroke-black/[0.26] dark:stroke-white/[0.24]"
        strokeWidth="1.05"
        strokeLinecap="round"
      />

      {/* Subtle horizontal stone masonry courses */}
      <path
        d="M 10.6 39 H 23 M 57 39 H 69.4 M 23.5 44 H 33 M 47 44 H 56.5 M 33.5 36 H 46.5"
        className="stroke-black/[0.16] dark:stroke-white/[0.15]"
        strokeWidth="0.9"
      />

      {/* Central arched stone fortress gateway */}
      <path
        d="M 36 52 V 43 A 4 4 0 0 1 44 43 V 52"
        className="fill-black/[0.08] dark:fill-white/[0.10] stroke-black/[0.36] dark:stroke-white/[0.32]"
        strokeWidth="1.2"
      />

      {/* Narrow tower & wall embrasures (puškarnice) */}
      <path
        d="M 17 34.5 V 30.5 M 17 46 V 42.5 M 63 34.5 V 30.5 M 63 46 V 42.5 M 28 41.5 V 39 M 52 41.5 V 39 M 40 34.5 V 32"
        className="stroke-black/[0.26] dark:stroke-white/[0.24]"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
    </svg>
  );
}

export type HighwayCarVariant = 'slate' | 'silver' | 'navy' | 'sand';
export type HighwayCarDirection = 'up' | 'down' | 'left' | 'right';

interface HighwayCarProps {
  direction: HighwayCarDirection;
  variant?: HighwayCarVariant;
  className?: string;
}

const CAR_ROTATION_CLASSES: Record<HighwayCarDirection, string> = {
  up: '',
  down: 'rotate-180',
  left: '-rotate-90',
  right: 'rotate-90',
};

const CAR_BODY_CLASSES: Record<HighwayCarVariant, string> = {
  slate: 'fill-zinc-800 dark:fill-zinc-400 stroke-black/30 dark:stroke-black/35',
  silver: 'fill-slate-500 dark:fill-zinc-200 stroke-black/25 dark:stroke-black/30',
  navy: 'fill-slate-700 dark:fill-sky-300/75 stroke-black/30 dark:stroke-black/35',
  sand: 'fill-stone-600 dark:fill-stone-300/85 stroke-black/25 dark:stroke-black/30',
};

export function HighwayCarIcon({
  direction,
  variant = 'slate',
  className = '',
}: HighwayCarProps) {
  return (
    <svg
      viewBox="0 0 18 34"
      fill="none"
      aria-hidden="true"
      className={`${CAR_ROTATION_CLASSES[direction]} ${className}`}
    >
      {/* Subtle soft headlight beams ahead (top of SVG = front of car) */}
      <path
        d="M 4.5 7 L 2.2 0.8 H 7.2 L 6.6 7 Z M 11.4 7 L 10.8 0.8 H 15.8 L 13.5 7 Z"
        className="fill-amber-200/35 dark:fill-amber-100/25"
      />

      {/* Car body chassis */}
      <rect
        x="3.5"
        y="6.5"
        width="11"
        height="22"
        rx="3.4"
        className={CAR_BODY_CLASSES[variant]}
        strokeWidth="0.9"
      />

      {/* Front windshield & cabin roof */}
      <rect
        x="5"
        y="11"
        width="8"
        height="4.4"
        rx="1.2"
        className="fill-sky-100/80 dark:fill-zinc-900/80"
      />
      <rect
        x="5.3"
        y="15.8"
        width="7.4"
        height="5.2"
        rx="1"
        className="fill-white/18 dark:fill-white/25"
      />
      {/* Rear window */}
      <rect
        x="5.3"
        y="21.5"
        width="7.4"
        height="3.2"
        rx="1"
        className="fill-sky-100/65 dark:fill-zinc-900/75"
      />

      {/* Headlights (front) */}
      <rect
        x="4.6"
        y="6.7"
        width="2.3"
        height="1.2"
        rx="0.5"
        className="fill-amber-100 dark:fill-amber-100"
      />
      <rect
        x="11.1"
        y="6.7"
        width="2.3"
        height="1.2"
        rx="0.5"
        className="fill-amber-100 dark:fill-amber-100"
      />

      {/* Tail-lights (rear) */}
      <rect
        x="4.6"
        y="27"
        width="2.4"
        height="1.2"
        rx="0.5"
        className="fill-red-500/90 dark:fill-red-400"
      />
      <rect
        x="11"
        y="27"
        width="2.4"
        height="1.2"
        rx="0.5"
        className="fill-red-500/90 dark:fill-red-400"
      />
    </svg>
  );
}

type HillVariant = 'range' | 'knoll' | 'peaks';

interface HillClusterProps {
  variant: HillVariant;
  className?: string;
}

export function HillClusterSvg({ variant, className = '' }: HillClusterProps) {
  if (variant === 'knoll') {
    return (
      <svg
        viewBox="0 0 110 46"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        {/* Soft background shoulder */}
        <path
          d="M 46 38 C 58 22, 74 16, 86 21 C 94 24, 100 31, 105 38 Z"
          className="fill-emerald-800/[0.045] dark:fill-emerald-300/[0.035] stroke-black/[0.17] dark:stroke-white/[0.15]"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Primary rolling hill */}
        <path
          d="M 6 38 C 18 22, 32 10, 48 14 C 60 17, 70 28, 82 38 Z"
          className="fill-emerald-800/[0.06] dark:fill-emerald-300/[0.05] stroke-black/[0.23] dark:stroke-white/[0.20]"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Subtle topographic contour lines */}
        <path
          d="M 24 33 C 34 25, 45 23, 56 30"
          className="stroke-black/[0.12] dark:stroke-white/[0.11]"
          strokeWidth="0.95"
          strokeLinecap="round"
          strokeDasharray="3 3"
        />
        <path
          d="M 3 38 H 107"
          className="stroke-black/[0.10] dark:stroke-white/[0.09]"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === 'peaks') {
    return (
      <svg
        viewBox="0 0 144 56"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        {/* Distant ridge */}
        <path
          d="M 24 46 C 38 26, 54 14, 70 18 C 82 21, 90 12, 104 16 C 118 20, 128 32, 138 46 Z"
          className="fill-emerald-800/[0.045] dark:fill-emerald-300/[0.035] stroke-black/[0.18] dark:stroke-white/[0.16]"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Foreground undulating hill */}
        <path
          d="M 6 46 C 18 32, 30 22, 44 25 C 56 28, 66 36, 78 33 C 92 29, 104 20, 118 26 C 127 30, 134 38, 140 46 Z"
          className="fill-emerald-800/[0.065] dark:fill-emerald-300/[0.055] stroke-black/[0.24] dark:stroke-white/[0.21]"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Gentle contour lines */}
        <path
          d="M 26 40 C 36 34, 46 34, 56 39 M 92 39 C 102 33, 112 32, 122 39"
          className="stroke-black/[0.12] dark:stroke-white/[0.11]"
          strokeWidth="0.95"
          strokeLinecap="round"
          strokeDasharray="3 3"
        />
        <path
          d="M 4 46 H 141"
          className="stroke-black/[0.10] dark:stroke-white/[0.09]"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 132 52"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Rear gentle slope */}
      <path
        d="M 44 43 C 58 24, 74 12, 92 16 C 106 19, 116 30, 126 43 Z"
        className="fill-emerald-800/[0.045] dark:fill-emerald-300/[0.035] stroke-black/[0.18] dark:stroke-white/[0.16]"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Front main hill */}
      <path
        d="M 6 43 C 20 26, 36 14, 54 19 C 68 23, 78 33, 92 43 Z"
        className="fill-emerald-800/[0.065] dark:fill-emerald-300/[0.055] stroke-black/[0.24] dark:stroke-white/[0.21]"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Topographic contour hints */}
      <path
        d="M 28 36 C 40 28, 52 27, 64 35 M 78 32 C 88 26, 98 26, 108 34"
        className="stroke-black/[0.12] dark:stroke-white/[0.11]"
        strokeWidth="0.95"
        strokeLinecap="round"
        strokeDasharray="3 3"
      />
      <path
        d="M 4 43 H 128"
        className="stroke-black/[0.10] dark:stroke-white/[0.09]"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}
