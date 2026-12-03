import { TRANSLATIONS } from '../../data';
import { Language, PageId } from '../../types';
import { HeroSection } from './HeroSection';
import { JoinSection } from './JoinSection';

interface HomePageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export function HomePage({ language, onNavigate }: HomePageProps) {
  const t = TRANSLATIONS[language].home;

  return (
    <div>
      <HeroSection content={t} />
      <JoinSection
        title={t.joinTitle}
        description={t.joinDescription}
        ctaLabel={t.joinCta}
        onContactClick={() => onNavigate('contact')}
      />
    </div>
  );
}
