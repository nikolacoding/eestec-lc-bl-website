import { BOARD_MEMBERS, SUPERVISORY_MEMBERS, TRANSLATIONS } from '../../data';
import { Language } from '../../types';
import { ExecutiveBoardSection } from './ExecutiveBoardSection';
import { SupervisoryBoardSection } from './SupervisoryBoardSection';

interface TeamPageProps {
  language: Language;
}

export function TeamPage({ language }: TeamPageProps) {
  const t = TRANSLATIONS[language].team;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <ExecutiveBoardSection
        title={t.boardTitle}
        subtitle={t.boardSubtitle}
        photoPlaceholderLabel={t.photoPlaceholderLabel}
        members={BOARD_MEMBERS}
      />

      <SupervisoryBoardSection
        title={t.supervisoryTitle}
        description={t.supervisoryDescription}
        photoPlaceholderLabel={t.photoPlaceholderLabel}
        members={SUPERVISORY_MEMBERS}
      />
    </div>
  );
}
