import { motion } from 'motion/react';
import {
  CONTACT_INFO,
  EASE_OUT_EXPO,
  FADE_UP_ANIMATE,
  FADE_UP_INITIAL,
} from '../../config';
import { TRANSLATIONS } from '../../data';
import { Language } from '../../types';
import { DirectContactCard } from './DirectContactCard';
import { SocialChannelsCard } from './SocialChannelsCard';

interface ContactPageProps {
  language: Language;
}

export function ContactPage({ language }: ContactPageProps) {
  const t = TRANSLATIONS[language].contact;
  const address =
    language === 'sr' ? CONTACT_INFO.address : CONTACT_INFO.addressEn;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <motion.div
        initial={FADE_UP_INITIAL}
        animate={FADE_UP_ANIMATE}
        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
        className="max-w-3xl"
      >
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A0A0B] dark:text-white leading-[1.12] [text-wrap:balance]">
          {t.title}
        </h1>
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA] max-w-2xl">
          {t.subtitle}
        </p>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 items-stretch">
        <DirectContactCard
          title={t.detailsTitle}
          emailLabel={t.emailLabel}
          email={CONTACT_INFO.email}
          copyEmailAria={t.copyEmailAria}
          copiedLabel={t.copiedLabel}
          addressLabel={t.addressLabel}
          address={address}
        />

        <SocialChannelsCard
          title={t.socialCardTitle}
          description={t.socialCardDescription}
        />
      </div>
    </div>
  );
}
