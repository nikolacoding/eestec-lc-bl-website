import { motion } from 'motion/react';
import { EASE_OUT_EXPO, FADE_UP_ANIMATE, FADE_UP_INITIAL } from '../../config';
import { TRANSLATIONS } from '../../data';
import { Language } from '../../types';

interface NewsPageProps {
  language: Language;
}

export function NewsPage({ language }: NewsPageProps) {
  const t = TRANSLATIONS[language].news;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <motion.h1
        initial={FADE_UP_INITIAL}
        animate={FADE_UP_ANIMATE}
        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
        className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A0A0B] dark:text-white"
      >
        {t.title}
      </motion.h1>
    </div>
  );
}
