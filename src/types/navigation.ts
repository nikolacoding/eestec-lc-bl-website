export type PageId = 'home' | 'news' | 'team' | 'contact' | 'games';

export type Language = 'sr' | 'en';

export type Theme = 'dark' | 'light';

export interface NavItem {
  id: PageId;
  label: string;
}
