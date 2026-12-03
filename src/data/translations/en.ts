import { CONTACT_INFO } from '../../config';
import { TranslationContent } from '../../types';
const currentYear: number = new Date().getFullYear();
export const en: TranslationContent = {
  nav: {
    about: 'About Us',
    news: 'News',
    team: 'Our Team',
    contact: 'Contact',
  },
  header: {
    homeAria: 'Go to EESTEC LC Banja Luka homepage',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
  footer: {
    contactLabel: 'Contact',
    socialLabel: 'Social Media',
    copyright:
      '© 2026 Udruženje Studenata Elektrotehnike Evrope - Lokalni komitet Banja Luka. All rights reserved.',
    affiliation: 'Part of EESTEC International',
    address: CONTACT_INFO.addressEn,
  },
  home: {
    kicker: "Electrical Engineering STudents' European AssoCiation",
    heroTitle: {
      line1: 'We are',
      line2: 'EESTEC',
      line3: 'LC Banja Luka',
    },
    heroSubtitle:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    heroImageAlt:
      'Banja Luka cityscape featuring Kastel Fortress and the Vrbas River',
    stats: {
      yearsValue: currentYear-2004,
      yearsSuffix: ' ',
      yearsLabel: 'years of existence',
      membersValue: 100,
      membersSuffix: '+',
      membersLabel: 'association members',
      eventsValue: 50,
      eventsSuffix: '+',
      eventsLabel: 'organized events',
    },
    joinTitle: 'Join us',
    joinDescription:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    joinCta: 'Contact us',
  },
  about: {
    title: 'About Us',
    imageAlt:
      'Electrical engineering students collaborating during a technical workshop',
    introParagraph1:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    introParagraph2:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    activitiesTitle: 'Activities',
    activitiesSubtitle:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.',
    activities: [
      {
        id: 'workshops',
        title: 'Workshops',
        description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      },
      {
        id: 'soft-skills',
        title: 'Soft Skills Academy',
        description:
          'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
      },
      {
        id: 'international-events',
        title: 'International Events',
        description:
          'Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra.',
      },
      {
        id: 'travel',
        title: 'Travel',
        description:
          'Praesent dapibus, neque id cursus faucibus, tortor neque egestas augue, eu vulputate magna eros eu erat.',
      },
    ],
    missionTitle: 'Our Mission',
    missionParagraph1:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.',
    missionParagraph2:
      'Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla.',
  },
  news: {
    title: 'News',
  },
  team: {
    boardTitle: 'Meet the Board',
    boardSubtitle:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.',
    supervisoryTitle: 'Supervisory Board',
    supervisoryDescription: 'They assist and advise the current executive board',
    photoPlaceholderLabel: 'Member photo',
  },
  contact: {
    title: 'Want to join us? Or want to collaborate? Contact us!',
    subtitle:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    detailsTitle: 'Direct Contact',
    emailLabel: 'Email',
    copyEmailAria: 'Copy email address',
    copiedLabel: 'Copied',
    addressLabel: 'Address',
    socialCardTitle: 'Social Media',
    socialCardDescription:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Follow our updates on official channels.',
  },
};
