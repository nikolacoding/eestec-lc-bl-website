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
  executive:
    'bg-[#DC2626]/38 dark:bg-[#EF4444]/38 ring-1 ring-inset ring-[#DC2626]/40 dark:ring-[#EF4444]/40',
  coordinator:
    'bg-[#0369A1]/38 dark:bg-[#38BDF8]/38 ring-1 ring-inset ring-[#0369A1]/40 dark:ring-[#38BDF8]/40',
  supervisory:
    'bg-[#8A5A19]/38 dark:bg-[#D6A76C]/38 ring-1 ring-inset ring-[#8A5A19]/40 dark:ring-[#D6A76C]/40',
  member:
    'bg-[#52525B]/35 dark:bg-[#A1A1AA]/35 ring-1 ring-inset ring-[#52525B]/40 dark:ring-[#A1A1AA]/40',
};

const GANTT_GRID_COLS =
  'grid grid-cols-[96px_minmax(0,1fr)] sm:grid-cols-[142px_minmax(0,1fr)] gap-x-2.5 sm:gap-x-4';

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
      <div className="rounded-lg border border-black/10 dark:border-white/10 bg-white/75 dark:bg-[#17171C]/80 px-3.5 py-2.5 sm:px-4 sm:py-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]">
          {title}
        </h3>
        <p className="text-xs font-medium text-[#71717A] dark:text-[#A1A1AA]">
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
    <div className="rounded-lg border border-black/10 dark:border-white/10 bg-white/75 dark:bg-[#17171C]/80 px-3.5 py-3 sm:px-4 sm:py-3.5">
      {/* Header: Title + Total Membership Duration */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <h3 className="font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]">
          {title}
        </h3>
        <p className="text-[11px] text-[#52525B] dark:text-[#A1A1AA] tabular-nums">
          <span>{totalLabel}</span>
          <span aria-hidden="true" className="mx-1 text-[#71717A]">
            ·
          </span>
          <span className="font-semibold text-[#0A0A0B] dark:text-white">
            {chart.totalDurationLabel}
          </span>
        </p>
      </div>

      {/* Gantt Chart: Key Dates Header Above + Role Labels Left + Horizontal Bars Right */}
      <div className="mt-3">
        {/* Top Key Dates Axis Row */}
        <div className={`${GANTT_GRID_COLS} items-end pb-1.5 border-b border-black/10 dark:border-white/10`}>
          <div aria-hidden="true" />
          <div
            className={`relative ${
              chart.hasStaggeredMilestones ? 'h-8' : 'h-4'
            }`}
          >
            {chart.milestones.map((milestone) => {
              if (!milestone.showLabel) return null;

              const effectiveAlign =
                milestone.align === 'center' && milestone.positionPercent >= 84
                  ? 'right'
                  : milestone.align === 'center' && milestone.positionPercent <= 14
                    ? 'left'
                    : milestone.align;

              const horizontalStyle =
                effectiveAlign === 'right'
                  ? { right: 0 }
                  : effectiveAlign === 'left'
                    ? { left: 0 }
                    : { left: `${milestone.positionPercent}%` };

              const alignClass =
                effectiveAlign === 'center' ? '-translate-x-1/2' : '';

              const verticalClass = chart.hasStaggeredMilestones
                ? milestone.lane === 1
                  ? 'top-0'
                  : 'bottom-0'
                : 'bottom-0';

              return (
                <div
                  key={`label-${milestone.monthIndex}`}
                  style={horizontalStyle}
                  title={milestone.fullLabel}
                  className={`absolute ${alignClass} ${verticalClass} flex flex-col items-center`}
                >
                  <span
                    className={`text-[9.5px] sm:text-[10px] leading-none whitespace-nowrap tabular-nums ${
                      milestone.isToday
                        ? 'font-semibold text-[#0A0A0B] dark:text-white'
                        : 'font-medium text-[#52525B] dark:text-[#A1A1AA]'
                    }`}
                  >
                    {milestone.label}
                  </span>
                </div>
              );
            })}

            {/* Subtle tick connector from upper-tier staggered dates down to axis line */}
            {chart.hasStaggeredMilestones &&
              chart.milestones.map((milestone) => {
                if (!milestone.showLabel || milestone.lane !== 1) return null;
                return (
                  <span
                    key={`stem-${milestone.monthIndex}`}
                    aria-hidden="true"
                    style={{ left: `${milestone.positionPercent}%` }}
                    className="pointer-events-none absolute top-3.5 -bottom-1.5 w-0 border-l border-dashed border-black/22 dark:border-white/22"
                  />
                );
              })}
          </div>
        </div>

        {/* Gantt Rows with Continuous Vertical Dashed Key-Date Guides */}
        <div className="relative pt-2 pb-0.5 space-y-2">
          {/* Continuous Vertical Dashed Lines Across All Rows */}
          <div
            aria-hidden="true"
            className={`${GANTT_GRID_COLS} pointer-events-none absolute inset-0`}
          >
            <div />
            <div className="relative h-full">
              {chart.milestones.map((milestone) => {
                const posStyle =
                  milestone.align === 'right'
                    ? { right: 0 }
                    : { left: `${milestone.positionPercent}%` };

                return (
                  <span
                    key={`guide-${milestone.monthIndex}`}
                    style={posStyle}
                    className={`absolute inset-y-0 w-0 border-l border-dashed ${
                      milestone.isToday
                        ? 'border-black/28 dark:border-white/28'
                        : 'border-black/15 dark:border-white/15'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Role Rows: Left Label + Right Horizontal Duration Bar */}
          {chart.rows.map((row, idx) => {
            const isCompleted = row.status === 'completed';
            const isUpcoming = row.status === 'upcoming';
            const barClass = isCompleted
              ? TIER_BAR_COMPLETED[row.tier]
              : TIER_BAR_ACTIVE[row.tier];

            const rowTooltip =
              row.status === 'upcoming'
                ? `${row.title} (${getStatusLabel(row.status)}) · ${row.periodLabel}`
                : `${row.title} (${getStatusLabel(row.status)}) · ${row.periodLabel} · ${row.durationLabel}`;

            return (
              <div
                key={row.id}
                title={rowTooltip}
                className={`${GANTT_GRID_COLS} relative z-10 items-center py-0.5`}
              >
                {/* Left: Role Title & Compact Duration */}
                <div className="min-w-0 pr-1">
                  <p
                    className={`text-[11px] sm:text-xs font-semibold leading-tight truncate ${
                      TIER_LABEL_COLOR[row.tier]
                    } ${isCompleted ? 'opacity-75' : ''}`}
                  >
                    {row.title}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-none text-[#71717A] dark:text-[#8E8E93] tabular-nums truncate">
                    {isUpcoming
                      ? upcomingLabel
                      : row.compactDurationLabel}
                  </p>
                </div>

                {/* Right: Clean Gantt Horizontal Bar Track */}
                <div className="relative h-3.5 sm:h-4 w-full rounded-[4px] bg-black/[0.04] dark:bg-white/[0.045]">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: 0.34,
                      delay: 0.05 + idx * 0.045,
                      ease: EASE_OUT_EXPO,
                    }}
                    style={{
                      left: `${row.leftPercent}%`,
                      width: `${row.widthPercent}%`,
                      transformOrigin: 'left center',
                    }}
                    className={`absolute inset-y-0 rounded-[4px] ${barClass}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
