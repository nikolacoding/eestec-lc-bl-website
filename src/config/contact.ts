import { SocialLink } from '../types';

export const CONTACT_INFO = {
  email: 'eesteclcbanjaluka@etf.unibl.org',
  address: 'Patre 5, 78000 Banja Luka, Bosna i Hercegovina',
  addressEn: 'Patre 5, 78000 Banja Luka, Bosnia and Herzegovina',
  socials: {
    instagram: 'https://www.instagram.com/eestec_lc_banjaluka/',
    facebook: 'https://www.facebook.com/eestec.bl/',
    linkedin: 'https://www.linkedin.com/company/eestec-lc-banjaluka/',
  },
} as const;

export const MEMBERSHIP_FORM = {
  url: 'https://docs.google.com/forms/d/e/1FAIpQLSdSJRqcd6E1geYb7pZTNvtkqgSI-Vo1RM-LfyxdQyLjeeF7OQ/viewform',
  embedUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSdSJRqcd6E1geYb7pZTNvtkqgSI-Vo1RM-LfyxdQyLjeeF7OQ/viewform?embedded=true',
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: CONTACT_INFO.socials.instagram,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: CONTACT_INFO.socials.facebook,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: CONTACT_INFO.socials.linkedin,
  },
];
