import { motion } from 'motion/react';
import {
  EASE_OUT_EXPO,
  FADE_UP_ANIMATE,
  FADE_UP_INITIAL,
  SOCIAL_LINKS,
} from '../../config';
import { SocialIcon } from '../../components/ui';

interface SocialChannelsCardProps {
  title: string;
  description: string;
}

export function SocialChannelsCard({
  title,
  description,
}: SocialChannelsCardProps) {
  return (
    <motion.div
      initial={FADE_UP_INITIAL}
      animate={FADE_UP_ANIMATE}
      transition={{ duration: 0.3, delay: 0.14, ease: EASE_OUT_EXPO }}
      className="rounded-lg border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#121215]/90 p-6 sm:p-8"
    >
      <h2 className="font-display text-lg font-semibold text-[#0A0A0B] dark:text-white">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
        {description}
      </p>

      <div className="mt-6 flex flex-col divide-y divide-black/10 dark:divide-white/10 border-t border-black/10 dark:border-white/10">
        {SOCIAL_LINKS.map((social) => (
          <a
            key={social.id}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between py-3.5 text-sm font-medium text-[#0A0A0B] dark:text-white hover:text-[#DC2626] dark:hover:text-[#DC2626] transition-colors"
          >
            <span>{social.label}</span>
            <SocialIcon platform={social.id} />
          </a>
        ))}
      </div>
    </motion.div>
  );
}
