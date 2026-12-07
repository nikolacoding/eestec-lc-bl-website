import { TRANSLATIONS } from '../../data';
import { Language, PageId } from '../../types';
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
