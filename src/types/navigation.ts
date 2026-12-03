export type PageId = 'home' | 'about' | 'news' | 'team' | 'contact';

export type Language = 'sr' | 'en';

export type Theme = 'dark' | 'light';

export interface NavItem {
  id: PageId;
  label: string;
}
