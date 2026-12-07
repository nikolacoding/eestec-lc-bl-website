import { useEffect, useRef, useState } from 'react';

interface MemberPhotoProps {
  name: string;
  image?: string;
  altLabel: string;
  muted?: boolean;
  standalone?: boolean;
  compact?: boolean;
  aspectClass?: string;
}

type ImageStatus = 'loading' | 'loaded' | 'error';

export function MemberPhoto({
  name,
  image,
  altLabel,
  muted = false,
  standalone = false,
  compact = false,
  aspectClass = 'aspect-[4/3]',
}: MemberPhotoProps) {
  const [status, setStatus] = useState<ImageStatus>(image ? 'loading' : 'error');
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!image) {
      setStatus('error');
      return;
    }

    const img = imgRef.current;
    if (img && img.complete) {
      setStatus(img.naturalWidth > 0 ? 'loaded' : 'error');
    } else {
      setStatus('loading');
    }
  }, [image]);

  const showImage = Boolean(image) && status !== 'error';
  const iconSize = compact ? 40 : 68;

  return (
    <div
      role={!showImage || status !== 'loaded' ? 'img' : undefined}
      aria-label={
        !showImage || status !== 'loaded' ? `${altLabel}: ${name}` : undefined
      }
      className={`relative ${aspectClass} w-full overflow-hidden flex items-center justify-center ${
        standalone ? '' : 'border-b border-black/10 dark:border-white/10'
      } ${
        muted
          ? 'bg-[#E8E8EB] dark:bg-[#141417]'
          : 'bg-[#E4E4E7] dark:bg-[#18181B]'
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 bg-member-grid"
      />
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`relative transition-opacity duration-200 ${
          muted
            ? 'text-[#A1A1AA] dark:text-[#3F3F46]'
            : 'text-[#71717A] dark:text-[#52525B]'
        } ${status === 'loaded' ? 'opacity-0' : 'opacity-100'}`}
      >
        <circle cx="32" cy="22" r="11" stroke="currentColor" strokeWidth="2" />
        <path
          d="M14 54C14 44.0589 22.0589 36 32 36C41.9411 36 50 44.0589 50 54"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
        />
      </svg>

      {showImage && (
        <img
          ref={imgRef}
          src={image}
          alt={name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-200 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
