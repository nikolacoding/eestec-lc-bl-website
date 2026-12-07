import { TRANSLATIONS } from '../../data';
import { Language } from '../../types';
import { AboutIntroSection } from './AboutIntroSection';
import { AboutJoinSection } from './AboutJoinSection';
import { ActivitiesSection } from './ActivitiesSection';
import { MissionSection } from './MissionSection';

interface AboutPageProps {
  language: Language;
}

export function AboutPage({ language }: AboutPageProps) {
  const t = TRANSLATIONS[language].about;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <AboutIntroSection
        title={t.title}
        imageAlt={t.imageAlt}
        introParagraph1={t.introParagraph1}
        introParagraph2={t.introParagraph2}
      />

      <ActivitiesSection
        title={t.activitiesTitle}
        subtitle={t.activitiesSubtitle}
        activities={t.activities}
      />

      <MissionSection
        title={t.missionTitle}
        paragraph1={t.missionParagraph1}
        paragraph2={t.missionParagraph2}
      />

      <AboutJoinSection
        kicker={t.joinKicker}
        title={t.joinTitle}
        description={t.joinDescription}
        expandCta={t.joinExpandCta}
        collapseCta={t.joinCollapseCta}
        embedNote={t.joinEmbedNote}
        openExternalLabel={t.joinOpenExternal}
        loadingLabel={t.joinLoadingLabel}
        iframeTitle={t.joinIframeTitle}
      />
    </div>
  );
}
