import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ExternalLink, Loader2 } from 'lucide-react';
import { EASE_OUT_EXPO, MEMBERSHIP_FORM } from '../../config';

interface JoinSurveyCardProps {
  panelId: string;
  kicker: string;
  title: string;
  description: string;
  expandCta: string;
  collapseCta: string;
  embedNote: string;
  openExternalLabel: string;
  loadingLabel: string;
  iframeTitle: string;
}

export function JoinSurveyCard({
  panelId,
  kicker,
  title,
  description,
  expandCta,
  collapseCta,
  embedNote,
  openExternalLabel,
  loadingLabel,
  iframeTitle,
}: JoinSurveyCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const handleToggle = () => {
    setIsExpanded((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => {
          panelRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
          });
        }, 120);
      }
      return next;
    });
  };

  return (
    <div className="group relative overflow-hidden rounded-lg border border-[#DC2626]/30 dark:border-[#EF4444]/30 bg-white/90 dark:bg-[#141215]/92 backdrop-blur-xs shadow-[0_18px_48px_-24px_rgba(220,38,38,0.34)] dark:shadow-[0_22px_58px_-22px_rgba(220,38,38,0.4)] transition-all duration-200 hover:border-[#DC2626]/55 dark:hover:border-[#EF4444]/55">
      {/* Top highlighted crimson accent rule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#DC2626] via-[#F87171] to-[#DC2626]/25"
      />

      {/* Ambient architectural crimson wash */}
      <div
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(640px circle at 88% 0%, rgba(220, 38, 38, 0.11), transparent 62%), radial-gradient(480px circle at 10% 100%, rgba(220, 38, 38, 0.06), transparent 60%)',
        }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative p-6 sm:p-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-px w-5 bg-[#DC2626] dark:bg-[#EF4444]"
            />
            <p className="text-xs font-semibold tracking-wide text-[#DC2626] dark:text-[#EF4444]">
              {kicker}
            </p>
          </div>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0A0B] dark:text-white [text-wrap:balance]">
            {title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8]">
            {description}
          </p>
        </div>

        <div className="shrink-0">
          <button
            type="button"
            onClick={handleToggle}
            aria-expanded={isExpanded}
            aria-controls={panelId}
            className={`inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
              isExpanded
                ? 'border border-black/15 dark:border-white/15 bg-black/5 dark:bg-white/8 text-[#0A0A0B] dark:text-white hover:bg-black/10 dark:hover:bg-white/12'
                : 'bg-[#DC2626] text-white shadow-[0_8px_22px_-6px_rgba(220,38,38,0.6)] hover:bg-[#B91C1C] hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-6px_rgba(220,38,38,0.72)]'
            }`}
          >
            <span>{isExpanded ? collapseCta : expandCta}</span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                isExpanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id={panelId}
            ref={panelRef}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="relative border-t border-[#DC2626]/20 dark:border-[#EF4444]/20 bg-[#F4F4F6]/85 dark:bg-[#0D0D10]/92 p-4 sm:p-6"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
              <span>{embedNote}</span>
              <a
                href={MEMBERSHIP_FORM.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#DC2626] dark:hover:text-[#EF4444] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                <span>{openExternalLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="relative w-full overflow-hidden rounded-md border border-black/10 dark:border-white/10 bg-white">
              {!hasLoaded && (
                <div className="absolute inset-0 flex items-center justify-center gap-2.5 bg-white text-sm text-[#52525B]">
                  <Loader2
                    className="h-4 w-4 animate-spin text-[#DC2626]"
                    aria-hidden="true"
                  />
                  <span>{loadingLabel}</span>
                </div>
              )}

              <iframe
                src={MEMBERSHIP_FORM.embedUrl}
                title={iframeTitle}
                loading="lazy"
                onLoad={() => setHasLoaded(true)}
                className="block w-full h-[680px] sm:h-[760px] border-0"
              >
                {loadingLabel}
              </iframe>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
