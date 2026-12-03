import { motion } from 'motion/react';
import { EASE_OUT_EXPO, FADE_UP_ANIMATE, FADE_UP_INITIAL } from '../../config';
import { CountUp } from '../../components/ui';
import { HomeStatItem } from '../../types';

interface StatsGridProps {
  stats: HomeStatItem[];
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
            duration: 0.3,
            delay: 0.08 * (idx + 1),
            ease: EASE_OUT_EXPO,
          }}
          className="rounded-lg border border-black/15 dark:border-white/15 bg-white/85 dark:bg-[#121215]/88 backdrop-blur-xs p-6 sm:p-8 transition-colors duration-200 hover:border-[#DC2626]/60 dark:hover:border-[#DC2626]/60"
        >
          <div className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#DC2626]">
            <CountUp target={stat.value} suffix={stat.suffix} />
          </div>
          <p className="mt-3 text-sm sm:text-base font-medium text-[#0A0A0B] dark:text-white">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
