import { motion } from 'motion/react';
import { EASE_OUT_EXPO, FADE_UP_ANIMATE, FADE_UP_INITIAL } from '../../config';
import { BoardMember } from '../../types';
import { BoardCard } from './BoardCard';

interface ExecutiveBoardSectionProps {
  title: string;
  subtitle: string;
  photoPlaceholderLabel: string;
  members: BoardMember[];
}

export function ExecutiveBoardSection({
  title,
  subtitle,
  photoPlaceholderLabel,
  members,
}: ExecutiveBoardSectionProps) {
  const [chairperson, ...otherMembers] = members;

  return (
    <section className="pb-16">
      <motion.div
        initial={FADE_UP_INITIAL}
        animate={FADE_UP_ANIMATE}
        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
        className="max-w-2xl"
      >
        <h1 className="font-display text-3xl sm:text-2xl lg:text-5xl font-bold tracking-tight text-[#0A0A0B] dark:text-white [text-wrap:balance]">
          {title}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA]">
          {subtitle}
        </p>
      </motion.div>

      {chairperson && (
        <motion.div
          initial={FADE_UP_INITIAL}
          animate={FADE_UP_ANIMATE}
          transition={{ duration: 0.3, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="mt-10"
        >
          <BoardCard
            member={chairperson}
            photoPlaceholderLabel={photoPlaceholderLabel}
            featured
          />
        </motion.div>
      )}

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {otherMembers.map((member, idx) => (
          <motion.div
            key={member.id}
            initial={FADE_UP_INITIAL}
            animate={FADE_UP_ANIMATE}
            transition={{
              duration: 0.25,
              delay: 0.1 + idx * 0.04,
              ease: EASE_OUT_EXPO,
            }}
          >
            <BoardCard
              member={member}
              photoPlaceholderLabel={photoPlaceholderLabel}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
