import { Mail } from 'lucide-react';
import { BoardMember } from '../../types';
import { MemberPhoto } from './MemberPhoto';

interface BoardCardProps {
  member: BoardMember;
  photoPlaceholderLabel: string;
  featured?: boolean;
}

export function BoardCard({
  member,
  photoPlaceholderLabel,
  featured = false,
}: BoardCardProps) {
  return (
    <article
      className={`overflow-hidden rounded-lg border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#121215]/90 transition-colors duration-200 hover:border-[#DC2626]/50 dark:hover:border-[#DC2626]/50 flex flex-col ${
        featured ? 'w-full max-w-sm mx-auto border-t-2 border-t-[#DC2626]' : ''
      }`}
    >
      <MemberPhoto
        name={member.name}
        image={member.image}
        altLabel={photoPlaceholderLabel}
      />

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display text-lg font-semibold text-[#0A0A0B] dark:text-white">
            {member.name}
          </h3>
          <p className="mt-1 text-xs font-semibold text-[#DC2626]">
            {member.role}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-black/8 dark:border-white/8">
          <a
            href={`mailto:${member.email}`}
            className="inline-flex items-center gap-2 text-sm text-[#52525B] dark:text-[#A1A1AA] hover:text-[#DC2626] dark:hover:text-[#DC2626] transition-colors break-all"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{member.email}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
