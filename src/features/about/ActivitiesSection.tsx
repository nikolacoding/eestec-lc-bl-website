import { motion } from 'motion/react';
import { Code, LucideIcon, MessageCircle, Plane, UsersRound } from 'lucide-react';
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
}

export function ActivitiesSection({
  title,
  subtitle,
  activities,
}: ActivitiesSectionProps) {
  return (
    <section className="py-14 sm:py-16">
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl sm:text-2xl lg:text-5xl font-bold tracking-tight text-[#0A0A0B] dark:text-white">
          {title}
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA]">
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
              className="rounded-lg border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#121215]/90 p-3.5 sm:p-6 flex flex-col justify-between transition-colors duration-200 hover:border-[#DC2626]/50 dark:hover:border-[#DC2626]/50"
            >
              <div>
                <Icon
                  className="h-4 w-4 sm:h-5 sm:w-5 text-[#DC2626]"
                  aria-hidden="true"
                />
                <h3 className="mt-2 sm:mt-3 font-display text-sm sm:text-lg font-semibold leading-snug text-[#0A0A0B] dark:text-white">
                  {activity.title}
                </h3>
                <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {activity.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
