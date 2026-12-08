import { motion } from 'motion/react';
import {
  Code,
  LucideIcon,
  MessageCircle,
  Plane,
  Target,
  UsersRound,
} from 'lucide-react';
import { EASE_OUT_EXPO, FADE_UP_ANIMATE, FADE_UP_INITIAL } from '../../config';
import { ActivityId, ActivityItem } from '../../types';

const ACTIVITY_ICONS: Record<ActivityId, LucideIcon> = {
  workshops: Code,
  'soft-skills': MessageCircle,
  'international-events': UsersRound,
  travel: Plane,
};

interface ActivitiesSectionProps {
  title: string;
  subtitle: string;
  activities: ActivityItem[];
  missionTitle: string;
  missionParagraph1: string;
  missionParagraph2: string;
}

export function ActivitiesSection({
  title,
  subtitle,
  activities,
  missionTitle,
  missionParagraph1,
  missionParagraph2,
}: ActivitiesSectionProps) {
  return (
    <section className="py-14 sm:py-20 border-t border-black/10 dark:border-white/10">
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A0A0B] dark:text-white">
          {title}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#27272A] dark:text-[#D4D4D8]">
          {subtitle}
        </p>
      </div>

      <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {activities.map((activity, index) => {
          const Icon = ACTIVITY_ICONS[activity.id] ?? Code;
          return (
            <motion.article
              key={activity.id}
              initial={FADE_UP_INITIAL}
              whileInView={FADE_UP_ANIMATE}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.25,
                delay: index * 0.04,
                ease: EASE_OUT_EXPO,
              }}
              className="group relative overflow-hidden rounded-xl border border-black/10 dark:border-white/10 bg-white/85 dark:bg-[#0E0E12]/88 backdrop-blur-sm p-4 sm:p-6 min-h-[144px] sm:min-h-[176px] flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#DC2626]/50 dark:hover:border-[#EF4444]/50"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#DC2626]/70 via-[#DC2626]/25 to-transparent opacity-65 transition-opacity duration-200 group-hover:opacity-100"
              />

              <Icon
                aria-hidden="true"
                strokeWidth={1.25}
                className="pointer-events-none select-none absolute -right-4 -bottom-4 sm:-right-5 sm:-bottom-5 h-28 w-28 sm:h-36 sm:w-36 -rotate-12 text-[#DC2626]/[0.08] dark:text-[#EF4444]/[0.085] transition-all duration-300 group-hover:scale-105 group-hover:text-[#DC2626]/[0.14] dark:group-hover:text-[#EF4444]/[0.14]"
              />

              <div className="relative z-10">
                <h3 className="font-display text-sm sm:text-lg font-semibold leading-snug text-[#0A0A0B] dark:text-white">
                  {activity.title}
                </h3>
                <p className="mt-2 sm:mt-2.5 text-xs sm:text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {activity.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>

      <motion.article
        initial={FADE_UP_INITIAL}
        whileInView={FADE_UP_ANIMATE}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
        className="group relative mt-3 sm:mt-5 overflow-hidden rounded-xl border border-black/10 dark:border-white/10 bg-white/85 dark:bg-[#0E0E12]/88 backdrop-blur-sm p-4 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#DC2626]/50 dark:hover:border-[#EF4444]/50"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#DC2626]/70 via-[#DC2626]/25 to-transparent opacity-65 transition-opacity duration-200 group-hover:opacity-100"
        />

        <Target
          aria-hidden="true"
          strokeWidth={1.25}
          className="pointer-events-none select-none absolute -right-4 -bottom-4 sm:-right-5 sm:-bottom-5 h-28 w-28 sm:h-36 sm:w-36 -rotate-12 text-[#DC2626]/[0.08] dark:text-[#EF4444]/[0.085] transition-all duration-300 group-hover:scale-105 group-hover:text-[#DC2626]/[0.14] dark:group-hover:text-[#EF4444]/[0.14]"
        />

        <div className="relative z-10 min-w-0">
          <h3 className="font-display text-sm sm:text-lg font-semibold leading-snug text-[#0A0A0B] dark:text-white">
            {missionTitle}
          </h3>
          <p className="mt-2 sm:mt-2.5 text-xs sm:text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA] max-w-4xl">
            {missionParagraph1} {missionParagraph2}
          </p>
        </div>
      </motion.article>
    </section>
  );
}
