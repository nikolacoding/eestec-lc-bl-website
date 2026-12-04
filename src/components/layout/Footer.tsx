import { Mail } from 'lucide-react';
import { CONTACT_INFO, SOCIAL_LINKS } from '../../config';
import { TRANSLATIONS } from '../../data';
import { Language } from '../../types';
import { EestecLogo, SocialIcon } from '../ui';

interface FooterProps {
  language: Language;
}

export function Footer({ language }: FooterProps) {
  const t = TRANSLATIONS[language].footer;

  return (
    <footer className="border-t border-black/10 dark:border-white/10 bg-[#E5E5E8] dark:bg-[#0E0E10] transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
            <EestecLogo />

            <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex items-center gap-2 text-[#52525B] dark:text-[#A1A1AA] hover:text-[#DC2626] dark:hover:text-[#DC2626] transition-colors"
                >
                  <SocialIcon platform={social.id} />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5 text-sm md:items-end md:text-right">
            <p className="inline-flex items-center gap-2 text-[#52525B] dark:text-[#A1A1AA]">
              <Mail
                className="h-4 w-4 shrink-0 text-[#DC2626]"
                aria-hidden="true"
              />
              <span>{CONTACT_INFO.email}</span>
            </p>
            <p className="text-[#52525B] dark:text-[#A1A1AA]">{t.address}</p>
          </div>
        </div>

        <div className="mt-8 border-t border-black/10 dark:border-white/10 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
            {t.copyright}
          </p>
          <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] sm:text-right">
            Part of{' '}
            <a
              href="https://eestec.net"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-black/25 dark:decoration-white/25 underline-offset-2 hover:text-[#DC2626] hover:decoration-[#DC2626] dark:hover:text-[#DC2626] dark:hover:decoration-[#DC2626] transition-colors"> EESTEC International </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
