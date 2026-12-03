import { ReactNode } from 'react';
import { Language, PageId, Theme } from '../../types';
import { Footer } from './Footer';
import { Header } from './Header';

interface LayoutProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  language: Language;
  onToggleLanguage: (lang: Language) => void;
  theme: Theme;
  onToggleTheme: () => void;
  children: ReactNode;
}

export function Layout({
  currentPage,
  onNavigate,
  language,
  onToggleLanguage,
  theme,
  onToggleTheme,
  children,
}: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-tech-grid text-[#0A0A0B] dark:text-white transition-colors duration-200">
      <Header
        currentPage={currentPage}
        onNavigate={onNavigate}
        language={language}
        onToggleLanguage={onToggleLanguage}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />

      <main className="flex-1">{children}</main>

      <Footer language={language} />
    </div>
  );
}
