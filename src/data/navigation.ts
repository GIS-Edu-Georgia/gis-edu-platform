import type { Dictionary } from '../i18n';

export interface NavItem {
  key: keyof Dictionary['nav'];
  route: string;
}

export const navigation: NavItem[] = [
  { key: 'home', route: '' },
  { key: 'courses', route: 'courses' },
  { key: 'paths', route: 'paths' },
  { key: 'resources', route: 'resources' },
  { key: 'ecosystem', route: 'ecosystem' },
  { key: 'about', route: 'about' },
  { key: 'community', route: 'community' },
];
