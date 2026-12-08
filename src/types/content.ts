export type ActivityId =
  | 'workshops'
  | 'soft-skills'
  | 'international-events'
  | 'travel';

export interface ActivityItem {
  id: ActivityId;
  title: string;
  description: string;
}

export type SocialPlatform = 'instagram' | 'facebook' | 'linkedin';

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  handle: string;
  href: string;
}

export interface HomeStatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface TranslationContent {
  nav: {
    home: string;
    news: string;
    team: string;
    contact: string;
    games: string;
  };
  header: {
    homeAria: string;
    themeToLight: string;
    themeToDark: string;
    themeLightShort: string;
    themeDarkShort: string;
    menuOpen: string;
    menuClose: string;
    menuLabel: string;
    menuCloseLabel: string;
  };
  footer: {
    contactLabel: string;
    socialLabel: string;
    copyright: string;
    affiliation: string;
    address: string;
  };
  home: {
    kicker: string;
    heroTitle: {
      line1: string;
      line2: string;
      line3: string;
    };
    heroSubtitle: string;
    heroImageAlt: string;
    stats: {
      yearsValue: number;
      yearsSuffix: string;
      yearsLabel: string;
      membersValue: number;
      membersSuffix: string;
      membersLabel: string;
      eventsValue: number;
      eventsSuffix: string;
      eventsLabel: string;
    };
    joinTitle: string;
    joinDescription: string;
    joinCta: string;
  };
  about: {
    title: string;
    imageAlt: string;
    introParagraph1: string;
    introParagraph2: string;
    activitiesTitle: string;
    activitiesSubtitle: string;
    activities: ActivityItem[];
    missionTitle: string;
    missionParagraph1: string;
    missionParagraph2: string;
    joinKicker: string;
    joinTitle: string;
    joinDescription: string;
    joinExpandCta: string;
    joinCollapseCta: string;
    joinEmbedNote: string;
    joinOpenExternal: string;
    joinLoadingLabel: string;
    joinIframeTitle: string;
  };
  news: {
    title: string;
  };
  team: {
    boardTitle: string;
    boardSubtitle: string;
    executiveTitle: string;
    executiveSubtitle: string;
    coordinatorsTitle: string;
    coordinatorsSubtitle: string;
    supervisoryTitle: string;
    supervisoryDescription: string;
    supervisorRole: string;
    vacantPositionLabel: string;
    vacantPositionNote: string;
    copyEmailAria: string;
    copiedLabel: string;
    photoPlaceholderLabel: string;
    backToBoardLabel: string;
    closeProfileAria: string;
    openProfileAria: string;
    emptyBioFallback: string;
    timelineTitle: string;
    timelineTotalLabel: string;
    timelineActiveLabel: string;
    timelineCompletedLabel: string;
    timelineUpcomingLabel: string;
    timelinePresentLabel: string;
    timelineTodayLabel: string;
    timelineUnknownLabel: string;
  };
  contact: {
    title: string;
    subtitle: string;
    detailsTitle: string;
    emailLabel: string;
    copyEmailAria: string;
    copyButtonLabel: string;
    copiedLabel: string;
    sendEmailLabel: string;
    emailCardTitle: string;
    emailCardDescription: string;
    emailSubjectPlaceholder: string;
    emailMessagePlaceholder: string;
    addressLabel: string;
    socialCardTitle: string;
    socialCardDescription: string;
    mapTitle: string;
    mapSubtitle: string;
    mapStartLabel: string;
    mapStartName: string;
    mapDestinationLabel: string;
    mapDestinationName: string;
    mapOpenMapsLabel: string;
  };
  games: {
    pageTitle: string;
    playGameLabel: string;
    backToGamesLabel: string;
    puzzleTitle: string;
    puzzleDescription: string;
    puzzleHintInstruction: string;
    difficultyLabel: string;
    difficulties: {
      easy: string;
      medium: string;
      hard: string;
    };
    movesLabel: string;
    timeLabel: string;
    placedLabel: string;
    bestLabel: string;
    noRecordLabel: string;
    shuffleLabel: string;
    previewLabel: string;
    hidePreviewLabel: string;
    soundOnAria: string;
    soundOffAria: string;
    solvedTitle: string;
    solvedSubtitle: string;
    newRecordLabel: string;
    playAgainLabel: string;
    nextDifficultyLabel: string;
    loadingLogoLabel: string;
    tileAria: string;
    selectedTileHint: string;
    candyGame: {
      title: string;
      description: string;
      candiesLabel: string;
      hitsLabel: string;
      speedLabel: string;
      bestLabel: string;
      startButton: string;
      restartLabel: string;
      playAgainLabel: string;
      controlsHint: string;
      emptyPassPenalty: string;
      gameOverTitle: string;
      gameOverSubtitle: string;
      newRecordLabel: string;
      rulesStart: string;
      rulesHit: string;
      rulesPass: string;
      canvasAria: string;
    };
    secretSanta: {
      title: string;
      description: string;
      levelLabel: string;
      roundLabel: string;
      livesLabel: string;
      bestLevelLabel: string;
      startButton: string;
      restartLabel: string;
      playAgainLabel: string;
      memorizeTitle: string;
      memorizeSubtitle: string;
      readyButton: string;
      promptPrefix: string;
      promptSuffix: string;
      pairProgressLabel: string;
      levelClearedTitle: string;
      levelClearedSubtitle: string;
      gameOverTitle: string;
      gameOverReachedPrefix: string;
      pairsWereLabel: string;
      newRecordLabel: string;
      rulesLine1: string;
      rulesLine2: string;
      rulesLine3: string;
      giftAriaPrefix: string;
    };
  };
}
