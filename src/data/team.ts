import { BoardMember, SupervisoryMember } from '../types';

export const BOARD_MEMBERS: BoardMember[] = [
  {
    id: 'chair',
    name: 'Marko Petrović',
    role: 'Chairperson & Public Relations Coordinator',
    email: 'chairperson@eestec-bl.org',
  },
  {
    id: 'vice',
    name: 'Ana Kovačević',
    role: 'Vice Chairperson & Treasurer',
    email: 'treasurer@eestec-bl.org',
  },
  {
    id: 'cp',
    name: 'Nikola Jovanović',
    role: 'Contact Person',
    email: 'cp@eestec-bl.org',
  },
  {
    id: 'design',
    name: 'Milica Savić',
    role: 'Design Coordinator',
    email: 'design@eestec-bl.org',
  },
  {
    id: 'hr',
    name: 'Stefan Đukić',
    role: 'Human Resources Coordinator',
    email: 'hr@eestec-bl.org',
  },
  {
    id: 'it',
    name: 'Luka Babić',
    role: 'Information Technology Coordinator',
    email: 'it@eestec-bl.org',
  },
  {
    id: 'fr',
    name: 'Jelena Popović',
    role: 'Fundraising Coordinator',
    email: 'fr@eestec-bl.org',
  },
];

export const SUPERVISORY_MEMBERS: SupervisoryMember[] = [
  {
    id: 'sup-1',
    name: 'Aleksandar Ilić',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    id: 'sup-2',
    name: 'Katarina Marković',
    description:
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  },
  {
    id: 'sup-3',
    name: 'Nemanja Radić',
    description:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  },
  {
    id: 'sup-4',
    name: 'Teodora Simić',
    description:
      'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  },
  {
    id: 'sup-5',
    name: 'Vuk Stojanović',
    description:
      'Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra.',
  },
  {
    id: 'sup-6',
    name: 'Sara Todorović',
    description:
      'Praesent dapibus, neque id cursus faucibus, tortor neque egestas augue, eu vulputate magna eros eu erat.',
  },
];
