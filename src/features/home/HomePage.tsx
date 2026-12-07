import { TRANSLATIONS } from '../../data';
import { Language, PageId } from '../../types';
import {
  AboutIntroSection,
  ActivitiesSection,
} from '../about';
import { HeroSection } from './HeroSection';
import { JoinSection } from './JoinSection';
import { StarfieldCanvas } from './StarfieldCanvas';

interface HomePageProps {
  language: Language;
  onNavigate?: (page: PageId) => void;
}

export function HomePage({ language }: HomePageProps) {
  const { home, about } = TRANSLATIONS[language];

  return (
    <div className="relative overflow-hidden bg-[#EFEFF1] dark:bg-[#050507] transition-colors duration-200">
      <StarfieldCanvas />

      <HeroSection content={home} />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AboutIntroSection
          title={about.title}
          imageAlt={about.imageAlt}
          introParagraph1={about.introParagraph1}
          introParagraph2={about.introParagraph2}
        />

        <ActivitiesSection
          title={about.activitiesTitle}
          subtitle={about.activitiesSubtitle}
          activities={about.activities}
          missionTitle={about.missionTitle}
          missionParagraph1={about.missionParagraph1}
          missionParagraph2={about.missionParagraph2}
        />
      </div>

      <JoinSection
        kicker={about.joinKicker}
        title={home.joinTitle}
        description={about.joinDescription}
        expandCta={about.joinExpandCta}
        collapseCta={about.joinCollapseCta}
        embedNote={about.joinEmbedNote}
        openExternalLabel={about.joinOpenExternal}
        loadingLabel={about.joinLoadingLabel}
        iframeTitle={about.joinIframeTitle}
      />
    </div>
  );
}
