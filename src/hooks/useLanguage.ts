import { useEffect, useState } from 'react';
import { TRANSLATIONS } from '../data';
import { Language } from '../types';

export function useLanguage(initialLanguage: Language = 'sr') {
  const [language, setLanguage] = useState<Language>(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return {
    language,
    setLanguage,
    content: TRANSLATIONS[language],
  };
}
