import { useState } from 'react';
import { Image } from 'lucide-react';
import { MEDIA_ASSETS } from '../../config';

interface EestecLogoProps {
  lightSrc?: string;
  darkSrc?: string;
  alt?: string;
  className?: string;
}

export function EestecLogo({
  lightSrc = MEDIA_ASSETS.logoRed,
  darkSrc = MEDIA_ASSETS.logoWhite,
  alt = 'EESTEC LC Banja Luka logo',
  className = 'h-9 sm:h-10 w-auto object-contain',
}: EestecLogoProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <span className="inline-flex items-center whitespace-nowrap shrink-0">
      {imageError ? (
        <span className="inline-flex h-10 w-20 items-center justify-center rounded-sm border border-black/15 dark:border-white/15 bg-black/5 dark:bg-white/5 text-[#71717A] dark:text-[#A1A1AA]">
          <Image className="h-4 w-4" aria-hidden="true" />
        </span>
      ) : (
        <>
          <img
            src={lightSrc}
            alt={alt}
            onError={() => setImageError(true)}
            className={`${className} block dark:hidden`}
          />
          <img
            src={darkSrc}
            alt={alt}
            onError={() => setImageError(true)}
            className={`${className} hidden dark:block`}
          />
        </>
      )}
    </span>
  );
}
