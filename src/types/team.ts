import { Language } from './navigation';

export type LocalizedText = Record<Language, string>;

export type BoardTier = 'executive' | 'coordinator';

export interface BoardMember {
  id: string;
  tier: BoardTier;
  name?: string;
  role: LocalizedText;
  teamCode?: string;
  teamName?: LocalizedText;
  secondaryNote?: LocalizedText;
  secondaryTier?: BoardTier;
  email: string;
  secondaryEmail?: string;
  image?: string;
  vacant?: boolean;
}

export interface SupervisoryMember {
  id: string;
  name: string;
  image?: string;
}

export type ProfileTier = BoardTier | 'supervisory';

export type TimelineRoleTier = ProfileTier | 'member';

export interface TimelineRoleEntry {
  title: string | LocalizedText;
  tier: TimelineRoleTier;
  start: string;
  end?: string | null;
}

export interface SerializedMemberTimeline {
  roles: TimelineRoleEntry[];
}

export interface MemberProfile {
  id: string;
  name: string;
  tier: ProfileTier;
  primaryRole: string;
  teamCode?: string;
  teamName?: string;
  secondaryRole?: string;
  secondaryTier?: BoardTier;
  email?: string;
  secondaryEmail?: string;
  image?: string;
  bio: string;
  timeline: TimelineRoleEntry[];
}
