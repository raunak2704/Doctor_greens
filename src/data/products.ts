import { ROUTES } from '../routes/paths';
import moringaTablets1 from '../assets/images/moringa-tablets-1.jpg';
import moringaTablets2 from '../assets/images/moringa-tablets-2.jpg';
import moringaTablets3 from '../assets/images/moringa-tablets-3.jpg';
import moringaTablets4 from '../assets/images/moringa-tablets-4.jpg';
import moringaTablets5 from '../assets/images/moringa-tablets-5.jpg';

export interface ProductGalleryImage {
  readonly src: string;
  readonly alt: string;
  readonly label: string;
}

export interface ProductLabelSections {
  readonly ingredients: string;
  readonly howToUse: string;
  readonly storage: string;
}

export interface ProductData {
  readonly id: string;
  readonly name: string;
  readonly shortName: string;
  readonly subtitle: string;
  readonly packSize: string;
  readonly strength: string;
  readonly dailyDose: string;
  readonly netWeight: string;
  readonly supplyDuration: string;
  readonly suggestedUse: string;
  readonly referencePrice: number; // in INR
  readonly priceLabel: string;
  readonly priceNotice: string;
  readonly description: string;
  readonly attributes: readonly string[];
  readonly freeFrom: readonly string[];
  readonly suitableFor: string;
  readonly routePath: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly gallery: readonly ProductGalleryImage[];
  readonly labelSections: ProductLabelSections;
}

export const PRODUCTS: readonly ProductData[] = [
  {
    id: 'moringa-tablets',
    name: 'Doctor Greens Moringa Tablets',
    shortName: 'Moringa Tablets',
    subtitle: 'Moringa oleifera (Sahjan) Leaf Extract · 60 Tablets',
    packSize: '60 tablets',
    strength: '1000mg per tablet',
    dailyDose: '2 tablets per day (2000mg)',
    netWeight: '60 g (60 tablets × 1 g each)',
    supplyDuration: '1 month supply',
    suggestedUse: '2 tablets per day (1 after breakfast, 1 after dinner, with water)',
    referencePrice: 299,
    priceLabel: 'Rs. 299',
    priceNotice: 'Preview - product details to be confirmed',
    description:
      'Doctor Greens Moringa Tablets bring everyday Moringa oleifera (Sahjan) nutrition into a clean, convenient tablet routine. Each tablet delivers 1000mg of Moringa leaf extract, providing 2000mg per two-tablet daily serving with no artificial colours, flavours, or added preservatives.',
    attributes: [
      '60 tablets per container (1 month supply)',
      '1000mg Moringa oleifera leaf extract per tablet',
      'Net weight: 60 g (60 tablets × 1 g each)',
      'Suggested use: 2 tablets per day (1 after breakfast, 1 after dinner, with water)',
      'Plant-based, vegan, gluten-free, and soy-free',
    ],
    freeFrom: [
      'Artificial colours',
      'Artificial flavours',
      'Added preservatives',
      'Gluten',
      'Soy',
    ],
    suitableFor:
      'Suitable for adults looking to add plant-based Moringa nutrition to a balanced daily routine. Consult a healthcare professional if pregnant, nursing, diabetic, or taking medication.',
    routePath: ROUTES.PRODUCT_MORINGA,
    image: moringaTablets1,
    imageAlt: 'Doctor Greens Moringa Tablets bottle (60 tablets)',
    gallery: [
      {
        src: moringaTablets1,
        alt: 'Doctor Greens Moringa Tablets 60-tablet bottle with Moringa leaves and tablets',
        label: 'Product Bottle',
      },
      {
        src: moringaTablets2,
        alt: 'Doctor Greens Moringa Tablets uses, key attributes, dosage and product highlights',
        label: 'Uses & How to Use',
      },
      {
        src: moringaTablets3,
        alt: 'Doctor Greens Moringa Tablets routine and botanical overview',
        label: 'Daily Routine',
      },
      {
        src: moringaTablets4,
        alt: 'Doctor Greens Moringa Tablets botanical overview card',
        label: 'Botanical Card',
      },
      {
        src: moringaTablets5,
        alt: 'Doctor Greens Moringa Tablets bilingual overview card',
        label: 'Overview Sheet',
      },
    ],
    labelSections: {
      ingredients: 'Moringa oleifera leaf extract — 1000mg per tablet (2000mg per 2-tablet serving).',
      howToUse:
        'Take 2 tablets per day (1 after breakfast, 1 after dinner, with water). Consistent daily use for at least 3 months is recommended.',
      storage: 'Store in a cool, dry place away from direct sunlight. Keep out of reach of children.',
    },
  },
] as const;

export const MORINGA_TABLETS_PRODUCT: ProductData = PRODUCTS[0];

export function getProductById(id: string): ProductData | undefined {
  return PRODUCTS.find((product) => product.id === id);
}
