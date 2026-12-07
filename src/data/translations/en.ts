import { CONTACT_INFO } from '../../config';
import { TranslationContent } from '../../types';
const currentYear: number = new Date().getFullYear();
export const en: TranslationContent = {
  nav: {
    home: 'Home',
    news: 'News',
    team: 'Our Team',
    contact: 'Contact',
  },
  header: {
    homeAria: 'Go to EESTEC LC Banja Luka homepage',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    themeLightShort: 'Light',
    themeDarkShort: 'Dark',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    menuLabel: 'Menu',
    menuCloseLabel: 'Close',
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
      'son',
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
    joinTitle: 'Studying in Banjaluka? Join us!',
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
    joinKicker: 'Membership Application',
    joinTitle: 'Join Us',
    joinDescription:
      "Interested in joining us? Fill out a short survey and we'll get in touch soon!",
    joinExpandCta: 'Open Survey',
    joinCollapseCta: 'Hide Survey',
    joinEmbedNote: 'Application survey · Submit directly without leaving the page',
    joinOpenExternal: 'Open separately',
    joinLoadingLabel: 'Loading survey...',
    joinIframeTitle: 'EESTEC LC Banja Luka membership application survey',
  },
  news: {
    title: 'News',
  },
  team: {
    boardTitle: 'Meet the Board',
    boardSubtitle:
      'The executive leadership, team coordinators, and supervisory board guiding EESTEC LC Banja Luka.',
    executiveTitle: '01. Executive Leadership',
    executiveSubtitle:
      'Chairperson, Treasurer, and Contact Person responsible for representation and committee strategy.',
    coordinatorsTitle: 'Team Coordinators',
    coordinatorsSubtitle:
      'Coordinators leading our operational teams — Design, HR, IT, PR, and FR.',
    supervisoryTitle: 'Supervisors',
    supervisoryDescription: 'They assist and advise the current executive board.',
    supervisorRole: 'Supervisor',
    vacantPositionLabel: 'Currently vacant',
    vacantPositionNote: 'Position currently open',
    copyEmailAria: 'Copy email address',
    copiedLabel: 'Copied',
    photoPlaceholderLabel: 'Member photo',
    backToBoardLabel: 'Back',
    closeProfileAria: 'Close profile',
    openProfileAria: 'View member profile',
    emptyBioFallback: 'Member bio is currently unavailable.',
    timelineTitle: 'Membership History',
    timelineTotalLabel: 'Total',
    timelineActiveLabel: 'Active',
    timelineCompletedLabel: 'Completed',
    timelineUpcomingLabel: 'Upcoming',
    timelinePresentLabel: 'present',
    timelineTodayLabel: 'Today',
    timelineUnknownLabel: 'Unknown',
  },
  contact: {
    title: 'Want to know more about us? Find us at the following destinations!',
    subtitle:
      'Find your way to us in Banja Luka, stop by our social channels along the route, or reach out directly via email.',
    detailsTitle: 'Direct Contact',
    emailLabel: 'Official Email',
    copyEmailAria: 'Copy email address',
    copyButtonLabel: 'Copy',
    copiedLabel: 'Copied',
    sendEmailLabel: 'Send Email',
    emailCardTitle: 'Write to Us Directly',
    emailCardDescription:
      'For collaborations, partnerships, or membership questions — email is the fastest way to connect with our board.',
    emailSubjectPlaceholder: 'Subject (optional)',
    emailMessagePlaceholder: 'Write your message here...',
    addressLabel: 'Address',
    socialCardTitle: 'Social Media',
    socialCardDescription:
      'Follow our updates on official channels.',
    mapTitle: 'How to Reach Us',
    mapSubtitle: 'From you to us through our social media',
    mapStartLabel: 'Starting Point',
    mapStartName: 'Your Home',
    mapDestinationLabel: 'Destination',
    mapDestinationName: 'EESTEC LC Banja Luka',
    mapOpenMapsLabel: 'Open in Maps',
  },
};
