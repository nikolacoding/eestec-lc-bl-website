import { useState } from 'react';
import { motion } from 'motion/react';
import {
  EASE_OUT_EXPO,
  FADE_UP_ANIMATE,
  FADE_UP_INITIAL,
  MEDIA_ASSETS,
} from '../../config';
import { HomeStatItem, TranslationContent } from '../../types';
import { EestecAcronym } from './EestecAcronym';
import { StatsGrid } from './StatsGrid';

interface HeroSectionProps {
  content: TranslationContent['home'];
}

export function HeroSection({ content }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  const stats: HomeStatItem[] = [
    {
      id: 'years',
      value: content.stats.yearsValue,
      suffix: content.stats.yearsSuffix,
      label: content.stats.yearsLabel,
    },
    {
      id: 'members',
      value: content.stats.membersValue,
      suffix: content.stats.membersSuffix,
      label: content.stats.membersLabel,
    },
    {
      id: 'events',
      value: content.stats.eventsValue,
      suffix: content.stats.eventsSuffix,
      label: content.stats.eventsLabel,
    },
  ];

  return (
    <section className="relative overflow-hidden">
      {!imageError && (
        <img
          src={MEDIA_ASSETS.heroBackground}
          alt={content.heroImageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover object-[80%_center] sm:object-center blur-[3px] select-none"
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#EFEFF1]/78 dark:bg-[#0A0A0B]/74 transition-colors duration-200"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <motion.div
          initial={FADE_UP_INITIAL}
          animate={FADE_UP_ANIMATE}
          transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
          className="max-w-3xl"
        >
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0A0A0B] dark:text-white leading-[1.08]">
            <span className="block">{content.heroTitle.line1}</span>
            <EestecAcronym
              label={content.heroTitle.line2}
              fullName={content.kicker}
            />
            <span className="block">{content.heroTitle.line3}</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#27272A] dark:text-[#D4D4D8] max-w-2xl">
            {content.heroSubtitle}
          </p>
        </motion.div>

        <StatsGrid stats={stats} />
      </div>
    </section>
  );
}
