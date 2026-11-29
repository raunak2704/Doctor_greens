import type { BrandMetadata } from '../types';

/**
 * Official Business Details
 * Canonical contact details per client directive:
 *   Email: care@doctorgreens.in
 *   Phone: +91 75201 51551
 */
export const BRAND_DATA: BrandMetadata = {
  name: 'Doctor Greens',
  legalName: 'Ananya Greein Foods',
  tagline: 'Pure Moringa Nutrition, Made Simple',
  description:
    'Plant-based Moringa oleifera leaf tablets crafted for straightforward daily nutritional routines.',
  contactEmail: 'care@doctorgreens.in',
  contactPhone: '+91 75201 51551',
  location: 'Near NH Office, Kahat No. 94, Anicut Road, PWD Colony, Dehri-on-Sone, Rohtas, Bihar – 821307, India',
  fssaiNumber: '10426030000074',
  workingHours: 'Mon–Sat, 10:00 AM – 6:00 PM IST',
};

export const BUSINESS_EXTENDED = {
  proprietor: 'Poonam Singh',
  gstin: '10EFSPS6537H1Z0',
  fssaiValidTill: '15-05-2027',
  replyTime: 'We usually reply within 1–2 working days.',
  shortLocation: 'Dehri-on-Sone, Rohtas, Bihar – 821307',
} as const;

export const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/people/Doctor-Greens/61590772108812/',
  instagram: 'https://www.instagram.com/doctorgreensofficials/',
} as const;

export const WHATSAPP_CONFIG = {
  // Number to be confirmed by client before final launch
  displayPhone: '+91 75201 51551',
  waMeNumber: '917520151551',
  defaultMessage: 'Hello Doctor Greens, I have an enquiry about Moringa Tablets.',
  isConfirmed: false,
  note: 'WhatsApp number to be confirmed',
} as const;

export const MAP_CONFIG = {
  embedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.0632486691275!2d84.1761671874175!3d24.89582412093902!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398daeaddb6d5d53%3A0x833c41c9dfe794ec!2sPWD%20Office!5e0!3m2!1sen!2sin!4v1791996330687!5m2!1sen!2sin',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Near+NH+Office,+Anicut+Road,+PWD+Colony,+Dehri-on-Sone,+Rohtas,+Bihar+821307',
} as const;

export const BRAND_DISCLAIMER =
  '“Doctor” in Doctor Greens is part of our brand name only and does not refer to a medical practitioner or healthcare provider. This product is a dietary supplement and is not intended to diagnose, treat, cure, or prevent any disease. Consult a qualified healthcare professional before starting any new supplement, especially if you are pregnant, nursing, diabetic, or taking prescription medication.';
