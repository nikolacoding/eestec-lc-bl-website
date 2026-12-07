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
    home: 'Početna',
    news: 'Novosti',
    team: 'Naš tim',
    contact: 'Kontakt',
  },
  header: {
    homeAria: 'Povratak na početnu stranicu EESTEC LC Banja Luka',
    themeToLight: 'Prebaci na svijetlu temu',
    themeToDark: 'Prebaci na tamnu temu',
    themeLightShort: 'Svijetla',
    themeDarkShort: 'Tamna',
    menuOpen: 'Otvori meni',
    menuClose: 'Zatvori meni',
    menuLabel: 'Meni',
    menuCloseLabel: 'Zatvori',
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
      'Neprofitno udruženje koje kroz različite manifestacije povezuje studente elektrotehnike i računarstva širom Evrope.',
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
      'EESTEC je neprofitno udruženje studenata koje povezuje studente elektrotehnike i računarstva širom Evrope kroz organizovanje međunarodnih događaja, radionica i razmjena. Udruženje je osnovano 1986. godine u Holandiji i danas okuplja 36 lokalnih komiteta u 24 evropske države.',
    introParagraph2:
      'LK Banjaluka je postao punopravan član na EESTEC kongresu u Beogradu 2004 godine. Od tada smo organizovali preko 50 događaja i 200 naših studenata je imalo priliku da putuje širom Evrope na različite EESTEC manifestacije.',
    activitiesTitle: 'Aktivnosti',
    activitiesSubtitle:
      'Naš komitet već godinama uspješno organizuje aktivnosti u kojima su učestvovale stotine studenata.',
    activities: [
      {
        id: 'workshops',
        title: 'Radionice',
        description:
          'Stručne radionice za studente elektrotehnike i računarstva.',
      },
      {
        id: 'soft-skills',
        title: 'Soft Skills Academy',
        description:
          'Obrazovni program koji pruža studentima vještine ključne za zapošljavanje i uspjeh u karijeri.',
      },
      {
        id: 'international-events',
        title: 'Međunarodni događaji',
        description:
          'Manifestacije koje povezuju članove različitih komiteta.',
      },
      {
        id: 'travel',
        title: 'Putovanja',
        description:
          'Radionice, konferencije i razmjene pružaju studentima priliku da putuju na različite destinacije i steknu nova iskustva.',
      },
    ],
    missionTitle: 'Naš cilj',
    missionParagraph1:
      'Upoznavanje studenata sa razvojem industrije i podsticanje njihovog ličnog napretka kroz sticanje novih iskustava.',
    missionParagraph2:
      'Ovaj cilj ostvarujemo kroz organizovanje radionica, seminara i različitih aktivnosti.',
    joinKicker: 'Prijava za članstvo',
    joinTitle: 'Pridruži nam se',
    joinDescription:
      'Zainteresovan si da nam se pridružiš? Popuni kratku anketu i kontaktiraćemo te ubrzo!',
    joinExpandCta: 'Popuni anketu',
    joinCollapseCta: 'Sakrij anketu',
    joinEmbedNote: 'Prijavna anketa · Odgovor se šalje direktno bez preusmjeravanja',
    joinOpenExternal: 'Otvori zasebno',
    joinLoadingLabel: 'Učitavanje ankete...',
    joinIframeTitle: 'Prijavna anketa za članstvo u EESTEC LC Banja Luka',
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
    timelineTitle: 'Istorija članstva',
    timelineTotalLabel: 'Ukupno',
    timelineActiveLabel: 'Aktivno',
    timelineCompletedLabel: 'Završeno',
    timelineUpcomingLabel: 'Uskoro',
    timelinePresentLabel: 'danas',
    timelineTodayLabel: 'Danas',
    timelineUnknownLabel: 'Nepoznato',
  },
  contact: {
    title: 'Želite da znate više o nama? Pronađite nas na sljedećim destinacijama!',
    subtitle:
      'Pronađite put do nas u Banjaluci, svratite na naše društvene mreže usput ili nam pošaljite direktan email.',
    detailsTitle: 'Direktni podaci',
    emailLabel: 'Zvanični email',
    copyEmailAria: 'Kopiraj email adresu',
    copyButtonLabel: 'Kopiraj',
    copiedLabel: 'Kopirano',
    sendEmailLabel: 'Pošalji email',
    emailCardTitle: 'Pišite nam direktno',
    emailCardDescription:
      'Za saradnju, partnerstva ili pitanja o članstvu — email je najbrži način da stupite u kontakt sa našim odborom.',
    emailSubjectPlaceholder: 'Predmet poruke (opciono)',
    emailMessagePlaceholder: 'Unesite poruku koju želite da pošaljete...',
    addressLabel: 'Adresa',
    socialCardTitle: 'Društvene mreže',
    socialCardDescription:
      'Pratite naš rad putem zvaničnih kanala.',
    mapTitle: 'Kako do nas',
    mapSubtitle: 'Od tebe do nas preko društvenih mreža',
    mapStartLabel: 'Početna lokacija',
    mapStartName: 'Tvoja kuća',
    mapDestinationLabel: 'Odredište',
    mapDestinationName: 'EESTEC LC Banja Luka',
    mapOpenMapsLabel: 'Otvori na mapi',
  },
};


/*
⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄
⠄⠄⠄⠂⠄⠐⠄⠄⠄⠐⠄⠄⠂⠄⠐⠄⠄⠄⠄⠄⢀⣠⣶⣶⣿⣿⣿⣷⣶⣶⣤⣀⡀⠄⠄⠄⠄⠄⠄⠂⠄⠐⠄⠄⠂⠄⠐⠄⠄⠂⠄⠐⠄⠠⠄
⠄⠄⡀⠠⠐⠄⠄⠁⠄⡀⠐⠄⠐⠈⠄⠄⠄⠄⣀⣴⣿⣿⣿⣿⣿⢿⣿⢿⣿⣿⣿⣿⣿⣿⣷⣦⡀⠄⠄⠄⠄⠁⢀⠈⠄⠈⠄⡀⠁⠄⡈⠄⠠⠄⠄
⠄⠄⠄⡀⠄⡀⠈⠄⡀⠄⡀⠐⠄⠄⠄⠄⢀⣴⣿⣿⡿⣿⢽⣾⣽⢿⣺⡯⣷⣻⣽⣻⣟⣿⣿⣿⣿⣦⡀⠄⠄⠄⠄⡀⠐⠈⠄⠄⠄⠂⠄⠄⠄⠐⠄
⠄⠄⠁⠄⠄⢀⠄⠁⠄⠄⢀⠄⠄⠄⠄⢀⣾⣿⣿⢿⡽⡯⣿⢾⣟⣿⣳⢿⡽⣾⣺⣳⣻⣺⣽⣻⡿⣿⣿⣦⠄⠄⠄⠄⠄⠄⠄⠂⠁⠄⠐⠄⡀⠄⠄
⠄⠄⠂⠄⠁⠄⠄⠐⠈⠄⠄⠄⠄⠄⠄⣿⣿⣿⣯⢿⣽⣻⣽⣿⣿⣯⣿⣿⣿⣷⣻⢮⣗⡯⣞⡾⡹⡵⣻⣿⣇⠄⠄⠄⠂⠄⠄⠠⠐⠄⠂⠄⢀⠄⠄
⠄⠄⠂⠈⠄⠈⠄⠄⠂⠄⠁⠄⠄⠄⣸⣿⣿⣿⣿⡿⡾⣳⢿⢿⢿⠿⠿⠟⠟⠟⠿⣯⡾⣝⣗⣯⢪⢎⢗⣯⣿⣇⠄⠄⠄⠄⢀⠄⢀⠠⠄⠈⠄⠄⡀
⠄⠄⠂⠄⡈⠄⠠⠄⠠⠐⠈⠄⠄⠄⠋⠉⠁⠑⠁⢉⣁⡁⠁⠁⠄⠄⠄⠄⠄⠄⠄⢉⢻⢽⣞⢾⣕⢕⢝⢎⣿⣿⡀⠄⠄⠄⠄⢀⠄⠄⡀⠐⠈⠄⠄
⠄⠄⠂⠁⠄⠄⠄⠄⠄⠄⢀⠄⠄⠄⡧⠠⡀⠐⠂⣸⣿⢿⢔⢔⢤⢈⠡⡱⣩⢤⢴⣞⣾⣽⢾⣽⣺⡕⡕⡕⡽⣿⣿⠟⢶⠄⠄⠄⠄⠄⠄⠠⠄⠂⠄
⠄⠄⠂⠄⠐⠄⠠⠄⠄⠂⠄⠄⠄⠄⣿⡳⡄⡢⡂⣿⣿⢯⣫⢗⣽⣳⡣⣗⢯⣟⣿⣿⢿⡽⣳⢗⡷⣻⡎⢎⢎⣿⡇⠻⣦⠃⠄⠄⠄⡀⠂⠠⠄⠂⠄
⠄⠄⠂⠈⠄⠐⠄⠠⠄⠄⠂⠄⠄⠄⡿⡝⡜⣜⣬⣿⣿⣿⣷⣯⢺⠻⡻⣜⢔⠡⢓⢝⢕⢏⢗⢏⢯⡳⡝⡸⡸⣸⣧⡀⣹⣠⠄⠄⠄⡀⠐⢀⠐⠈⠄
⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⣇⢪⢎⡧⡛⠛⠋⠋⠉⠙⣨⣮⣦⢅⡃⠇⡕⡌⡪⡨⢸⢨⢣⠫⡨⢪⢸⠰⣿⣇⣾⡞⠄⠄⠄⠄⠄⠄⠄⠄⠄
⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⢑⡕⡵⡻⣕⠄⠄⠄⠔⡜⡗⡟⣟⢿⢮⢆⡑⢕⣕⢎⢮⡪⡎⡪⡐⢅⢇⢣⠹⡛⣿⡅⠄⠄⠄⠄⠄⠄⠄⠄⠄
⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⢸⢎⠪⡊⣄⣰⣰⣵⣕⣮⣢⣳⡸⡨⠪⡨⠂⠄⠑⢏⠗⢍⠪⡢⢣⢃⠪⡂⣹⣽⣿⣷⡄⠄⠄⠄⠄⠄⠄⠄⠄
⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⡸⠐⠝⠋⠃⠡⡕⠬⠎⠬⠩⠱⢙⣘⣑⣁⡈⠄⠄⡕⢌⢊⢪⠸⡘⡜⢌⠢⣸⣾⢿⣿⣿⡀⠄⠄⠄⠄⠄⠄⠄
⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⠄⡎⣐⠲⢒⢚⢛⢛⢛⢛⠛⠝⡋⡫⢉⠪⡱⠡⠄⠠⢣⢑⠱⡨⡊⡎⢜⢐⠅⢼⡾⣟⣿⣿⣷⠑⠐⢆⡤⣄⠄⠄
⠄⢂⠐⠐⡀⠡⠄⠅⠈⠄⠁⠄⠄⣠⡃⡢⠨⢀⢂⢐⢐⢄⠑⠌⢌⢂⠢⠡⡑⡘⢌⠠⡘⡌⢎⠜⡌⢎⠜⡌⠢⠨⡸⣿⡽⣿⣿⣿⣣⠄⢪⢪⣺⡄⠄
⠄⠂⠄⡁⠄⠂⡁⠈⡀⠂⣁⢴⠋⠁⡢⡑⡨⢐⢐⢌⠢⣂⢣⠩⡂⡢⡑⡑⡌⢜⠰⡨⢪⢘⠔⡱⢘⠔⡑⠨⢈⠐⢼⡷⣿⣻⢷⢯⢂⠣⡘⠔⡢⢿⡀
⠄⠅⠂⡀⠂⢁⠄⠄⢀⢎⢎⠂⠄⠄⡢⡃⡢⢊⢔⢢⠣⡪⡢⢣⠪⡢⡑⡕⡜⡜⡌⢎⢢⠱⠨⡂⡑⠨⠄⠁⡂⡨⣺⡽⡯⡫⠣⠡⠢⢑⢈⠂⠌⡆⣧
⠄⠂⠁⠄⠈⠄⠄⠄⢘⢜⢕⠄⠄⣰⡸⠐⠌⠆⢇⠎⡎⢎⢎⢎⢎⢎⢎⠎⡎⡪⠘⠌⠂⠁⠁⠄⢀⠄⢄⢢⢚⢮⢏⠞⡨⢂⠕⠉⠌⡠⠂⠌⢌⠢⣺
⠄⣀⣤⣴⣶⣶⣶⢖⡧⡑⠬⡀⢀⡯⡃⡌⠈⠈⠄⠄⠈⠄⠄⠄⠄⠄⠂⠁⠄⠄⠄⠄⠄⠄⢄⢂⢢⢱⢱⢱⠱⢡⢑⠌⢂⠡⠠⠡⠡⡂⠅⢕⢁⢊⢎
⣿⣿⢿⡿⠟⠉⠄⠁⢰⢌⠪⣀⡸⠨⢂⠌⡊⢄⢂⠠⠄⠄⠄⠄⠄⠄⠄⠄⠄⢀⠠⢐⢨⣘⢔⢵⠱⡃⡃⡕⡸⠐⡁⠌⡐⡨⠨⢊⠌⡢⢑⢅⠪⡰⡱
⣏⣮⣤⣤⣤⡤⠄⠮⢏⠧⣣⢣⢎⠨⠄⠄⠨⢊⢪⢪⡫⡪⡊⡐⡐⡐⡌⡬⡪⡪⣎⢗⡕⡎⡣⠃⢅⠊⠆⠡⠠⡁⠢⡑⡐⢌⢌⠢⡑⡌⢆⢎⠎⠪⠈
⡿⡝⠯⢏⠓⠄⠄⢀⢐⠈⡎⡎⡎⠄⠈⠄⠡⢂⠂⡕⡕⡕⠕⢌⢌⢢⢱⢸⡸⣪⢮⡣⡓⠌⠠⢑⠡⢈⠌⢌⢂⠪⠨⡂⣊⠢⡢⢣⢱⠸⠑⠁⠄⡀⢂
⠁⣈⣀⣀⣀⡀⠄⢐⠔⠐⢨⢢⢣⠊⢀⠨⠨⢐⠐⡸⡸⡪⡱⡑⡌⡆⡇⡇⣏⢮⢪⢪⠊⠄⢑⢐⠨⡐⢌⠢⡪⡘⢌⠢⡢⢣⠪⠊⠄⠄⢀⠂⠁⠄⢂
⣿⣿⣿⣿⠋⠄⠄⠄⠌⠨⠄⡣⡑⢅⠄⠄⠨⢐⠨⢰⢱⢣⢣⢪⢸⢨⡚⣞⢜⢎⢎⢎⠪⠐⠄⡆⡣⡪⡊⡪⡂⡪⡘⡌⡎⠊⠄⡐⠈⡀⢂⠈⠄⡁⡂
⡟⠟⠝⠃⠄⠄⠄⠄⢌⠪⠄⡣⠊⠄⣷⣄⠄⠄⠌⢸⢸⠱⡱⡡⡣⡣⡳⡕⡇⡇⡇⠥⠑⠄⢡⢑⠕⢔⢑⠔⡌⡆⠇⠁⡀⠄⠁⠄⢂⠐⠠⠈⠄⢂⠐
⣠⣤⣴⣤⡤⠄⠄⠄⢐⠅⠅⡊⠌⠄⣿⣿⣷⣤⣤⣂⣅⣑⠰⠨⠢⢑⣕⣜⣘⣨⣦⣥⣬⠄⢐⢅⢊⢢⢡⠣⠃⠄⡐⠠⠄⡂⠡⢈⠠⠈⠄⠡⠈⠄⠨
⣿⣿⣿⡟⠄⠄⠄⠄⠄⢌⠢⢨⠨⠄⢹⢛⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⢿⠟⠄⢰⢰⢱⠑⠁⢀⠐⡀⠂⠄⠡⠐⠐⡀⠂⡁⠌⠠⠁⠌⢐
⡟⠝⠈⠄⠄⠄⠄⠄⠂⠠⡑⡱⢐⠄⢸⡲⡠⠄⠉⠙⠻⠿⣿⠿⠿⢛⠫⡩⡳⣸⠾⠁⢀⢢⠣⠃⠄⠠⠐⡀⠂⠄⠡⠈⠄⡁⠂⠄⠡⠐⢈⠠⠁⠌⠠
⠄⠄⣀⣤⣤⣀⡀⠄⠂⠄⠐⢌⠆⢕⠈⣗⢥⢣⢡⢑⢌⡢⡢⢅⢇⢇⢯⢾⡽⠃⢀⠔⡅⠁⠄⠄⠨⢀⠡⠐⠈⠄⠡⢈⠐⡀⠅⠌⠠⠁⡂⠄⠡⢈⠐
⣾⣿⢿⡿⡿⠇⠄⠄⠄⡀⢀⠢⠭⢆⠦⡿⡷⡷⡵⡷⡷⣵⢽⡮⣷⢽⡽⡓⠤⠤⠕⡁⠠⠄⠅⠄⠅⠄⠂⠌⠠⠡⠈⠄⢂⠐⠠⠨⠠⠁⠄⢂⠡⠐⡈

*/
