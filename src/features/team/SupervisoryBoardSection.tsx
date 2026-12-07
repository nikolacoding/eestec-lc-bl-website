import { KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import { EASE_OUT_EXPO, FADE_UP_ANIMATE, FADE_UP_INITIAL } from '../../config';
import { SupervisoryMember } from '../../types';
import { MemberPhoto } from './MemberPhoto';
import { SectionDivider } from './SectionDivider';

interface SupervisoryBoardSectionProps {
  title: string;
  roleLabel: string;
  photoPlaceholderLabel: string;
  openProfileAria: string;
  members: SupervisoryMember[];
  onSelectMember: (member: SupervisoryMember) => void;
}

export function SupervisoryBoardSection({
  title,
  roleLabel,
  photoPlaceholderLabel,
  openProfileAria,
  members,
  onSelectMember,
}: SupervisoryBoardSectionProps) {
  const handleKeyDown = (
    event: KeyboardEvent<HTMLElement>,
    member: SupervisoryMember,
  ) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelectMember(member);
    }
  };

  return (
    <section className="pt-2">
      <SectionDivider label={title} tone="supervisory" />

      <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
        {members.map((member, idx) => (
          <motion.article
            key={member.id}
            role="button"
            tabIndex={0}
            aria-label={`${openProfileAria}: ${member.name}`}
            onClick={() => onSelectMember(member)}
            onKeyDown={(event) => handleKeyDown(event, member)}
            initial={FADE_UP_INITIAL}
            whileInView={FADE_UP_ANIMATE}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.25,
              delay: idx * 0.035,
              ease: EASE_OUT_EXPO,
            }}
            className="overflow-hidden rounded-lg border border-black/10 dark:border-white/10 bg-white/75 dark:bg-[#121215]/85 transition-all duration-200 hover:border-[#8A5A19]/45 dark:hover:border-[#D6A76C]/45 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
          >
            <MemberPhoto
              name={member.name}
              image={member.image}
              altLabel={photoPlaceholderLabel}
              compact
            />
            <div className="p-3 sm:p-3.5">
              <p className="text-[11px] font-semibold text-[#8A5A19] dark:text-[#D6A76C]">
                {roleLabel}
              </p>
              <h3 className="mt-0.5 font-display text-sm font-semibold leading-snug text-[#0A0A0B] dark:text-white">
                {member.name}
              </h3>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
