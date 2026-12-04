import { KeyboardEvent } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { useClipboard } from '../../hooks';
import { BoardMember, BoardTier, Language } from '../../types';
import { MemberPhoto } from './MemberPhoto';

const TIER_TEXT_COLOR: Record<BoardTier, string> = {
  executive: 'text-[#DC2626] dark:text-[#EF4444]',
  coordinator: 'text-[#0369A1] dark:text-[#38BDF8]',
};

interface EmailRowProps {
  email: string;
  tier: BoardTier;
  copyEmailAria: string;
  copiedLabel: string;
}

function EmailRow({ email, tier, copyEmailAria, copiedLabel }: EmailRowProps) {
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
        onClick={(event) => event.stopPropagation()}
        className={`min-w-0 inline-flex items-center gap-2 text-sm text-[#52525B] dark:text-[#A1A1AA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${hoverClass}`}
      >
        <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate">{email}</span>
      </a>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          copy(email);
        }}
        aria-label={`${copyEmailAria}: ${email}`}
        title={copied ? copiedLabel : copyEmailAria}
        className="shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-md text-[#71717A] dark:text-[#A1A1AA] hover:bg-black/5 dark:hover:bg-white/8 hover:text-[#0A0A0B] dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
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

interface BoardCardProps {
  member: BoardMember;
  language: Language;
  photoPlaceholderLabel: string;
  vacantPositionLabel: string;
  vacantPositionNote: string;
  copyEmailAria: string;
  copiedLabel: string;
  openProfileAria: string;
  onSelect?: (member: BoardMember) => void;
  featured?: boolean;
  compact?: boolean;
}

export function BoardCard({
  member,
  language,
  photoPlaceholderLabel,
  vacantPositionLabel,
  vacantPositionNote,
  copyEmailAria,
  copiedLabel,
  openProfileAria,
  onSelect,
  featured = false,
  compact = false,
}: BoardCardProps) {
  const roleText = member.role[language];
  const secondaryText = member.secondaryNote?.[language];
  const teamNameText = member.teamName?.[language];
  const displayName = member.vacant
    ? vacantPositionLabel
    : (member.name ?? vacantPositionLabel);

  const isInteractive = Boolean(onSelect) && !member.vacant;

  const primaryRoleColor = TIER_TEXT_COLOR[member.tier];
  const secondaryRoleColor = member.secondaryTier
    ? TIER_TEXT_COLOR[member.secondaryTier]
    : 'text-[#52525B] dark:text-[#A1A1AA]';

  const cardSurfaceClass = member.vacant
    ? 'border-dashed border-black/15 dark:border-white/15 bg-white/55 dark:bg-[#121215]/60 hover:border-black/25 dark:hover:border-white/25'
    : featured
      ? 'border-black/10 dark:border-white/10 border-t-2 border-t-[#DC2626] dark:border-t-[#DC2626] bg-white/85 dark:bg-[#121215]/95 hover:border-[#DC2626]/50 dark:hover:border-[#DC2626]/50'
      : member.tier === 'coordinator'
        ? 'border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#121215]/90 hover:border-[#0369A1]/45 dark:hover:border-[#38BDF8]/45'
        : 'border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#121215]/90 hover:border-[#DC2626]/50 dark:hover:border-[#DC2626]/50';

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (!isInteractive) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect?.(member);
    }
  };

  return (
    <article
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      aria-label={isInteractive ? `${openProfileAria}: ${displayName}` : undefined}
      onClick={isInteractive ? () => onSelect?.(member) : undefined}
      onKeyDown={handleKeyDown}
      className={`h-full overflow-hidden rounded-lg border transition-all duration-200 flex flex-col ${cardSurfaceClass} ${
        isInteractive
          ? 'cursor-pointer hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]'
          : ''
      }`}
    >
      <MemberPhoto
        name={member.vacant ? roleText : displayName}
        image={member.vacant ? undefined : member.image}
        altLabel={photoPlaceholderLabel}
        muted={member.vacant}
      />

      <div
        className={`${compact ? 'p-5' : 'p-6'} flex-1 flex flex-col justify-between`}
      >
        <div>
          {member.teamCode ? (
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs leading-snug">
              <span className={`font-semibold ${primaryRoleColor}`}>
                {member.teamCode}
              </span>
              {teamNameText && (
                <>
                  <span
                    aria-hidden="true"
                    className="text-[#71717A] dark:text-[#71717A]"
                  >
                    ·
                  </span>
                  <span className="font-medium text-[#52525B] dark:text-[#A1A1AA]">
                    {teamNameText}
                  </span>
                </>
              )}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs leading-snug">
              <span className={`font-semibold ${primaryRoleColor}`}>
                {roleText}
              </span>
              {secondaryText && (
                <>
                  <span
                    aria-hidden="true"
                    className="text-[#71717A] dark:text-[#71717A]"
                  >
                    ·
                  </span>
                  <span className={`font-semibold ${secondaryRoleColor}`}>
                    {secondaryText}
                  </span>
                </>
              )}
            </div>
          )}

          <h3
            className={`mt-1.5 font-display text-lg font-semibold leading-snug ${
              member.vacant
                ? 'text-[#71717A] dark:text-[#71717A] font-medium'
                : 'text-[#0A0A0B] dark:text-white'
            }`}
          >
            {displayName}
          </h3>

          {member.vacant && (
            <p className="mt-1 text-xs text-[#71717A] dark:text-[#71717A]">
              {vacantPositionNote}
            </p>
          )}
        </div>

        <div className="mt-5 pt-4 border-t border-black/8 dark:border-white/8 space-y-1.5">
          <EmailRow
            email={member.email}
            tier={member.tier}
            copyEmailAria={copyEmailAria}
            copiedLabel={copiedLabel}
          />
          {member.secondaryEmail && (
            <EmailRow
              email={member.secondaryEmail}
              tier={member.secondaryTier ?? member.tier}
              copyEmailAria={copyEmailAria}
              copiedLabel={copiedLabel}
            />
          )}
        </div>
      </div>
    </article>
  );
}
