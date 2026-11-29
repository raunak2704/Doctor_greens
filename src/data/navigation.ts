import type { NavItem } from '../types';
import { ROUTES } from '../routes/paths';

export const MAIN_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', path: ROUTES.HOME },
  { label: 'Shop', path: ROUTES.SHOP },
  { label: 'About', path: ROUTES.ABOUT },
  { label: 'Benefits', path: ROUTES.BENEFITS },
  { label: 'Certifications', path: ROUTES.CERTIFICATIONS },
  { label: 'Contact', path: ROUTES.CONTACT },
];

export const FOOTER_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Shop', path: ROUTES.SHOP },
  { label: 'Moringa Leaf Tablets', path: ROUTES.PRODUCT_MORINGA },
  { label: 'Benefits', path: ROUTES.BENEFITS },
  { label: 'Certifications', path: ROUTES.CERTIFICATIONS },
  { label: 'About Us', path: ROUTES.ABOUT },
  { label: 'Contact & Support', path: ROUTES.CONTACT },
];

export const FOOTER_LEGAL_ITEMS: readonly NavItem[] = [
  { label: 'Shipping & Returns', path: ROUTES.SHIPPING_RETURNS },
  { label: 'Privacy Policy', path: ROUTES.PRIVACY_POLICY },
  { label: 'Terms of Service', path: ROUTES.TERMS_OF_SERVICE },
];
