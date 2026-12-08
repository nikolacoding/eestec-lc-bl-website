import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Gamepad2, Moon, Sun } from 'lucide-react';
import { EASE_OUT_EXPO } from '../../config';
import { Language, NavItem, PageId, Theme } from '../../types';
import { LanguageSwitcher } from './LanguageSwitcher';

interface MobileNavProps {
  items: NavItem[];
  currentPage: PageId;
  onSelect: (page: PageId) => void;
  onClose: () => void;
  language: Language;
  onToggleLanguage: (language: Language) => void;
  theme: Theme;
  onToggleTheme: () => void;
  toLightLabel: string;
  toDarkLabel: string;
  themeLightShort: string;
  themeDarkShort: string;
  gamesLabel: string;
}

export function MobileNav({
  items,
  currentPage,
  onSelect,
  onClose,
  language,
  onToggleLanguage,
  theme,
  onToggleTheme,
  toLightLabel,
  toDarkLabel,
  themeLightShort,
  themeDarkShort,
  gamesLabel,
}: MobileNavProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-x-0 top-16 bottom-0 z-40 md:hidden bg-black/35 dark:bg-black/60 backdrop-blur-[2px]"
      />

      <motion.nav
        aria-label="Mobile Navigation"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
        className="absolute inset-x-0 top-full z-50 md:hidden border-b border-black/10 dark:border-white/10 bg-[#EFEFF1]/98 dark:bg-[#0A0A0B]/98 backdrop-blur-md px-4 pt-3 pb-4 shadow-xl"
      >
        <div className="flex flex-col gap-1">
          {items.map((item, index) => {
            const isActive = currentPage === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.2,
                  delay: index * 0.035,
                  ease: EASE_OUT_EXPO,
                }}
                onClick={() => onSelect(item.id)}
                className={`group flex items-center justify-between px-3.5 py-3 text-base font-display font-semibold rounded-lg text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#DC2626]/10 text-[#DC2626] dark:text-[#EF4444]'
                    : 'text-[#27272A] dark:text-[#E4E4E7] hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
                }`}
              >
                <span>{item.label}</span>
                <ChevronRight
                  className={`h-4 w-4 transition-transform duration-150 ${
                    isActive
                      ? 'text-[#DC2626] dark:text-[#EF4444]'
                      : 'text-[#71717A] group-hover:translate-x-0.5'
                  }`}
                  aria-hidden="true"
                />
              </motion.button>
            );
          })}

          <div
            aria-hidden="true"
            className="my-1 border-t border-black/8 dark:border-white/8"
          />

          <motion.button
            type="button"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.2,
              delay: items.length * 0.035,
              ease: EASE_OUT_EXPO,
            }}
            onClick={() => onSelect('games')}
            className={`group flex items-center justify-between px-3.5 py-3 text-base font-display font-semibold rounded-lg text-left transition-colors cursor-pointer ${
              currentPage === 'games'
                ? 'bg-[#DC2626]/10 text-[#DC2626] dark:text-[#EF4444]'
                : 'text-[#27272A] dark:text-[#E4E4E7] hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
            }`}
          >
            <span className="inline-flex items-center gap-2.5">
              <Gamepad2
                className={`h-[18px] w-[18px] ${
                  currentPage === 'games'
                    ? 'text-[#DC2626] dark:text-[#EF4444]'
                    : 'text-[#71717A] group-hover:text-[#DC2626] dark:group-hover:text-[#EF4444]'
                }`}
                aria-hidden="true"
              />
              <span>{gamesLabel}</span>
            </span>
            <ChevronRight
              className={`h-4 w-4 transition-transform duration-150 ${
                currentPage === 'games'
                  ? 'text-[#DC2626] dark:text-[#EF4444]'
                  : 'text-[#71717A] group-hover:translate-x-0.5'
              }`}
              aria-hidden="true"
            />
          </motion.button>
        </div>

        <div className="mt-3.5 pt-3.5 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-3">
          <LanguageSwitcher language={language} onChange={onToggleLanguage} />

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? toLightLabel : toDarkLabel}
            className="inline-flex h-9 items-center gap-2 rounded-md border border-black/15 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.04] px-3 text-xs font-semibold text-[#0A0A0B] dark:text-white hover:border-[#DC2626] hover:text-[#DC2626] dark:hover:border-[#EF4444] dark:hover:text-[#EF4444] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{themeLightShort}</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{themeDarkShort}</span>
              </>
            )}
          </button>
        </div>
      </motion.nav>
    </>
  );
}
