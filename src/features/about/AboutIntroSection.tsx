import { useState } from 'react';
import { motion } from 'motion/react';
import {
  EASE_OUT_EXPO,
  FADE_UP_ANIMATE,
  FADE_UP_INITIAL,
  MEDIA_ASSETS,
} from '../../config';

interface AboutIntroSectionProps {
  title: string;
  imageAlt: string;
  introParagraph1: string;
  introParagraph2: string;
}

export function AboutIntroSection({
  title,
  imageAlt,
  introParagraph1,
  introParagraph2,
}: AboutIntroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.section
      initial={FADE_UP_INITIAL}
      animate={FADE_UP_ANIMATE}
      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
      className="pb-14 sm:pb-16"
    >
      <h1 className="font-display text-3xl sm:text-2xl lg:text-5xl font-bold tracking-tight text-[#0A0A0B] dark:text-white [text-wrap:balance]">
        {title}
      </h1>

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
        <div className="md:col-span-5 overflow-hidden rounded-lg border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 aspect-video">
          {imageError ? (
            <div className="flex h-full w-full items-center justify-center p-6 text-center">
              <span className="font-display text-sm font-medium text-[#52525B] dark:text-[#A1A1AA]">
                {imageAlt}
              </span>
            </div>
          ) : (
            <img
              src={MEDIA_ASSETS.aboutWorkshop}
              alt={imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover"
            />
          )}
        </div>

        <div className="md:col-span-7 space-y-4 text-sm sm:text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
          <p>{introParagraph1}</p>
          <p>{introParagraph2}</p>
        </div>
      </div>
    </motion.section>
  );
}
