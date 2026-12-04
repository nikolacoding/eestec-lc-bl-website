import { motion } from 'motion/react';
import { EASE_OUT_EXPO, FADE_UP_ANIMATE, FADE_UP_INITIAL } from '../../config';
import { BoardMember, Language } from '../../types';
import { BoardCard } from './BoardCard';
import { SectionDivider } from './SectionDivider';

const CARD_SLOT_CLASS =
  'w-full sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]';

interface ExecutiveBoardSectionProps {
  title: string;
  subtitle: string;
  coordinatorsTitle: string;
  language: Language;
  photoPlaceholderLabel: string;
  vacantPositionLabel: string;
  vacantPositionNote: string;
  copyEmailAria: string;
  copiedLabel: string;
  openProfileAria: string;
  executiveMembers: BoardMember[];
  coordinatorMembers: BoardMember[];
  onSelectMember: (member: BoardMember) => void;
}

export function ExecutiveBoardSection({
  title,
  subtitle,
  coordinatorsTitle,
  language,
  photoPlaceholderLabel,
  vacantPositionLabel,
  vacantPositionNote,
  copyEmailAria,
  copiedLabel,
  openProfileAria,
  executiveMembers,
  coordinatorMembers,
  onSelectMember,
}: ExecutiveBoardSectionProps) {
  const [chairperson, ...secondTierMembers] = executiveMembers;

  return (
    <section className="pb-12">
      <motion.div
        initial={FADE_UP_INITIAL}
        animate={FADE_UP_ANIMATE}
        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
        className="max-w-2xl"
      >
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A0A0B] dark:text-white [text-wrap:balance]">
          {title}
        </h1>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
          {subtitle}
        </p>
      </motion.div>

      {chairperson && (
        <div className="mt-10 flex justify-center">
          <motion.div
            initial={FADE_UP_INITIAL}
            animate={FADE_UP_ANIMATE}
            transition={{ duration: 0.25, delay: 0.05, ease: EASE_OUT_EXPO }}
            className={CARD_SLOT_CLASS}
          >
            <BoardCard
              member={chairperson}
              language={language}
              photoPlaceholderLabel={photoPlaceholderLabel}
              vacantPositionLabel={vacantPositionLabel}
              vacantPositionNote={vacantPositionNote}
              copyEmailAria={copyEmailAria}
              copiedLabel={copiedLabel}
              openProfileAria={openProfileAria}
              onSelect={onSelectMember}
              featured
            />
          </motion.div>
        </div>
      )}

      {secondTierMembers.length > 0 && (
        <div className="mt-5 flex flex-wrap justify-center gap-5">
          {secondTierMembers.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={FADE_UP_INITIAL}
              animate={FADE_UP_ANIMATE}
              transition={{
                duration: 0.25,
                delay: 0.09 + idx * 0.04,
                ease: EASE_OUT_EXPO,
              }}
              className={CARD_SLOT_CLASS}
            >
              <BoardCard
                member={member}
                language={language}
                photoPlaceholderLabel={photoPlaceholderLabel}
                vacantPositionLabel={vacantPositionLabel}
                vacantPositionNote={vacantPositionNote}
                copyEmailAria={copyEmailAria}
                copiedLabel={copiedLabel}
                openProfileAria={openProfileAria}
                onSelect={onSelectMember}
              />
            </motion.div>
          ))}
        </div>
      )}

      {coordinatorMembers.length > 0 && (
        <div className="mt-14">
          <SectionDivider label={coordinatorsTitle} tone="coordinator" />

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {coordinatorMembers.map((member, idx) => (
              <motion.div
                key={member.id}
                initial={FADE_UP_INITIAL}
                whileInView={FADE_UP_ANIMATE}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.25,
                  delay: idx * 0.04,
                  ease: EASE_OUT_EXPO,
                }}
                className="h-full"
              >
                <BoardCard
                  member={member}
                  language={language}
                  photoPlaceholderLabel={photoPlaceholderLabel}
                  vacantPositionLabel={vacantPositionLabel}
                  vacantPositionNote={vacantPositionNote}
                  copyEmailAria={copyEmailAria}
                  copiedLabel={copiedLabel}
                  openProfileAria={openProfileAria}
                  onSelect={onSelectMember}
                  compact
                />
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
