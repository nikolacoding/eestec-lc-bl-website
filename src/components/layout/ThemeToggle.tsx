import { Moon, Sun } from 'lucide-react';
import { Theme } from '../../types';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
  toLightLabel: string;
  toDarkLabel: string;
}

export function ThemeToggle({
  theme,
  onToggle,
  toLightLabel,
  toDarkLabel,
}: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={theme === 'dark' ? toLightLabel : toDarkLabel}
      className="flex h-10 w-10 items-center justify-center rounded-md border border-black/15 dark:border-white/15 text-[#0A0A0B] dark:text-white hover:border-[#DC2626] hover:text-[#DC2626] dark:hover:border-[#DC2626] dark:hover:text-[#DC2626] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
    >
      {theme === 'dark' ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </button>
  );
}
