import { useState } from 'react';
import { Image } from 'lucide-react';
import eestecLogo from '../../assets/images/EESTEC_log.webp';

interface EestecLogoProps {
  src?: string;
  alt?: string;
}

export function EestecLogo({
  src = eestecLogo,
  alt = 'EESTEC LC Banja Luka logo',
}: EestecLogoProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <span className="inline-flex items-center whitespace-nowrap shrink-0">
      {imageError ? (
        <span className="inline-flex h-10 w-20 items-center justify-center rounded-sm border border-black/15 dark:border-white/15 bg-black/5 dark:bg-white/5 text-[#71717A] dark:text-[#A1A1AA]">
          <Image className="h-4 w-4" aria-hidden="true" />
        </span>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="h-10 w-auto object-contain"
        />
      )}
    </span>
  );
}
