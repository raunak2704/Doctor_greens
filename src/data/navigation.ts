import type { NavItem } from '../types';
import { ROUTES } from '../routes/paths';

export const MAIN_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', path: ROUTES.HOME },
  { label: 'Shop', path: ROUTES.SHOP },
  { label: 'About', path: ROUTES.ABOUT },
  { label: 'Benefits', path: ROUTES.BENEFITS },
  { label: 'Certificates', path: ROUTES.CERTIFICATIONS },
  { label: 'FAQs', path: ROUTES.FAQS },
  { label: 'Contact', path: ROUTES.CONTACT },
];

export const FOOTER_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Shop', path: ROUTES.SHOP },
  { label: 'Moringa Tablets', path: ROUTES.PRODUCT_MORINGA },
  { label: 'About Us', path: ROUTES.ABOUT },
  { label: 'Benefits & Articles', path: ROUTES.BENEFITS },
  { label: 'Certificates', path: ROUTES.CERTIFICATIONS },
  { label: 'FAQs', path: ROUTES.FAQS },
  { label: 'Contact Us', path: ROUTES.CONTACT },
];

export const FOOTER_LEGAL_ITEMS: readonly NavItem[] = [
  { label: 'Shipping & Delivery Policy', path: ROUTES.SHIPPING_RETURNS },
  { label: 'Returns & Refund Policy', path: ROUTES.RETURNS_REFUND },
  { label: 'Privacy Policy', path: ROUTES.PRIVACY_POLICY },
  { label: 'Terms & Conditions', path: ROUTES.TERMS_OF_SERVICE },
];
