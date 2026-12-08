import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Layout } from './components/layout';
import {
  ContactPage,
  GamesPage,
  HomePage,
  NewsPage,
  TeamPage,
} from './features';
import { useHashNavigation, useLanguage, useTheme } from './hooks';
import { Language, PageId, Theme } from './types';

interface PageViewProps {
  page: PageId;
  language: Language;
  theme: Theme;
  onNavigate: (page: PageId) => void;
}

function PageView({ page, language, theme, onNavigate }: PageViewProps) {
  switch (page) {
    case 'news':
      return <NewsPage language={language} />;
    case 'team':
      return <TeamPage language={language} />;
    case 'contact':
      return <ContactPage language={language} />;
    case 'games':
      return <GamesPage language={language} theme={theme} />;
    case 'home':
    default:
      return <HomePage language={language} onNavigate={onNavigate} />;
  }
}

export default function App() {
  const { currentPage, navigate } = useHashNavigation();
  const { language, setLanguage } = useLanguage('sr');
  const { theme, toggleTheme } = useTheme('dark');

  return (
    <MotionConfig reducedMotion="user">
      <Layout
        currentPage={currentPage}
        onNavigate={navigate}
        language={language}
        onToggleLanguage={setLanguage}
        theme={theme}
        onToggleTheme={toggleTheme}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentPage}-${language}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
          >
            <PageView
              page={currentPage}
              language={language}
              theme={theme}
              onNavigate={navigate}
            />
          </motion.div>
        </AnimatePresence>
      </Layout>
    </MotionConfig>
  );
}
