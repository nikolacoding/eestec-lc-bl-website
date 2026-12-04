import { motion } from 'motion/react';
import { EASE_OUT_EXPO, FADE_UP_ANIMATE, FADE_UP_INITIAL } from '../../config';

export type DividerTone = 'coordinator' | 'supervisory';

interface SectionDividerProps {
  label: string;
  tone: DividerTone;
}

const TONE_STYLES: Record<
  DividerTone,
  {
    text: string;
    accentLine: string;
  }
> = {
  coordinator: {
    text: 'text-[#0369A1] dark:text-[#38BDF8]',
    accentLine: 'bg-[#0369A1]/50 dark:bg-[#38BDF8]/50',
  },
  supervisory: {
    text: 'text-[#8A5A19] dark:text-[#D6A76C]',
    accentLine: 'bg-[#8A5A19]/45 dark:bg-[#D6A76C]/45',
  },
};

export function SectionDivider({ label, tone }: SectionDividerProps) {
  const styles = TONE_STYLES[tone];

  return (
    <motion.div
      initial={FADE_UP_INITIAL}
      whileInView={FADE_UP_ANIMATE}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
      className="flex items-center gap-3 sm:gap-4"
    >
      <span
        aria-hidden="true"
        className="h-px flex-1 bg-gradient-to-r from-transparent via-black/12 to-black/15 dark:via-white/12 dark:to-white/15"
      />
      <div className="flex items-center gap-2.5 shrink-0">
        <span
          aria-hidden="true"
          className={`h-px w-3.5 sm:w-5 ${styles.accentLine}`}
        />
        <h2
          className={`font-display text-sm sm:text-base font-semibold tracking-wide whitespace-nowrap ${styles.text}`}
        >
          {label}
        </h2>
        <span
          aria-hidden="true"
          className={`h-px w-3.5 sm:w-5 ${styles.accentLine}`}
        />
      </div>
      <span
        aria-hidden="true"
        className="h-px flex-1 bg-gradient-to-l from-transparent via-black/12 to-black/15 dark:via-white/12 dark:to-white/15"
      />
    </motion.div>
  );
}
