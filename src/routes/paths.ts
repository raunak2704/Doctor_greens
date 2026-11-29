/**
 * Centralized Route Paths for Doctor Greens
 */

export const ROUTES = {
  HOME: '/',
  SHOP: '/shop',
  PRODUCT_MORINGA: '/product/moringa-tablets',
  ABOUT: '/about',
  BENEFITS: '/benefits',
  BENEFITS_ARTICLE: '/benefits/:slug',
  CERTIFICATIONS: '/certificates',
  FAQS: '/faqs',
  CONTACT: '/contact',
  CART: '/cart',
  CHECKOUT: '/checkout',
  LOGIN: '/login',
  SIGNUP: '/signup',
  ACCOUNT: '/account',
  SHIPPING_RETURNS: '/shipping-returns',
  RETURNS_REFUND: '/returns-refund-policy',
  PRIVACY_POLICY: '/privacy-policy',
  TERMS_OF_SERVICE: '/terms-of-service',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
