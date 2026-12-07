import { useState } from 'react';
import { motion } from 'motion/react';
import {
  CONTACT_INFO,
  EASE_OUT_EXPO,
  FADE_UP_ANIMATE,
  FADE_UP_INITIAL,
  MEDIA_ASSETS,
} from '../../config';
import { TRANSLATIONS } from '../../data';
import { Language } from '../../types';
import { ContactRouteMapCard } from './ContactRouteMapCard';
import { FeaturedEmailCard } from './FeaturedEmailCard';

interface ContactPageProps {
  language: Language;
}

export function ContactPage({ language }: ContactPageProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const t = TRANSLATIONS[language].contact;
  const address =
    language === 'sr' ? CONTACT_INFO.address : CONTACT_INFO.addressEn;

  return (
    <div className="relative overflow-hidden">
      {!imageError && (
        <>
          <img
            src={MEDIA_ASSETS.contactBackground}
            alt=""
            aria-hidden="true"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`pointer-events-none absolute inset-0 z-0 h-full w-full scale-110 object-cover object-center blur-[6px] select-none transition-opacity duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          {imageLoaded && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#EFEFF1]/82 via-[#EFEFF1]/84 via-70% to-[#EFEFF1] dark:from-[#050507]/78 dark:via-[#050507]/82 dark:via-68% dark:to-[#050507] transition-colors duration-200"
            />
          )}
        </>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <motion.div
          initial={FADE_UP_INITIAL}
          animate={FADE_UP_ANIMATE}
          transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
          className="max-w-3xl"
        >
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A0A0B] dark:text-white leading-[1.12] [text-wrap:balance]">
            {t.title}
          </h1>
        </motion.div>

        <div className="mt-10 sm:mt-12 space-y-6">
          <ContactRouteMapCard
            title={t.mapTitle}
            subtitle={t.mapSubtitle}
            startLabel={t.mapStartLabel}
            startName={t.mapStartName}
            destinationLabel={t.mapDestinationLabel}
            destinationName={t.mapDestinationName}
            address={address}
            mapsUrl={CONTACT_INFO.mapsUrl}
            openMapsLabel={t.mapOpenMapsLabel}
          />

          <FeaturedEmailCard
            emailLabel={t.emailLabel}
            title={t.emailCardTitle}
            description={t.emailCardDescription}
            email={CONTACT_INFO.email}
            sendEmailLabel={t.sendEmailLabel}
            copyButtonLabel={t.copyButtonLabel}
            copyEmailAria={t.copyEmailAria}
            copiedLabel={t.copiedLabel}
          />
        </div>
      </div>
    </div>
  );
}
