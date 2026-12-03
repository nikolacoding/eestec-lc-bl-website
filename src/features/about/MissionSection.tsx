import { motion } from 'motion/react';
import { EASE_OUT_EXPO, FADE_UP_ANIMATE, FADE_UP_INITIAL } from '../../config';

interface MissionSectionProps {
  title: string;
  paragraph1: string;
  paragraph2: string;
}

export function MissionSection({
  title,
  paragraph1,
  paragraph2,
}: MissionSectionProps) {
  return (
    <motion.section
      initial={FADE_UP_INITIAL}
      whileInView={FADE_UP_ANIMATE}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
      className="pt-14 sm:pt-16"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="font-display text-3xl sm:text-2xl lg:text-5xl font-bold text-[#0A0A0B] dark:text-white">
            {title}
          </h2>
        </div>
        <div className="md:col-span-8 space-y-4 text-sm sm:text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
          <p>{paragraph1}</p>
          <p>{paragraph2}</p>
        </div>
      </div>
    </motion.section>
  );
}
