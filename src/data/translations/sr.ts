import { CONTACT_INFO } from '../../config';
import { TranslationContent } from '../../types';
const currentYear: number = new Date().getFullYear();
const vr=currentYear-2004;
let sufiks: string;
if([2, 3, 4].includes(vr % 10))
{
  sufiks="godine postojanja";
}
else
{
  sufiks="godina postojanja";
}
export const sr: TranslationContent = {
  nav: {
    about: 'O nama',
    news: 'Novosti',
    team: 'Naš tim',
    contact: 'Kontakt',
  },
  header: {
    homeAria: 'Povratak na početnu stranicu EESTEC LC Banja Luka',
    themeToLight: 'Prebaci na svijetlu temu',
    themeToDark: 'Prebaci na tamnu temu',
    menuOpen: 'Otvori meni',
    menuClose: 'Zatvori meni',
  },
  footer: {
    contactLabel: 'Kontakt',
    socialLabel: 'Društvene mreže',
    copyright:
      '© 2026 Udruženje Studenata Elektrotehnike Evrope - Lokalni komitet Banja Luka. All rights reserved.',
    affiliation: 'Part of EESTEC International',
    address: CONTACT_INFO.address,
  },
  home: {
    kicker: "Electrical Engineering STudents' European AssoCiation",
    heroTitle: {
      line1: 'Mi smo',
      line2: 'EESTEC',
      line3: 'LC Banja Luka',
    },
    heroSubtitle:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    heroImageAlt: 'Panorama Banjaluke sa tvrđavom Kastel i rijekom Vrbas',
    stats: {
      yearsValue: vr,
      yearsSuffix: ' ',
      yearsLabel: sufiks,
      membersValue: 100,
      membersSuffix: '+',
      membersLabel: 'članova udruženja',
      eventsValue: 50,
      eventsSuffix: '+',
      eventsLabel: 'organizovanih događaja',
    },
    joinTitle: 'Studiraš u Banjaluci? Pridruži nam se!',
    joinDescription:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    joinCta: 'Kontaktirajte nas',
  },
  about: {
    title: 'O nama',
    imageAlt: 'Studenti elektrotehnike na radionici i timskom radu',
    introParagraph1:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    introParagraph2:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    activitiesTitle: 'Aktivnosti',
    activitiesSubtitle:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.',
    activities: [
      {
        id: 'workshops',
        title: 'Radionice',
        description:
          'Stručne tehničke radionice i praktični projekti iz oblasti elektrotehnike i računarstva za studente.',
      },
      {
        id: 'soft-skills',
        title: 'Soft Skills Akademija',
        description:
          'Treninzi komunikacije, timskog rada, liderstva i prezentacionih vještina za buduće inženjere.',
      },
      {
        id: 'international-events',
        title: 'Međunarodni događaji',
        description:
          'Okupljanja, razmjene i konferencije koje povezuju studente iz različitih evropskih lokalnih komiteta.',
      },
      {
        id: 'travel',
        title: 'Putovanja',
        description:
          'Studijska putovanja i posjete partnerskim komitetima širom Evrope radi sticanja novih iskustava.',
      },
    ],
    missionTitle: 'Naš cilj',
    missionParagraph1:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.',
    missionParagraph2:
      'Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla.',
  },
  news: {
    title: 'Novosti',
  },
  team: {
    boardTitle: 'Upoznajte odbor',
    boardSubtitle:
      'Struktura izvršnog odbora, koordinatora radnih timova i nadzornog odbora koji vode rad EESTEC LC Banja Luka.',
    executiveTitle: '01. Izvršno rukovodstvo',
    executiveSubtitle:
      'Predsjednik, blagajnik i kontakt osoba zaduženi za zastupanje i strateško vođenje komiteta.',
    coordinatorsTitle: 'Koordinatori timova',
    coordinatorsSubtitle:
      'Koordinatori koji vode operativne timove — Design, HR, IT, PR i FR.',
    supervisoryTitle: 'Supervizori',
    supervisoryDescription: 'Pomažu i savjetuju trenutni izvršni odbor.',
    supervisorRole: 'Supervizor',
    vacantPositionLabel: 'Trenutno upražnjeno',
    vacantPositionNote: 'Pozicija trenutno nije popunjena',
    copyEmailAria: 'Kopiraj email adresu',
    copiedLabel: 'Kopirano',
    photoPlaceholderLabel: 'Fotografija člana',
    backToBoardLabel: 'Nazad',
    closeProfileAria: 'Zatvori profil',
    openProfileAria: 'Prikaži profil člana',
    emptyBioFallback: 'Opis člana trenutno nije dostupan.',
  },
  contact: {
    title: 'Želite da nam se pridružite? Ili želite saradnju? Kontaktirajte nas!',
    subtitle:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    detailsTitle: 'Direktni podaci',
    emailLabel: 'Email',
    copyEmailAria: 'Kopiraj email adresu',
    copiedLabel: 'Kopirano',
    addressLabel: 'Adresa',
    socialCardTitle: 'Društvene mreže',
    socialCardDescription:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pratite naš rad putem zvaničnih kanala.',
  },
};
