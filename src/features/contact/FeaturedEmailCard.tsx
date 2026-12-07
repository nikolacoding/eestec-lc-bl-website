import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { EASE_OUT_EXPO, FADE_UP_ANIMATE, FADE_UP_INITIAL } from '../../config';
import { useClipboard } from '../../hooks';

interface FeaturedEmailCardProps {
  emailLabel: string;
  title: string;
  description: string;
  email: string;
  sendEmailLabel: string;
  copyButtonLabel: string;
  copyEmailAria: string;
  copiedLabel: string;
}

export function FeaturedEmailCard({
  emailLabel,
  title,
  description,
  email,
  sendEmailLabel,
  copyButtonLabel,
  copyEmailAria,
  copiedLabel,
}: FeaturedEmailCardProps) {
  const { copied, copy } = useClipboard();

  return (
    <motion.section
      initial={FADE_UP_INITIAL}
      animate={FADE_UP_ANIMATE}
      transition={{ duration: 0.35, delay: 0.14, ease: EASE_OUT_EXPO }}
      aria-label={emailLabel}
      className="rounded-xl border border-black/10 dark:border-white/10 bg-white/85 dark:bg-[#111114]/92"
    >
      <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="flex items-start gap-4 min-w-0">
          <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-lg border border-black/10 dark:border-white/10 text-[#DC2626] dark:text-[#EF4444]">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA]">
              {emailLabel} · {title}
            </p>
            <a
              href={`mailto:${email}`}
              className="mt-1 inline-block font-display text-lg sm:text-2xl lg:text-[26px] font-bold tracking-tight text-[#0A0A0B] dark:text-white hover:text-[#DC2626] dark:hover:text-[#EF4444] transition-colors break-all sm:break-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
            >
              {email}
            </a>
            <p className="mt-1.5 text-sm text-[#52525B] dark:text-[#A1A1AA] max-w-xl leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0 lg:pl-4">
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] dark:bg-[#DC2626] dark:hover:bg-[#EF4444] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#DC2626]/25 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
          >
            <span>{sendEmailLabel}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => copy(email)}
            aria-label={copyEmailAria}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-black/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] hover:border-[#DC2626]/55 dark:hover:border-[#EF4444]/60 hover:text-[#DC2626] dark:hover:text-[#EF4444] px-4 py-2.5 text-sm font-semibold text-[#0A0A0B] dark:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
          >
            {copied ? (
              <>
                <Check
                  className="h-4 w-4 shrink-0 text-[#DC2626] dark:text-[#EF4444]"
                  aria-hidden="true"
                />
                <span className="text-[#DC2626] dark:text-[#EF4444]">
                  {copiedLabel}
                </span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copyButtonLabel}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.section>
  );
}
