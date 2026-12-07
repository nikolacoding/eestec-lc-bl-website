import { motion } from 'motion/react';
import { EASE_OUT_EXPO, FADE_UP_ANIMATE, FADE_UP_INITIAL } from '../../config';
import { CountUp } from '../../components/ui';
import { HomeStatItem } from '../../types';

interface StatsGridProps {
  stats: HomeStatItem[];
}

function StatCornerMotif({ id }: { id: string }) {
  const sharedClass =
    'h-11 w-11 text-[#DC2626]/30 dark:text-[#EF4444]/30 transition-all duration-300 ease-out group-hover:text-[#DC2626]/70 dark:group-hover:text-[#EF4444]/75 group-hover:scale-105';

  if (id === 'years') {
    return (
      <svg
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
        className={sharedClass}
      >
        <circle
          cx="22"
          cy="22"
          r="17"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <circle
          cx="22"
          cy="22"
          r="10"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M22 12V22L28.5 25.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === 'members') {
    return (
      <svg
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
        className={sharedClass}
      >
        <path
          d="M11 30L22 13L34 23L11 30Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M22 13L24 33"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeDasharray="2.5 2.5"
        />
        <circle cx="22" cy="13" r="2.75" fill="currentColor" />
        <circle cx="11" cy="30" r="2.5" fill="currentColor" />
        <circle cx="34" cy="23" r="2.5" fill="currentColor" />
        <circle
          cx="24"
          cy="33"
          r="2.25"
          stroke="currentColor"
          strokeWidth="1.25"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={sharedClass}
    >
      <path
        d="M7 29H13L17 17L22.5 31L27.5 13L31.5 24H37"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="7"
        y1="35"
        x2="37"
        y2="35"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeDasharray="3 3"
      />
    </svg>
  );
}

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-5 sm:grid-cols-3">
      {stats.map((stat, idx) => (
        <motion.div
          key={stat.id}
          initial={FADE_UP_INITIAL}
          animate={FADE_UP_ANIMATE}
          transition={{
            duration: 0.35,
            delay: 0.08 * (idx + 1),
            ease: EASE_OUT_EXPO,
          }}
          className="group relative overflow-hidden rounded-lg border border-black/15 dark:border-white/15 bg-white/85 dark:bg-[#121215]/88 backdrop-blur-xs p-6 sm:p-8 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#DC2626]/55 dark:hover:border-[#EF4444]/55 hover:shadow-[0_14px_34px_-16px_rgba(220,38,38,0.28)]"
        >
          {/* Animated top crimson accent line */}
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: 0.55,
              delay: 0.16 + idx * 0.09,
              ease: EASE_OUT_EXPO,
            }}
            style={{ transformOrigin: 'left center' }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#DC2626] via-[#EF4444]/80 to-transparent opacity-75 transition-opacity duration-200 group-hover:opacity-100"
          />

          <div className="relative flex items-start justify-between gap-4">
            <div className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#DC2626] dark:text-[#EF4444] transition-transform duration-200 ease-out group-hover:translate-x-0.5">
              <CountUp target={stat.value} suffix={stat.suffix} />
            </div>

            <div className="shrink-0 -mt-1 -mr-1">
              <StatCornerMotif id={stat.id} />
            </div>
          </div>

          <div className="relative mt-4">
            <div
              aria-hidden="true"
              className="h-px w-full bg-black/8 dark:bg-white/8 overflow-hidden"
            >
              <div className="h-full w-10 bg-[#DC2626] dark:bg-[#EF4444] origin-left transition-transform duration-250 ease-out group-hover:scale-x-[2.2]" />
            </div>

            <p className="mt-3 text-sm sm:text-base font-medium text-[#0A0A0B] dark:text-white">
              {stat.label}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
