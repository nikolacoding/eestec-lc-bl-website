import {
  BoardMember,
  SerializedMemberTimeline,
  SupervisoryMember,
  TimelineRoleEntry,
} from '../types';

const BOARD_IMAGES_DIR = '/src/assets/images/board';

const RAW_BOARD_BIOS = import.meta.glob('./board/*.txt', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const RAW_BOARD_TIMELINES = import.meta.glob('./board/*.json', {
  import: 'default',
  eager: true,
}) as Record<string, SerializedMemberTimeline>;

const BOARD_BIOS_BY_SLUG: Record<string, string> = Object.fromEntries(
  Object.entries(RAW_BOARD_BIOS).map(([filePath, content]) => {
    const match = filePath.match(/\/([^/]+)\.txt$/);
    const slug = match ? match[1].toLowerCase() : filePath;
    return [slug, typeof content === 'string' ? content.trim() : ''];
  }),
);

const BOARD_TIMELINES_BY_SLUG: Record<string, TimelineRoleEntry[]> =
  Object.fromEntries(
    Object.entries(RAW_BOARD_TIMELINES).map(([filePath, payload]) => {
      const match = filePath.match(/\/([^/]+)\.json$/);
      const slug = match ? match[1].toLowerCase() : filePath;
      const roles = Array.isArray(payload?.roles) ? payload.roles : [];
      return [slug, roles];
    }),
  );

export function normalizeMemberSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/đ/g, 'dj')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

export function getBoardImagePath(name: string): string {
  return `${BOARD_IMAGES_DIR}/${normalizeMemberSlug(name)}.webp`;
}

export function getBoardMemberBio(name: string): string {
  return BOARD_BIOS_BY_SLUG[normalizeMemberSlug(name)] ?? '';
}

export function getBoardMemberTimeline(name: string): TimelineRoleEntry[] {
  return BOARD_TIMELINES_BY_SLUG[normalizeMemberSlug(name)] ?? [];
}

export const EXECUTIVE_BOARD_MEMBERS: BoardMember[] = [
  {
    id: 'chair',
    tier: 'executive',
    name: 'Jovana Šikanjić',
    role: {
      sr: 'Predsjednik',
      en: 'Chairperson',
    },
    secondaryNote: {
      sr: 'PR koordinator',
      en: 'PR Coordinator',
    },
    secondaryTier: 'coordinator',
    email: 'chair@eestecbl.net',
    secondaryEmail: 'pr@eestecbl.net',
    image: getBoardImagePath('Jovana Šikanjić'),
  },
  {
    id: 'treasurer',
    tier: 'executive',
    name: 'Strahinja Vujasin',
    role: {
      sr: 'Blagajnik',
      en: 'Treasurer',
    },
    email: 'vice@eestecbl.net',
    image: getBoardImagePath('Strahinja Vujasin'),
  },
  {
    id: 'cp',
    tier: 'executive',
    name: 'Milan Šobot',
    role: {
      sr: 'Kontakt osoba',
      en: 'Contact Person',
    },
    email: 'cp@eestecbl.net',
    image: getBoardImagePath('Milan Šobot'),
  },
];

export const COORDINATOR_MEMBERS: BoardMember[] = [
  {
    id: 'it',
    tier: 'coordinator',
    name: 'Nikola Marković',
    teamCode: 'IT',
    teamName: {
      sr: 'Informacione tehnologije',
      en: 'Information Technology',
    },
    role: {
      sr: 'IT koordinator',
      en: 'IT Coordinator',
    },
    email: 'it@eestecbl.net',
    image: getBoardImagePath('Nikola Marković'),
  },
  {
    id: 'design',
    tier: 'coordinator',
    name: 'Andrej Popović',
    teamCode: 'Design',
    teamName: {
      sr: 'Dizajn tim',
      en: 'Design Team',
    },
    role: {
      sr: 'Design koordinator',
      en: 'Design Coordinator',
    },
    email: 'design@eestecbl.net',
    image: getBoardImagePath('Andrej Popović'),
  },
  {
    id: 'fr',
    tier: 'coordinator',
    name: 'Anamarija Gvozden',
    teamCode: 'FR',
    teamName: {
      sr: 'Prikupljanje sredstava',
      en: 'Fundraising',
    },
    role: {
      sr: 'FR koordinator',
      en: 'FR Coordinator',
    },
    email: 'fr@eestecbl.net',
    image: getBoardImagePath('Anamarija Gvozden'),
  },
  {
    id: 'hr',
    tier: 'coordinator',
    name: 'Anastasija Mitrić',
    teamCode: 'HR',
    teamName: {
      sr: 'Ljudski resursi',
      en: 'Human Resources',
    },
    role: {
      sr: 'HR koordinator',
      en: 'HR Coordinator',
    },
    email: 'hr@eestecbl.net',
    image: getBoardImagePath('Anastasija Mitrić'),
  },
];

export const BOARD_MEMBERS: BoardMember[] = [
  ...EXECUTIVE_BOARD_MEMBERS,
  ...COORDINATOR_MEMBERS,
];

const SUPERVISOR_NAMES = [
  'Ana Vrljanović',
  'Dejan Tomić',
  'Predrag Gajić',
  'Emilija Medić',
  'Aleksandar Dodik',
  'Luka Pančić',
] as const;

export const SUPERVISORY_MEMBERS: SupervisoryMember[] = SUPERVISOR_NAMES.map(
  (name, index) => ({
    id: `sup-${index + 1}`,
    name,
    image: getBoardImagePath(name),
  }),
);
