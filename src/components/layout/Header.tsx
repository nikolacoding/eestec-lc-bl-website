import { useState } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { EASE_OUT_EXPO } from '../../config';
import { TRANSLATIONS } from '../../data';
import { useHideOnScroll } from '../../hooks';
import { Language, NavItem, PageId, Theme } from '../../types';
import { EestecLogo } from '../ui';
import { DesktopNav } from './DesktopNav';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileNav } from './MobileNav';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  language: Language;
  onToggleLanguage: (lang: Language) => void;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({
  currentPage,
  onNavigate,
  language,
  onToggleLanguage,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { hidden, setHidden } = useHideOnScroll({ disabled: mobileMenuOpen });
  const t = TRANSLATIONS[language];

  const navItems: NavItem[] = [
    { id: 'about', label: t.nav.about },
    { id: 'news', label: t.nav.news },
    { id: 'team', label: t.nav.team },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  const handleToggleMobileMenu = () => {
    setHidden(false);
    setMobileMenuOpen((prev) => !prev);
  };

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
      className="sticky top-0 z-50 w-full border-b border-black/10 dark:border-white/10 bg-[#EFEFF1]/95 dark:bg-[#0A0A0B]/95 backdrop-blur-sm transition-colors duration-200"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          aria-label={t.header.homeAria}
          className="flex items-center text-[#0A0A0B] dark:text-white hover:opacity-85 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] cursor-pointer"
        >
          <EestecLogo />
        </button>

        <DesktopNav
          items={navItems}
          currentPage={currentPage}
          onSelect={handleNavClick}
        />

        <div className="flex items-center gap-3 shrink-0">
          <LanguageSwitcher language={language} onChange={onToggleLanguage} />

          <ThemeToggle
            theme={theme}
            onToggle={onToggleTheme}
            toLightLabel={t.header.themeToLight}
            toDarkLabel={t.header.themeToDark}
          />

          <button
            type="button"
            onClick={handleToggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.header.menuClose : t.header.menuOpen}
            className="flex md:hidden h-10 w-10 items-center justify-center rounded-md border border-black/15 dark:border-white/15 text-[#0A0A0B] dark:text-white hover:border-[#DC2626] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <MobileNav
          items={navItems}
          currentPage={currentPage}
          onSelect={handleNavClick}
        />
      )}
    </motion.header>
  );
}
