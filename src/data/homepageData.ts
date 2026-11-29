/**
 * Centralized Homepage Data for Doctor Greens
 * Sourced strictly in alignment with verified reference information
 * Reference website: https://doctorgreens.in/
 */

export interface FeaturedProductData {
  readonly id: string;
  readonly name: string;
  readonly subtitle: string;
  readonly packSize: string;
  readonly referencePrice: number; // in INR
  readonly priceNotice: string;
  readonly description: string;
  readonly attributes: readonly string[];
  readonly routePath: string;
}

export interface BotanicalTopic {
  readonly title: string;
  readonly category: string;
  readonly summary: string;
}

export interface BrandValueItem {
  readonly title: string;
  readonly description: string;
  readonly detail: string;
}

export const FEATURED_PRODUCT: FeaturedProductData = {
  id: 'moringa-tablets',
  name: 'Moringa Tablets',
  subtitle: 'Plant-Based Botanical Supplement',
  packSize: '60 tablets',
  referencePrice: 299,
  priceNotice: 'Reference listed price; subject to final client confirmation.',
  description:
    'Formulated from dried Moringa Oleifera leaves in a convenient daily tablet format, designed for simple integration into modern wellness routines.',
  attributes: [
    '60 tablets per container',
    'Plant-based whole-leaf botanical formulation',
    'Convenient tablet format',
    'Sourced and formulated in India',
  ],
  routePath: '/product/moringa-tablets',
};

export const BOTANICAL_TOPICS: readonly BotanicalTopic[] = [
  {
    category: 'Botanical Heritage',
    title: 'The Moringa Tree',
    summary:
      'Native to the Indian subcontinent, Moringa Oleifera has been cultivated for centuries and valued across traditional botanical systems for its naturally nutrient-rich foliage.',
  },
  {
    category: 'Leaf Preservation',
    title: 'Mindful Dehydration',
    summary:
      'Ambient shade drying allows harvested Moringa leaves to retain their natural green vibrancy and botanical integrity without exposure to harsh industrial heat.',
  },
  {
    category: 'Daily Integration',
    title: 'Whole-Plant Simplicity',
    summary:
      'Transforming dried leaves into tablet form offers an unadorned, straightforward way to incorporate traditional botanical nutrients into daily living.',
  },
];

export const BRAND_VALUES: readonly BrandValueItem[] = [
  {
    title: 'Thoughtful Wellness',
    description:
      'We believe daily well-being begins with balanced, unhurried choices that respect natural botanical rhythms.',
    detail: 'Simple, unadorned plant nutrition for everyday living.',
  },
  {
    title: 'Botanical Inspiration',
    description:
      'Our formulations center on indigenous Indian plants with rich horticultural traditions and time-tested presence.',
    detail: 'Grounded in indigenous botanical knowledge.',
  },
  {
    title: 'Transparent Information',
    description:
      'We communicate clear, honest details about our products, ingredients, and processes without inflated claims or fabricated metrics.',
    detail: 'Fact-first communication with zero exaggeration.',
  },
  {
    title: 'Quality-Conscious Choices',
    description:
      'From leaf selection to final packaging, we prioritize responsible sourcing and clean formulation standards.',
    detail: 'Crafted with care under controlled operating procedures.',
  },
];

