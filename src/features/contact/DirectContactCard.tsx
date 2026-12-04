import { motion } from 'motion/react';
import { Check, Copy, Mail, MapPin } from 'lucide-react';
import { EASE_OUT_EXPO, FADE_UP_ANIMATE, FADE_UP_INITIAL } from '../../config';
import { useClipboard } from '../../hooks';

interface DirectContactCardProps {
  title: string;
  emailLabel: string;
  email: string;
  copyEmailAria: string;
  copiedLabel: string;
  addressLabel: string;
  address: string;
}

export function DirectContactCard({
  title,
  emailLabel,
  email,
  copyEmailAria,
  copiedLabel,
  addressLabel,
  address,
}: DirectContactCardProps) {
  const { copied, copy } = useClipboard();

  return (
    <motion.div
      initial={FADE_UP_INITIAL}
      animate={FADE_UP_ANIMATE}
      transition={{ duration: 0.3, delay: 0.08, ease: EASE_OUT_EXPO }}
      className="rounded-lg border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#121215]/90 p-5 sm:p-8 flex flex-col justify-between"
    >
      <div>
        <h2 className="font-display text-base sm:text-lg font-semibold text-[#0A0A0B] dark:text-white">
          {title}
        </h2>

        <div className="mt-5 sm:mt-6 space-y-5 sm:space-y-6">
          <div className="flex items-start gap-3 sm:gap-3.5">
            <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-md border border-black/10 dark:border-white/10 text-[#DC2626]">
              <Mail
                className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                aria-hidden="true"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] sm:text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                {emailLabel}
              </p>
              <button
                type="button"
                onClick={() => copy(email)}
                aria-label={copyEmailAria}
                className="mt-0.5 inline-flex flex-wrap items-center gap-1.5 sm:gap-2 text-left text-xs sm:text-base font-medium text-[#0A0A0B] dark:text-white hover:text-[#DC2626] dark:hover:text-[#DC2626] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                <span className="break-all">{email}</span>
                {copied ? (
                  <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#DC2626] whitespace-nowrap shrink-0">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copiedLabel}</span>
                  </span>
                ) : (
                  <Copy
                    className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 text-[#52525B] dark:text-[#A1A1AA]"
                    aria-hidden="true"
                  />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-start gap-3 sm:gap-3.5">
            <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-md border border-black/10 dark:border-white/10 text-[#DC2626]">
              <MapPin
                className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                aria-hidden="true"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] sm:text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                {addressLabel}
              </p>
                <a
                  href={"https://maps.app.goo.gl/6d8jiSHWRbvbU2kR8"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-block text-xs sm:text-base font-medium text-[#0A0A0B] dark:text-white hover:text-[#DC2626] dark:hover:text-[#DC2626] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                >
                  {address}
                </a>
              <p className="mt-0.5 text-xs sm:text-base font-medium text-[#0A0A0B] dark:text-white">
                {address}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
