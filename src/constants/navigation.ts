import { ROUTES } from './routes';

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: ROUTES.HOME },
  { label: 'About', href: ROUTES.ABOUT },
  { label: 'Services', href: ROUTES.SERVICES },
  { label: 'Destinations', href: ROUTES.DESTINATIONS },
  { label: 'Why Us', href: ROUTES.WHY_US },
  { label: 'Contact', href: ROUTES.CONTACT },
];

export const FOOTER_NAV_ITEMS: NavItem[] = [
  { label: 'Privacy Policy', href: ROUTES.PRIVACY },
  { label: 'Terms of Service', href: ROUTES.TERMS },
];

export const SOCIAL_LINKS = {
  FACEBOOK: 'https://facebook.com',
  INSTAGRAM: 'https://instagram.com',
  TWITTER: 'https://twitter.com',
  LINKEDIN: 'https://linkedin.com',
} as const;
