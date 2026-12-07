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

const TIER_TOP_BAR: Record<ProfileTier, string> = {
  executive: 'from-[#DC2626] via-[#DC2626]/55 to-transparent dark:from-[#EF4444] dark:via-[#EF4444]/55',
  coordinator: 'from-[#0369A1] via-[#0369A1]/55 to-transparent dark:from-[#38BDF8] dark:via-[#38BDF8]/55',
  supervisory: 'from-[#8A5A19] via-[#8A5A19]/55 to-transparent dark:from-[#D6A76C] dark:via-[#D6A76C]/55',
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

  const accentHoverClass =
    tier === 'coordinator'
      ? 'hover:text-[#0369A1] dark:hover:text-[#38BDF8]'
      : 'hover:text-[#DC2626] dark:hover:text-[#EF4444]';

  const accentIconClass =
    tier === 'coordinator'
      ? 'text-[#0369A1] dark:text-[#38BDF8]'
      : 'text-[#DC2626] dark:text-[#EF4444]';

  return (
    <div className="flex items-center justify-between gap-2.5 rounded-lg border border-black/10 dark:border-white/10 bg-white/75 dark:bg-white/[0.03] px-3.5 py-2.5">
      <a
        href={`mailto:${email}`}
        className={`min-w-0 inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#27272A] dark:text-[#E4E4E7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${accentHoverClass}`}
      >
        <Mail className={`h-4 w-4 shrink-0 ${accentIconClass}`} aria-hidden="true" />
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
          <Check className={`h-3.5 w-3.5 ${accentIconClass}`} aria-hidden="true" />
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
          className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-6 bg-black/55 dark:bg-black/78 backdrop-blur-[3px]"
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
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-black/15 dark:border-white/15 bg-[#F4F4F6] dark:bg-[#101014] shadow-2xl"
          >
            {/* Tier-colored top gradient accent line */}
            <div
              aria-hidden="true"
              className={`h-[2.5px] w-full bg-gradient-to-r ${TIER_TOP_BAR[profile.tier]}`}
            />

            {/* Sticky Minimal Navigation Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 py-3 sm:px-7 border-b border-black/8 dark:border-white/8 bg-[#F4F4F6]/95 dark:bg-[#101014]/95 backdrop-blur-sm">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 min-h-[34px] px-2 -ml-2 rounded-md text-xs sm:text-sm font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0A0A0B] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/8 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{backLabel}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label={closeAria}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#71717A] dark:text-[#A1A1AA] hover:text-[#0A0A0B] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/8 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              {/* 1. Identity Header: Portrait + Name + Title */}
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="w-20 sm:w-24 shrink-0 overflow-hidden rounded-xl border border-black/12 dark:border-white/15 shadow-sm">
                  <MemberPhoto
                    name={profile.name}
                    image={profile.image}
                    altLabel={photoPlaceholderLabel}
                    standalone
                    compact
                    aspectClass="aspect-square"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h2
                    id="member-profile-name"
                    className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0A0B] dark:text-white leading-[1.12] [text-wrap:balance]"
                  >
                    {profile.name}
                  </h2>

                  {profile.teamCode ? (
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs sm:text-sm leading-snug">
                      <span
                        className={`font-semibold ${TIER_TEXT_COLOR[profile.tier]}`}
                      >
                        {profile.primaryRole}
                      </span>
                      {profile.teamName && (
                        <>
                          <span
                            aria-hidden="true"
                            className="text-[#71717A]"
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
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs sm:text-sm leading-snug">
                      <span
                        className={`font-semibold ${TIER_TEXT_COLOR[profile.tier]}`}
                      >
                        {profile.primaryRole}
                      </span>
                      {profile.secondaryRole && (
                        <>
                          <span
                            aria-hidden="true"
                            className="text-[#71717A]"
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
                </div>
              </div>

              {/* 2. Membership History — Immediately below Name & Title */}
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

              {/* 3. Everything Else: Bio & Direct Contact Emails */}
              <div className="space-y-5 pt-1">
                {paragraphs.length > 0 ? (
                  <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8]">
                    {paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-[#71717A] dark:text-[#A1A1AA]">
                    {emptyBioFallback}
                  </p>
                )}

                {profile.email && (
                  <div
                    className={`pt-4 border-t border-black/10 dark:border-white/10 grid grid-cols-1 gap-2.5 ${
                      profile.secondaryEmail ? 'sm:grid-cols-2' : ''
                    }`}
                  >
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
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
