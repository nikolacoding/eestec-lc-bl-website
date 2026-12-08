import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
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
    { id: 'home', label: t.nav.home },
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
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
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
          gamesLabel={t.nav.games}
        />

        <div className="flex items-center gap-3 shrink-0">
          {/* Desktop Language & Theme Controls */}
          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher language={language} onChange={onToggleLanguage} />

            <ThemeToggle
              theme={theme}
              onToggle={onToggleTheme}
              toLightLabel={t.header.themeToLight}
              toDarkLabel={t.header.themeToDark}
            />
          </div>

          {/* Mobile Wider Dynamic Menu Trigger */}
          <button
            type="button"
            onClick={handleToggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.header.menuClose : t.header.menuOpen}
            className={`group inline-flex md:hidden h-10 min-w-[104px] items-center justify-between gap-3 rounded-lg border px-3.5 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
              mobileMenuOpen
                ? 'border-[#DC2626]/60 dark:border-[#EF4444]/65 bg-[#DC2626]/[0.08] dark:bg-[#EF4444]/[0.12] text-[#DC2626] dark:text-[#EF4444]'
                : 'border-black/15 dark:border-white/15 bg-black/[0.025] dark:bg-white/[0.04] text-[#0A0A0B] dark:text-white hover:border-[#DC2626]/55 dark:hover:border-[#EF4444]/55'
            }`}
          >
            <span className="font-display text-xs font-semibold uppercase tracking-[0.11em] whitespace-nowrap">
              {mobileMenuOpen ? t.header.menuCloseLabel : t.header.menuLabel}
            </span>

            <span
              aria-hidden="true"
              className="relative flex h-3.5 w-4 flex-col justify-center"
            >
              <motion.span
                initial={false}
                animate={
                  mobileMenuOpen
                    ? { y: 0, rotate: 45, width: '100%' }
                    : { y: -4, rotate: 0, width: '100%' }
                }
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="absolute left-0 h-[1.75px] rounded-full bg-current"
              />
              <motion.span
                initial={false}
                animate={
                  mobileMenuOpen
                    ? { opacity: 0, scaleX: 0 }
                    : { opacity: 1, scaleX: 1 }
                }
                transition={{ duration: 0.14 }}
                className="absolute right-0 h-[1.75px] w-3 rounded-full bg-[#DC2626] dark:bg-[#EF4444] origin-right"
              />
              <motion.span
                initial={false}
                animate={
                  mobileMenuOpen
                    ? { y: 0, rotate: -45, width: '100%' }
                    : { y: 4, rotate: 0, width: '75%' }
                }
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="absolute right-0 h-[1.75px] rounded-full bg-current"
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <MobileNav
            items={navItems}
            currentPage={currentPage}
            onSelect={handleNavClick}
            onClose={() => setMobileMenuOpen(false)}
            language={language}
            onToggleLanguage={onToggleLanguage}
            theme={theme}
            onToggleTheme={onToggleTheme}
            toLightLabel={t.header.themeToLight}
            toDarkLabel={t.header.themeToDark}
            themeLightShort={t.header.themeLightShort}
            themeDarkShort={t.header.themeDarkShort}
            gamesLabel={t.nav.games}
          />
        )}
      </AnimatePresence>
    </motion.header>
  );
}
