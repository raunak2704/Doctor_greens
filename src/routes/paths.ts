/**
 * Centralized Route Paths for Doctor Greens
 */

export const ROUTES = {
  HOME: '/',
  SHOP: '/shop',
  PRODUCT_MORINGA: '/product/moringa-tablets',
  ABOUT: '/about',
  BENEFITS: '/benefits',
  CERTIFICATIONS: '/certifications',
  CONTACT: '/contact',
  CART: '/cart',
  SHIPPING_RETURNS: '/shipping-returns',
  PRIVACY_POLICY: '/privacy-policy',
  TERMS_OF_SERVICE: '/terms-of-service',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
