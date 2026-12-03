import { NavItem, PageId } from '../../types';

interface MobileNavProps {
  items: NavItem[];
  currentPage: PageId;
  onSelect: (page: PageId) => void;
}

export function MobileNav({ items, currentPage, onSelect }: MobileNavProps) {
  return (
    <nav
      aria-label="Mobile Navigation"
      className="absolute inset-x-0 top-full z-50 md:hidden border-b border-black/10 dark:border-white/10 bg-[#EFEFF1] dark:bg-[#0A0A0B] px-4 py-3 shadow-lg"
    >
      <div className="flex flex-col gap-1">
        {items.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={`flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-md text-left transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#DC2626]/10 text-[#DC2626]'
                  : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0A0A0B] dark:hover:text-white'
              }`}
            >
              <span>{item.label}</span>
              {isActive && (
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#DC2626]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
