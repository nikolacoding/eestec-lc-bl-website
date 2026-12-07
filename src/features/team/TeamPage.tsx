import { useCallback, useMemo, useState } from 'react';
import {
  COORDINATOR_MEMBERS,
  EXECUTIVE_BOARD_MEMBERS,
  getBoardMemberBio,
  getBoardMemberTimeline,
  SUPERVISORY_MEMBERS,
  TRANSLATIONS,
} from '../../data';
import {
  BoardMember,
  Language,
  MemberProfile,
  SupervisoryMember,
} from '../../types';
import { ExecutiveBoardSection } from './ExecutiveBoardSection';
import { MemberProfileOverlay } from './MemberProfileOverlay';
import { SupervisoryBoardSection } from './SupervisoryBoardSection';

interface TeamPageProps {
  language: Language;
}

type SelectedRef =
  | { kind: 'board'; member: BoardMember }
  | { kind: 'supervisory'; member: SupervisoryMember }
  | null;

export function TeamPage({ language }: TeamPageProps) {
  const t = TRANSLATIONS[language].team;
  const [selected, setSelected] = useState<SelectedRef>(null);

  const handleSelectBoardMember = useCallback((member: BoardMember) => {
    if (member.vacant || !member.name) return;
    setSelected({ kind: 'board', member });
  }, []);

  const handleSelectSupervisor = useCallback((member: SupervisoryMember) => {
    setSelected({ kind: 'supervisory', member });
  }, []);

  const handleCloseProfile = useCallback(() => {
    setSelected(null);
  }, []);

  const activeProfile: MemberProfile | null = useMemo(() => {
    if (!selected) return null;

    if (selected.kind === 'board') {
      const { member } = selected;
      const name = member.name ?? '';
      return {
        id: member.id,
        name,
        tier: member.tier,
        primaryRole: member.role[language],
        teamCode: member.teamCode,
        teamName: member.teamName?.[language],
        secondaryRole: member.secondaryNote?.[language],
        secondaryTier: member.secondaryTier,
        email: member.email,
        secondaryEmail: member.secondaryEmail,
        image: member.image,
        bio: getBoardMemberBio(name),
        timeline: getBoardMemberTimeline(name),
      };
    }

    const { member } = selected;
    return {
      id: member.id,
      name: member.name,
      tier: 'supervisory',
      primaryRole: t.supervisorRole,
      image: member.image,
      bio: getBoardMemberBio(member.name),
      timeline: getBoardMemberTimeline(member.name),
    };
  }, [selected, language, t.supervisorRole]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <ExecutiveBoardSection
        title={t.boardTitle}
        subtitle={t.boardSubtitle}
        coordinatorsTitle={t.coordinatorsTitle}
        language={language}
        photoPlaceholderLabel={t.photoPlaceholderLabel}
        vacantPositionLabel={t.vacantPositionLabel}
        vacantPositionNote={t.vacantPositionNote}
        copyEmailAria={t.copyEmailAria}
        copiedLabel={t.copiedLabel}
        openProfileAria={t.openProfileAria}
        executiveMembers={EXECUTIVE_BOARD_MEMBERS}
        coordinatorMembers={COORDINATOR_MEMBERS}
        onSelectMember={handleSelectBoardMember}
      />

      <SupervisoryBoardSection
        title={t.supervisoryTitle}
        roleLabel={t.supervisorRole}
        photoPlaceholderLabel={t.photoPlaceholderLabel}
        openProfileAria={t.openProfileAria}
        members={SUPERVISORY_MEMBERS}
        onSelectMember={handleSelectSupervisor}
      />

      <MemberProfileOverlay
        profile={activeProfile}
        language={language}
        onClose={handleCloseProfile}
        backLabel={t.backToBoardLabel}
        closeAria={t.closeProfileAria}
        photoPlaceholderLabel={t.photoPlaceholderLabel}
        copyEmailAria={t.copyEmailAria}
        copiedLabel={t.copiedLabel}
        emptyBioFallback={t.emptyBioFallback}
        timelineTitle={t.timelineTitle}
        timelineTotalLabel={t.timelineTotalLabel}
        timelineActiveLabel={t.timelineActiveLabel}
        timelineCompletedLabel={t.timelineCompletedLabel}
        timelineUpcomingLabel={t.timelineUpcomingLabel}
        timelinePresentLabel={t.timelinePresentLabel}
        timelineTodayLabel={t.timelineTodayLabel}
        timelineUnknownLabel={t.timelineUnknownLabel}
      />
    </div>
  );
}
