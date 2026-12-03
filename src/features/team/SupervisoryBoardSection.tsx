import { motion } from 'motion/react';
import { EASE_OUT_EXPO, FADE_UP_ANIMATE, FADE_UP_INITIAL } from '../../config';
import { SupervisoryMember } from '../../types';
import { MemberPhoto } from './MemberPhoto';

interface SupervisoryBoardSectionProps {
  title: string;
  description: string;
  photoPlaceholderLabel: string;
  members: SupervisoryMember[];
}

export function SupervisoryBoardSection({
  title,
  description,
  photoPlaceholderLabel,
  members,
}: SupervisoryBoardSectionProps) {
  return (
    <section className="pt-16">
      <motion.div
        initial={FADE_UP_INITIAL}
        whileInView={FADE_UP_ANIMATE}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
        className="max-w-2xl"
      >
        <h2 className="font-display text-3xl sm:text-2xl lg:text-5xl font-bold tracking-tight text-[#0A0A0B] dark:text-white">
          {title}
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA]">
          {description}
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((member, idx) => (
          <motion.article
            key={member.id}
            initial={FADE_UP_INITIAL}
            whileInView={FADE_UP_ANIMATE}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.25,
              delay: idx * 0.04,
              ease: EASE_OUT_EXPO,
            }}
            className="overflow-hidden rounded-lg border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#121215]/90 transition-colors duration-200 hover:border-[#DC2626]/50 dark:hover:border-[#DC2626]/50"
          >
            <MemberPhoto
              name={member.name}
              image={member.image}
              altLabel={photoPlaceholderLabel}
            />
            <div className="p-6">
              <h3 className="font-display text-lg font-semibold text-[#0A0A0B] dark:text-white">
                {member.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {member.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
