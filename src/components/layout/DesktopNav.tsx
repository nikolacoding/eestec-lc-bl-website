import { Gamepad2 } from 'lucide-react';
import { NavItem, PageId } from '../../types';

interface DesktopNavProps {
  items: NavItem[];
  currentPage: PageId;
  onSelect: (page: PageId) => void;
  gamesLabel: string;
}

export function DesktopNav({
  items,
  currentPage,
  onSelect,
  gamesLabel,
}: DesktopNavProps) {
  const isGamesActive = currentPage === 'games';

  return (
    <nav
      aria-label="Primary Navigation"
      className="hidden md:flex items-center gap-8"
    >
      {items.map((item) => {
        const isActive = currentPage === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] ${
              isActive
                ? 'text-[#0A0A0B] dark:text-white'
                : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0A0A0B] dark:hover:text-white'
            }`}
          >
            {item.label}
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 bottom-0 h-0.5 bg-[#DC2626] transition-transform duration-200 origin-left ${
                isActive ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
          </button>
        );
      })}

      <div className="flex items-center gap-5 -ml-2">
        <span
          aria-hidden="true"
          className="h-4 w-px bg-black/20 dark:bg-white/20 select-none"
        />

        <button
          type="button"
          onClick={() => onSelect('games')}
          aria-label={gamesLabel}
          aria-current={isGamesActive ? 'page' : undefined}
          title={gamesLabel}
          className={`relative inline-flex items-center justify-center py-2 px-1 transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] ${
            isGamesActive
              ? 'text-[#DC2626] dark:text-[#EF4444]'
              : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0A0A0B] dark:hover:text-white'
          }`}
        >
          <Gamepad2 className="h-[19px] w-[19px]" aria-hidden="true" />
          <span
            aria-hidden="true"
            className={`absolute inset-x-0 bottom-0 h-0.5 bg-[#DC2626] transition-transform duration-200 origin-left ${
              isGamesActive ? 'scale-x-100' : 'scale-x-0'
            }`}
          />
        </button>
      </div>
    </nav>
  );
}
