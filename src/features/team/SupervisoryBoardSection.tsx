import { KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import { EASE_OUT_EXPO, FADE_UP_ANIMATE, FADE_UP_INITIAL } from '../../config';
import { SupervisoryMember } from '../../types';
import { MemberPhoto } from './MemberPhoto';
import { SectionDivider } from './SectionDivider';

const CARD_SLOT_CLASS =
  'w-full sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]';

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

      <div className="mt-8 flex flex-wrap justify-center gap-5">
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
              delay: idx * 0.04,
              ease: EASE_OUT_EXPO,
            }}
            className={`${CARD_SLOT_CLASS} overflow-hidden rounded-lg border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#121215]/90 transition-all duration-200 hover:border-[#8A5A19]/45 dark:hover:border-[#D6A76C]/45 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]`}
          >
            <MemberPhoto
              name={member.name}
              image={member.image}
              altLabel={photoPlaceholderLabel}
            />
            <div className="p-5 sm:p-6">
              <p className="text-xs font-semibold text-[#8A5A19] dark:text-[#D6A76C]">
                {roleLabel}
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-[#0A0A0B] dark:text-white">
                {member.name}
              </h3>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
