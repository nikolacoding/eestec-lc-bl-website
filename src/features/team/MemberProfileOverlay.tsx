import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Check, Copy, Mail, X } from 'lucide-react';
import { EASE_OUT_EXPO } from '../../config';
import { useClipboard } from '../../hooks';
import { BoardTier, Language, MemberProfile, ProfileTier } from '../../types';
import { MemberPhoto } from './MemberPhoto';
import { MemberTimelineChart } from './MemberTimelineChart';

const TIER_TEXT_COLOR: Record<ProfileTier, string> = {
  executive: 'text-[#DC2626] dark:text-[#EF4444]',
  coordinator: 'text-[#0369A1] dark:text-[#38BDF8]',
  supervisory: 'text-[#8A5A19] dark:text-[#D6A76C]',
};

const TIER_TOP_ACCENT: Record<ProfileTier, string> = {
  executive: 'border-t-[#DC2626] dark:border-t-[#EF4444]',
  coordinator: 'border-t-[#0369A1] dark:border-t-[#38BDF8]',
  supervisory: 'border-t-[#8A5A19] dark:border-t-[#D6A76C]',
};

interface ProfileEmailRowProps {
  email: string;
  tier: BoardTier;
  copyEmailAria: string;
  copiedLabel: string;
}

function ProfileEmailRow({
  email,
  tier,
  copyEmailAria,
  copiedLabel,
}: ProfileEmailRowProps) {
  const { copied, copy } = useClipboard();

  const hoverClass =
    tier === 'coordinator'
      ? 'hover:text-[#0369A1] dark:hover:text-[#38BDF8]'
      : 'hover:text-[#DC2626] dark:hover:text-[#EF4444]';

  const checkClass =
    tier === 'coordinator'
      ? 'text-[#0369A1] dark:text-[#38BDF8]'
      : 'text-[#DC2626] dark:text-[#EF4444]';

  return (
    <div className="flex items-center justify-between gap-2">
      <a
        href={`mailto:${email}`}
        className={`min-w-0 inline-flex items-center gap-2 text-sm text-[#52525B] dark:text-[#A1A1AA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${hoverClass}`}
      >
        <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate">{email}</span>
      </a>

      <button
        type="button"
        onClick={() => copy(email)}
        aria-label={`${copyEmailAria}: ${email}`}
        title={copied ? copiedLabel : copyEmailAria}
        className="shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-md text-[#71717A] dark:text-[#A1A1AA] hover:bg-black/5 dark:hover:bg-white/8 hover:text-[#0A0A0B] dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
      >
        {copied ? (
          <Check className={`h-3.5 w-3.5 ${checkClass}`} aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

interface MemberProfileOverlayProps {
  profile: MemberProfile | null;
  language: Language;
  onClose: () => void;
  backLabel: string;
  closeAria: string;
  photoPlaceholderLabel: string;
  copyEmailAria: string;
  copiedLabel: string;
  emptyBioFallback: string;
  timelineTitle: string;
  timelineTotalLabel: string;
  timelineActiveLabel: string;
  timelineCompletedLabel: string;
  timelineUpcomingLabel: string;
  timelinePresentLabel: string;
  timelineTodayLabel: string;
  timelineUnknownLabel: string;
}

export function MemberProfileOverlay({
  profile,
  language,
  onClose,
  backLabel,
  closeAria,
  photoPlaceholderLabel,
  copyEmailAria,
  copiedLabel,
  emptyBioFallback,
  timelineTitle,
  timelineTotalLabel,
  timelineActiveLabel,
  timelineCompletedLabel,
  timelineUpcomingLabel,
  timelinePresentLabel,
  timelineTodayLabel,
  timelineUnknownLabel,
}: MemberProfileOverlayProps) {
  useEffect(() => {
    if (!profile) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [profile, onClose]);

  if (typeof document === 'undefined') {
    return null;
  }

  const paragraphs = profile?.bio
    ? profile.bio
        .split(/\r?\n\s*\r?\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
    : [];

  return createPortal(
    <AnimatePresence>
      {profile && (
        <motion.div
          key="member-profile-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 dark:bg-black/75 backdrop-blur-[2px]"
        >
          <motion.div
            key={profile.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="member-profile-name"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            onClick={(event) => event.stopPropagation()}
            className={`relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-xl border border-black/15 dark:border-white/15 border-t-2 ${TIER_TOP_ACCENT[profile.tier]} bg-[#F7F7F8] dark:bg-[#121215] shadow-2xl`}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-3.5 sm:px-7 border-b border-black/10 dark:border-white/10 bg-[#F7F7F8]/95 dark:bg-[#121215]/95 backdrop-blur-xs">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 min-h-[36px] px-2 -ml-2 rounded-md text-sm font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0A0A0B] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/8 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{backLabel}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label={closeAria}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#71717A] dark:text-[#A1A1AA] hover:text-[#0A0A0B] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/8 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-8 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6 sm:gap-8 items-start">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-lg border border-black/10 dark:border-white/10">
                  <MemberPhoto
                    name={profile.name}
                    image={profile.image}
                    altLabel={photoPlaceholderLabel}
                    standalone
                  />
                </div>

                {profile.email && (
                  <div className="pt-3 border-t border-black/10 dark:border-white/10 space-y-1.5">
                    <ProfileEmailRow
                      email={profile.email}
                      tier={
                        profile.tier === 'supervisory'
                          ? 'executive'
                          : profile.tier
                      }
                      copyEmailAria={copyEmailAria}
                      copiedLabel={copiedLabel}
                    />
                    {profile.secondaryEmail && (
                      <ProfileEmailRow
                        email={profile.secondaryEmail}
                        tier={
                          profile.secondaryTier ??
                          (profile.tier === 'supervisory'
                            ? 'executive'
                            : profile.tier)
                        }
                        copyEmailAria={copyEmailAria}
                        copiedLabel={copiedLabel}
                      />
                    )}
                  </div>
                )}
              </div>

              <div className="min-w-0">
                {profile.teamCode ? (
                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs sm:text-sm leading-snug">
                    <span
                      className={`font-semibold ${TIER_TEXT_COLOR[profile.tier]}`}
                    >
                      {profile.teamCode}
                    </span>
                    {profile.teamName && (
                      <>
                        <span
                          aria-hidden="true"
                          className="text-[#71717A] dark:text-[#71717A]"
                        >
                          ·
                        </span>
                        <span className="font-medium text-[#52525B] dark:text-[#A1A1AA]">
                          {profile.teamName}
                        </span>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs sm:text-sm leading-snug">
                    <span
                      className={`font-semibold ${TIER_TEXT_COLOR[profile.tier]}`}
                    >
                      {profile.primaryRole}
                    </span>
                    {profile.secondaryRole && (
                      <>
                        <span
                          aria-hidden="true"
                          className="text-[#71717A] dark:text-[#71717A]"
                        >
                          ·
                        </span>
                        <span
                          className={`font-semibold ${
                            profile.secondaryTier
                              ? TIER_TEXT_COLOR[profile.secondaryTier]
                              : 'text-[#52525B] dark:text-[#A1A1AA]'
                          }`}
                        >
                          {profile.secondaryRole}
                        </span>
                      </>
                    )}
                  </div>
                )}

                <h2
                  id="member-profile-name"
                  className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0A0B] dark:text-white [text-wrap:balance]"
                >
                  {profile.name}
                </h2>

                <div className="my-4 border-t border-black/10 dark:border-white/10" />

                {paragraphs.length > 0 ? (
                  <div className="space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8]">
                    {paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-[#71717A] dark:text-[#A1A1AA]">
                    {emptyBioFallback}
                  </p>
                )}
              </div>
            </div>

            <MemberTimelineChart
              entries={profile.timeline}
              language={language}
              title={timelineTitle}
              totalLabel={timelineTotalLabel}
              activeLabel={timelineActiveLabel}
              completedLabel={timelineCompletedLabel}
              upcomingLabel={timelineUpcomingLabel}
              presentLabel={timelinePresentLabel}
              todayLabel={timelineTodayLabel}
              unknownLabel={timelineUnknownLabel}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
