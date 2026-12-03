import { Language } from '../../types';

interface LanguageSwitcherProps {
  language: Language;
  onChange: (language: Language) => void;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'sr', label: 'SR' },
  { code: 'en', label: 'EN' },
];

export function LanguageSwitcher({ language, onChange }: LanguageSwitcherProps) {
  return (
    <div
      role="group"
      aria-label="Language"
      className="flex items-center border border-black/15 dark:border-white/15 rounded-md p-0.5 bg-black/[0.03] dark:bg-white/[0.04]"
    >
      {LANGUAGES.map(({ code, label }) => {
        const isSelected = language === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => onChange(code)}
            aria-pressed={isSelected}
            className={`px-2.5 py-1 text-xs font-semibold rounded-[4px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
              isSelected
                ? 'bg-[#DC2626] text-white'
                : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0A0A0B] dark:hover:text-white'
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
