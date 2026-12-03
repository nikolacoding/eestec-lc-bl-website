import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { EASE_OUT_EXPO, FADE_UP_ANIMATE, FADE_UP_INITIAL } from '../../config';

interface JoinSectionProps {
  title: string;
  description: string;
  ctaLabel: string;
  onContactClick: () => void;
}

export function JoinSection({
  title,
  description,
  ctaLabel,
  onContactClick,
}: JoinSectionProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <motion.div
        initial={FADE_UP_INITIAL}
        whileInView={FADE_UP_ANIMATE}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
        className="rounded-lg border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#121215]/90 p-8 sm:p-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
      >
        <div className="max-w-xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0A0B] dark:text-white [text-wrap:balance]">
            {title}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            {description}
          </p>
        </div>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onContactClick}
            className="inline-flex items-center gap-2.5 rounded-md bg-[#DC2626] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#B91C1C] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
