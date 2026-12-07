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
  leftPercent: number;
  widthPercent: number;
}

export interface TimelineAxisTick {
  label: string;
  positionPercent: number;
}

export interface ComputedTimelineChart {
  rows: ComputedTimelineRow[];
  minIndex: number;
  maxIndex: number;
  startLabel: string;
  endLabel: string;
  totalDurationLabel: string;
  yearTicks: TimelineAxisTick[];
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
        status = effectiveEndIndex < nowIndex ? 'completed' : startIndex > nowIndex ? 'upcoming' : 'active';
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
    const rawWidthPercent =
      item.status === 'upcoming'
        ? 2
        : ((Math.max(0.5, item.endIndex - item.startIndex)) / span) * 100;
    const clampedWidth = Math.min(100 - leftPercent, Math.max(3, rawWidthPercent));

    return {
      ...item,
      leftPercent,
      widthPercent: clampedWidth,
    };
  });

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
    endLabel: hasOngoing && maxIndex === nowIndex
      ? todayLabel
      : formatYearMonth(fromMonthIndex(maxIndex), language),
    totalDurationLabel: formatDurationMonths(totalMonths, language),
    yearTicks,
  };
}
