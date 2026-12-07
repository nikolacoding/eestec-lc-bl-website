import { Language, TimelineRoleEntry } from '../types';

const MONTHS_SR = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Maj',
  'Jun',
  'Jul',
  'Avg',
  'Sep',
  'Okt',
  'Nov',
  'Dec',
] as const;

const MONTHS_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export interface ParsedYearMonth {
  year: number;
  month: number; // 1-12
}

export function parseYearMonth(value: string): ParsedYearMonth | null {
  const match = value.trim().match(/^(\d{4})-(\d{1,2})$/);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (!Number.isInteger(year) || month < 1 || month > 12) return null;
  return { year, month };
}

export function toMonthIndex(ym: ParsedYearMonth): number {
  return ym.year * 12 + (ym.month - 1);
}

export function fromMonthIndex(index: number): ParsedYearMonth {
  const year = Math.floor(index / 12);
  const month = (index % 12) + 1;
  return { year, month };
}

export function getCurrentYearMonth(referenceDate: Date = new Date()): ParsedYearMonth {
  return {
    year: referenceDate.getFullYear(),
    month: referenceDate.getMonth() + 1,
  };
}

export function formatYearMonth(ym: ParsedYearMonth, language: Language): string {
  const names = language === 'sr' ? MONTHS_SR : MONTHS_EN;
  return `${names[ym.month - 1]} ${ym.year}`;
}

export function formatShortYearMonth(
  ym: ParsedYearMonth,
  language: Language,
): string {
  const names = language === 'sr' ? MONTHS_SR : MONTHS_EN;
  const shortYear = String(ym.year).slice(-2);
  return `${names[ym.month - 1]} '${shortYear}`;
}

function pluralizeSrYears(years: number): string {
  const mod100 = years % 100;
  const mod10 = years % 10;
  if (mod100 >= 11 && mod100 <= 14) return `${years} godina`;
  if (mod10 === 1) return `${years} godina`;
  if (mod10 >= 2 && mod10 <= 4) return `${years} godine`;
  return `${years} godina`;
}

function pluralizeSrMonths(months: number): string {
  const mod100 = months % 100;
  const mod10 = months % 10;
  if (mod100 >= 11 && mod100 <= 14) return `${months} mjeseci`;
  if (mod10 === 1) return `${months} mjesec`;
  if (mod10 >= 2 && mod10 <= 4) return `${months} mjeseca`;
  return `${months} mjeseci`;
}

export function formatDurationMonths(
  totalMonths: number,
  language: Language,
): string {
  if (totalMonths <= 0) {
    return language === 'sr' ? 'manje od mjesec dana' : 'less than a month';
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (language === 'sr') {
    if (years > 0 && months > 0) {
      return `${pluralizeSrYears(years)} i ${pluralizeSrMonths(months)}`;
    }
    if (years > 0) {
      return pluralizeSrYears(years);
    }
    return pluralizeSrMonths(months);
  }

  const yearPart = years === 1 ? '1 year' : `${years} years`;
  const monthPart = months === 1 ? '1 month' : `${months} months`;

  if (years > 0 && months > 0) {
    return `${yearPart}, ${monthPart}`;
  }
  if (years > 0) {
    return yearPart;
  }
  return monthPart;
}

export function formatCompactDurationMonths(
  totalMonths: number,
  language: Language,
): string {
  if (totalMonths <= 0) {
    return language === 'sr' ? '< 1 mj.' : '< 1 mo';
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (language === 'sr') {
    if (years > 0 && months > 0) return `${years} god. ${months} mj.`;
    if (years > 0) return `${years} god.`;
    return `${months} mj.`;
  }

  const yearPart = years === 1 ? '1 yr' : `${years} yrs`;
  const monthPart = months === 1 ? '1 mo' : `${months} mos`;

  if (years > 0 && months > 0) return `${yearPart} ${monthPart}`;
  if (years > 0) return yearPart;
  return monthPart;
}

export type RoleTimelineStatus = 'active' | 'completed' | 'upcoming';

export interface ComputedTimelineRow {
  id: string;
  title: string;
  tier: TimelineRoleEntry['tier'];
  status: RoleTimelineStatus;
  startIndex: number;
  endIndex: number;
  durationMonths: number;
  periodLabel: string;
  durationLabel: string;
  compactDurationLabel: string;
  leftPercent: number;
  widthPercent: number;
}

export interface TimelineAxisTick {
  label: string;
  positionPercent: number;
}

export interface TimelineMilestone {
  monthIndex: number;
  label: string;
  fullLabel: string;
  positionPercent: number;
  isToday: boolean;
  align: 'left' | 'center' | 'right';
  lane: 0 | 1;
  showLabel: boolean;
}

export interface ComputedTimelineChart {
  rows: ComputedTimelineRow[];
  minIndex: number;
  maxIndex: number;
  startLabel: string;
  endLabel: string;
  totalDurationLabel: string;
  yearTicks: TimelineAxisTick[];
  milestones: TimelineMilestone[];
  hasStaggeredMilestones: boolean;
}

export function computeTimelineChart(
  entries: TimelineRoleEntry[],
  language: Language,
  presentLabel: string,
  todayLabel: string,
  referenceDate: Date = new Date(),
): ComputedTimelineChart | null {
  const nowYm = getCurrentYearMonth(referenceDate);
  const nowIndex = toMonthIndex(nowYm);

  const normalized = entries
    .map((entry, idx) => {
      const startYm = parseYearMonth(entry.start);
      if (!startYm) return null;

      const parsedEnd = entry.end ? parseYearMonth(entry.end) : null;
      const startIndex = toMonthIndex(startYm);

      let status: RoleTimelineStatus;
      let effectiveEndIndex: number;

      if (parsedEnd) {
        effectiveEndIndex = Math.max(startIndex, toMonthIndex(parsedEnd));
        status =
          effectiveEndIndex < nowIndex
            ? 'completed'
            : startIndex > nowIndex
              ? 'upcoming'
              : 'active';
      } else if (startIndex > nowIndex) {
        effectiveEndIndex = startIndex;
        status = 'upcoming';
      } else {
        effectiveEndIndex = nowIndex;
        status = 'active';
      }

      const rawDiff = effectiveEndIndex - startIndex;
      const durationMonths =
        status === 'upcoming'
          ? 0
          : status === 'completed'
            ? Math.max(1, rawDiff)
            : Math.max(0, rawDiff);

      const title =
        typeof entry.title === 'string'
          ? entry.title
          : entry.title[language];

      const endText = parsedEnd
        ? formatYearMonth(parsedEnd, language)
        : presentLabel;

      return {
        id: `${entry.start}-${idx}`,
        title,
        tier: entry.tier,
        status,
        startIndex,
        endIndex: effectiveEndIndex,
        durationMonths,
        periodLabel: `${formatYearMonth(startYm, language)} – ${endText}`,
        durationLabel: formatDurationMonths(durationMonths, language),
        compactDurationLabel: formatCompactDurationMonths(
          durationMonths,
          language,
        ),
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .sort((a, b) => a.startIndex - b.startIndex);

  if (normalized.length === 0) {
    return null;
  }

  const minIndex = Math.min(...normalized.map((item) => item.startIndex));
  const hasOngoing = normalized.some((item) => item.status === 'active');
  const maxEntryEnd = Math.max(...normalized.map((item) => item.endIndex));
  const maxIndex = hasOngoing ? Math.max(nowIndex, maxEntryEnd) : maxEntryEnd;
  const span = Math.max(1, maxIndex - minIndex);

  const totalMonths = Math.max(0, maxIndex - minIndex);

  const rows: ComputedTimelineRow[] = normalized.map((item) => {
    const leftPercent = ((item.startIndex - minIndex) / span) * 100;
    const exactWidthPercent =
      item.status === 'upcoming'
        ? 2.5
        : ((item.endIndex - item.startIndex) / span) * 100;
    const clampedWidth = Math.min(
      100 - leftPercent,
      Math.max(2.5, exactWidthPercent),
    );

    return {
      ...item,
      leftPercent,
      widthPercent: clampedWidth,
    };
  });

  // Extract unique key milestone dates from all role starts/ends + timeline bounds
  const milestoneIndices = new Set<number>([minIndex, maxIndex]);
  for (const item of normalized) {
    milestoneIndices.add(item.startIndex);
    milestoneIndices.add(item.endIndex);
  }

  const sortedIndices = Array.from(milestoneIndices).sort((a, b) => a - b);
  const MIN_LABEL_GAP_PERCENT = 22;

  const rawMilestones: TimelineMilestone[] = sortedIndices.map(
    (monthIndex, idx) => {
      const positionPercent = ((monthIndex - minIndex) / span) * 100;
      const isFirst = idx === 0;
      const isLast = idx === sortedIndices.length - 1;
      const isToday = hasOngoing && monthIndex === nowIndex && isLast;
      const ym = fromMonthIndex(monthIndex);

      return {
        monthIndex,
        label: isToday ? todayLabel : formatShortYearMonth(ym, language),
        fullLabel: isToday ? todayLabel : formatYearMonth(ym, language),
        positionPercent,
        isToday,
        align: isFirst ? 'left' : isLast ? 'right' : 'center',
        lane: 0,
        showLabel: true,
      };
    },
  );

  // Assign labels across at most 2 vertical lanes so key dates never collide
  if (rawMilestones.length > 2) {
    let lastLane0Pos = 0;
    let lastLane1Pos = -100;

    for (let i = 1; i < rawMilestones.length - 1; i += 1) {
      const m = rawMilestones[i];
      const fitsLane0 =
        m.positionPercent - lastLane0Pos >= MIN_LABEL_GAP_PERCENT &&
        100 - m.positionPercent >= MIN_LABEL_GAP_PERCENT;

      if (fitsLane0) {
        m.lane = 0;
        m.showLabel = true;
        lastLane0Pos = m.positionPercent;
      } else if (m.positionPercent - lastLane1Pos >= MIN_LABEL_GAP_PERCENT) {
        m.lane = 1;
        m.showLabel = true;
        lastLane1Pos = m.positionPercent;
      } else {
        m.lane = 1;
        m.showLabel = false;
      }
    }
  }

  const hasStaggeredMilestones = rawMilestones.some(
    (m) => m.showLabel && m.lane === 1,
  );

  const minYear = fromMonthIndex(minIndex).year;
  const maxYear = fromMonthIndex(maxIndex).year;
  const yearTicks: TimelineAxisTick[] = [];

  for (let year = minYear + 1; year <= maxYear; year += 1) {
    const janIndex = toMonthIndex({ year, month: 1 });
    if (janIndex > minIndex && janIndex < maxIndex) {
      const positionPercent = ((janIndex - minIndex) / span) * 100;
      if (positionPercent >= 14 && positionPercent <= 86) {
        yearTicks.push({
          label: String(year),
          positionPercent,
        });
      }
    }
  }

  return {
    rows,
    minIndex,
    maxIndex,
    startLabel: formatYearMonth(fromMonthIndex(minIndex), language),
    endLabel:
      hasOngoing && maxIndex === nowIndex
        ? todayLabel
        : formatYearMonth(fromMonthIndex(maxIndex), language),
    totalDurationLabel: formatDurationMonths(totalMonths, language),
    yearTicks,
    milestones: rawMilestones,
    hasStaggeredMilestones,
  };
}
