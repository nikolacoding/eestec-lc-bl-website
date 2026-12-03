import { NavItem, PageId } from '../../types';

interface DesktopNavProps {
  items: NavItem[];
  currentPage: PageId;
  onSelect: (page: PageId) => void;
}

export function DesktopNav({ items, currentPage, onSelect }: DesktopNavProps) {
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
    </nav>
  );
}
