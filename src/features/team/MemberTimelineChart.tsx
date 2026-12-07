import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { EASE_OUT_EXPO } from '../../config';
import { Language, TimelineRoleEntry, TimelineRoleTier } from '../../types';
import { computeTimelineChart, RoleTimelineStatus } from '../../utils/timeline';

const TIER_LABEL_COLOR: Record<TimelineRoleTier, string> = {
  executive: 'text-[#DC2626] dark:text-[#EF4444]',
  coordinator: 'text-[#0369A1] dark:text-[#38BDF8]',
  supervisory: 'text-[#8A5A19] dark:text-[#D6A76C]',
  member: 'text-[#0A0A0B] dark:text-white',
};

const TIER_BAR_ACTIVE: Record<TimelineRoleTier, string> = {
  executive: 'bg-[#DC2626] dark:bg-[#EF4444]',
  coordinator: 'bg-[#0369A1] dark:bg-[#38BDF8]',
  supervisory: 'bg-[#8A5A19] dark:bg-[#D6A76C]',
  member: 'bg-[#52525B] dark:bg-[#A1A1AA]',
};

const TIER_BAR_COMPLETED: Record<TimelineRoleTier, string> = {
  executive: 'bg-[#DC2626]/40 dark:bg-[#EF4444]/40',
  coordinator: 'bg-[#0369A1]/40 dark:bg-[#38BDF8]/40',
  supervisory: 'bg-[#8A5A19]/40 dark:bg-[#D6A76C]/40',
  member: 'bg-[#52525B]/40 dark:bg-[#A1A1AA]/40',
};

interface MemberTimelineChartProps {
  entries: TimelineRoleEntry[];
  language: Language;
  title: string;
  totalLabel: string;
  activeLabel: string;
  completedLabel: string;
  upcomingLabel: string;
  presentLabel: string;
  todayLabel: string;
  unknownLabel: string;
}

export function MemberTimelineChart({
  entries,
  language,
  title,
  totalLabel,
  activeLabel,
  completedLabel,
  upcomingLabel,
  presentLabel,
  todayLabel,
  unknownLabel,
}: MemberTimelineChartProps) {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 60 * 60 * 1000);
    return () => window.clearInterval(interval);
  }, []);

  const chart = useMemo(
    () =>
      computeTimelineChart(entries, language, presentLabel, todayLabel, now),
    [entries, language, presentLabel, todayLabel, now],
  );

  if (!chart) {
    return (
      <div className="px-5 py-5 sm:px-8 sm:py-6 border-t border-black/10 dark:border-white/10 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-sm font-semibold tracking-tight text-[#0A0A0B] dark:text-white">
          {title}
        </h3>
        <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
          {unknownLabel}
        </p>
      </div>
    );
  }

  const getStatusLabel = (status: RoleTimelineStatus): string => {
    switch (status) {
      case 'active':
        return activeLabel;
      case 'completed':
        return completedLabel;
      case 'upcoming':
        return upcomingLabel;
    }
  };

  return (
    <div className="px-5 py-5 sm:px-8 sm:py-6 border-t border-black/10 dark:border-white/10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-sm font-semibold tracking-tight text-[#0A0A0B] dark:text-white">
          {title}
        </h3>
        <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] tabular-nums">
          <span>{totalLabel}</span>
          <span aria-hidden="true" className="mx-1.5 text-[#71717A]">
            ·
          </span>
          <span className="font-medium text-[#0A0A0B] dark:text-white">
            {chart.totalDurationLabel}
          </span>
        </p>
      </div>

      <div className="mt-4 space-y-3.5">
        {chart.rows.map((row, idx) => {
          const isCompleted = row.status === 'completed';
          const barClass = isCompleted
            ? TIER_BAR_COMPLETED[row.tier]
            : TIER_BAR_ACTIVE[row.tier];

          return (
            <div key={row.id} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-xs">
                <div className="flex flex-wrap items-baseline gap-x-1.5">
                  <span
                    className={`font-semibold ${TIER_LABEL_COLOR[row.tier]} ${
                      isCompleted ? 'opacity-75' : ''
                    }`}
                  >
                    {row.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[#71717A] dark:text-[#71717A]"
                  >
                    ·
                  </span>
                  <span
                    className={
                      isCompleted
                        ? 'text-[#71717A] dark:text-[#71717A]'
                        : 'text-[#52525B] dark:text-[#A1A1AA]'
                    }
                  >
                    {getStatusLabel(row.status)}
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline gap-x-1.5 text-[#52525B] dark:text-[#A1A1AA] tabular-nums">
                  <span>{row.periodLabel}</span>
                  {row.status !== 'upcoming' && (
                    <>
                      <span
                        aria-hidden="true"
                        className="text-[#71717A] dark:text-[#71717A]"
                      >
                        ·
                      </span>
                      <span className="font-medium text-[#0A0A0B] dark:text-[#E4E4E7]">
                        {row.durationLabel}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div
                className="relative h-2.5 w-full rounded-xs bg-black/6 dark:bg-white/7 overflow-hidden"
                aria-hidden="true"
              >
                {chart.yearTicks.map((tick) => (
                  <span
                    key={tick.label}
                    style={{ left: `${tick.positionPercent}%` }}
                    className="absolute inset-y-0 w-px bg-black/10 dark:bg-white/10"
                  />
                ))}

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.06 + idx * 0.05,
                    ease: EASE_OUT_EXPO,
                  }}
                  style={{
                    left: `${row.leftPercent}%`,
                    width: `${row.widthPercent}%`,
                    transformOrigin: 'left center',
                  }}
                  className={`absolute inset-y-0 rounded-xs ${barClass}`}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="relative mt-4 pt-2 border-t border-black/8 dark:border-white/8 flex items-center justify-between text-[11px] text-[#71717A] dark:text-[#71717A] tabular-nums">
        <span>{chart.startLabel}</span>

        {chart.yearTicks.map((tick) => (
          <span
            key={tick.label}
            style={{ left: `${tick.positionPercent}%` }}
            className="absolute top-2 -translate-x-1/2 hidden sm:inline"
          >
            {tick.label}
          </span>
        ))}

        <span>{chart.endLabel}</span>
      </div>
    </div>
  );
}
