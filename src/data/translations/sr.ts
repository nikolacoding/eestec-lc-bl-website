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
    games: 'Igre',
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
  games: {
    pageTitle: 'Igre',
    playGameLabel: 'Pokreni igru',
    backToGamesLabel: 'Nazad na igre',
    puzzleTitle: 'Slagalica',
    puzzleDescription: 'Složi razbijeni EESTEC LC Banja Luka logo u jednu cjelinu.',
    puzzleHintInstruction: 'Klikni dva dijela ili prevuci jedan na drugi da zamijene mjesta.',
    difficultyLabel: 'Težina',
    difficulties: {
      easy: 'Lako (2×2)',
      medium: 'Srednje (3×3)',
      hard: 'Teško (4×4)',
    },
    movesLabel: 'Potezi',
    timeLabel: 'Vrijeme',
    placedLabel: 'Složeno',
    bestLabel: 'Rekord',
    noRecordLabel: '—',
    shuffleLabel: 'Promiješaj',
    previewLabel: 'Pregled',
    hidePreviewLabel: 'Sakrij pregled',
    soundOnAria: 'Isključi zvuk',
    soundOffAria: 'Uključi zvuk',
    solvedTitle: 'Bravo! EESTEC logo je složen!',
    solvedSubtitle: 'Uspješno si spojio sve dijelove u jednu cjelinu.',
    newRecordLabel: 'Novi rekord',
    playAgainLabel: 'Igraj ponovo',
    nextDifficultyLabel: 'Sljedeća težina',
    loadingLogoLabel: 'Priprema slagalice...',
    tileAria: 'Dio slagalice',
    selectedTileHint: 'Izaberi drugi dio za zamjenu',
    candyGame: {
      title: 'Slatkiši',
      description:
        'Iz aviona u letu ubaci slatkiše pravo u otvorena usta djece na tlu.',
      candiesLabel: 'Slatkiši',
      hitsLabel: 'Pogoci',
      speedLabel: 'Brzina',
      bestLabel: 'Rekord',
      startButton: 'Započni let',
      restartLabel: 'Ispočetka',
      playAgainLabel: 'Igraj ponovo',
      controlsHint: 'Klikni bilo gdje na teren ili pritisni Space da izbaciš slatkiš.',
      emptyPassPenalty: '-1 prazan prolaz',
      gameOverTitle: 'Nestalo je slatkiša!',
      gameOverSubtitle: 'Ukupan broj uspješnih pogodaka u ovom letu.',
      newRecordLabel: 'Novi rekord',
      rulesStart: 'Počinješ sa 10 slatkiša (-1 po izbacivanju)',
      rulesHit: 'Svaki pogodak donosi +2 slatkiša',
      rulesPass: 'Prolaz aviona bez izbacivanja odnosi -1 slatkiš',
      canvasAria: 'Igra Slatkiši — klikni da izbaciš slatkiš iz aviona',
    },
    secretSanta: {
      title: 'Secret Santa',
      description:
        'Zapamti parove imena i pronađi pravi poklon za svakog člana kroz sve teže nivoe.',
      levelLabel: 'Nivo',
      roundLabel: 'Runda',
      livesLabel: 'Životi',
      bestLevelLabel: 'Rekord',
      startButton: 'Započni igru',
      restartLabel: 'Ispočetka',
      playAgainLabel: 'Igraj ponovo',
      memorizeTitle: 'Zapamti parove',
      memorizeSubtitle: 'Pažljivo zapamti ko je sa kim u paru prije nego što stignu pokloni.',
      readyButton: 'Zapamtio sam',
      promptPrefix: 'Pronađi par za',
      promptSuffix: 'Klikni poklon sa odgovarajućim imenom.',
      pairProgressLabel: 'Par',
      levelClearedTitle: 'Nivo uspješno završen!',
      levelClearedSubtitle: 'Stiže sljedeći nivo sa novim parovima...',
      gameOverTitle: 'Potrošio si sve živote!',
      gameOverReachedPrefix: 'Dostignuti nivo',
      pairsWereLabel: 'Parovi na ovom nivou bili su:',
      newRecordLabel: 'Novi rekord',
      rulesLine1: 'Na svakom nivou pamtiš sve veći broj parova imena',
      rulesLine2: 'Kroz 3 runde pogađaš parove među 2×, 2× i 4× više poklona',
      rulesLine3: 'Imaš 3 života — svaki promašaj odnosi jedan život',
      giftAriaPrefix: 'Poklon za',
    },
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
