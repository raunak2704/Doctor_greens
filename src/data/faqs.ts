export type FaqCategory = 'Product' | 'Orders' | 'Payments' | 'Returns' | 'Privacy';

export interface FaqItem {
  readonly id: string;
  readonly category: FaqCategory;
  readonly question: string;
  readonly answer: string;
}

export const FAQ_CATEGORIES: readonly FaqCategory[] = [
  'Product',
  'Orders',
  'Payments',
  'Returns',
  'Privacy',
];

export const FAQS: readonly FaqItem[] = [
  // Product (6)
  {
    id: 'prod-dosage',
    category: 'Product',
    question: 'How many tablets should I take daily?',
    answer:
      'Take 2 tablets a day: 1 after breakfast and 1 after dinner, with water. Consistent daily use for at least 3 months is recommended.',
  },
  {
    id: 'prod-timeline',
    category: 'Product',
    question: 'How long before I notice a difference?',
    answer:
      'Nutritional supplements work gradually and individual experiences vary. We recommend taking Doctor Greens Moringa Tablets consistently for a minimum of 3 months alongside a balanced diet.',
  },
  {
    id: 'prod-who',
    category: 'Product',
    question: 'Who can take Doctor Greens Moringa Tablets?',
    answer:
      'They are suitable for adults seeking a vegan, gluten-free, and soy-free plant supplement. If you are pregnant, nursing, diabetic, or taking any medication, consult a qualified healthcare professional before use.',
  },
  {
    id: 'prod-ingredients',
    category: 'Product',
    question: 'What is inside each tablet?',
    answer:
      'Each tablet contains 1000mg of Moringa oleifera leaf extract (2000mg per 2-tablet daily serving), with no artificial colours, no artificial flavours, and no added preservatives.',
  },
  {
    id: 'prod-medicine',
    category: 'Product',
    question: 'Is Doctor Greens a medicine?',
    answer:
      'No. Doctor Greens products are dietary supplements, not medicines, and are not intended to diagnose, treat, cure, or prevent any disease.',
  },
  {
    id: 'prod-brand-name',
    category: 'Product',
    question: 'Does “Doctor” mean a doctor makes the product?',
    answer:
      'No. The word “Doctor” is part of our brand name only. Doctor Greens is not a medical organisation, healthcare provider, or licensed medical practitioner.',
  },

  // Orders (5)
  {
    id: 'orders-areas',
    category: 'Orders',
    question: 'Which areas do you deliver to?',
    answer:
      'We deliver to most PIN codes across India. PIN code serviceability is confirmed prior to order dispatch.',
  },
  {
    id: 'orders-time',
    category: 'Orders',
    question: 'How long does delivery take?',
    answer:
      'Estimated delivery timelines are 3 to 5 business days for metro cities, 5 to 7 business days for Tier 2 and Tier 3 cities, and 7 to 10 business days for remote areas and North East India. Public holidays or courier delays may affect transit times.',
  },
  {
    id: 'orders-shipping',
    category: 'Orders',
    question: 'What are the shipping charges?',
    answer:
      'Free delivery on orders above Rs. 499. For orders below Rs. 499, a flat shipping charge applies and is shown at checkout.',
  },
  {
    id: 'orders-cancel',
    category: 'Orders',
    question: 'Can I cancel my order?',
    answer:
      'Yes, orders may be cancelled before dispatch. Please email care@doctorgreens.in or call +91 75201 51551 right away. Once dispatched, the standard return process applies.',
  },
  {
    id: 'orders-failed',
    category: 'Orders',
    question: 'What if my delivery attempt fails?',
    answer:
      'Our courier partner retries delivery within 24 hours. After two failed delivery attempts, the shipment may be returned to us and re-shipping charges will apply.',
  },

  // Payments (2)
  {
    id: 'pay-methods',
    category: 'Payments',
    question: 'Which payment methods are planned for checkout?',
    answer:
      'Online payment is not live yet on this preview site. Once online checkout launches, supported payment options are planned to include UPI (Google Pay, PhonePe, Paytm), credit and debit cards, net banking, and Cash on Delivery on eligible PIN codes.',
  },
  {
    id: 'pay-safety',
    category: 'Payments',
    question: 'How will online payment details be handled?',
    answer:
      'No online payments are collected on this preview site. When live checkout is enabled, payments will be processed through a PCI-DSS compliant payment gateway, and Doctor Greens will not store your card or UPI details.',
  },

  // Returns (3)
  {
    id: 'ret-eligible',
    category: 'Returns',
    question: 'Can I return a product?',
    answer:
      'Yes, returns are accepted within 7 days of delivery if the product arrived damaged, was the wrong item, was expired at delivery, or differed significantly from its description. Email care@doctorgreens.in with your Order ID, reason, and photographs.',
  },
  {
    id: 'ret-nonreturnable',
    category: 'Returns',
    question: 'Which products cannot be returned?',
    answer:
      'Opened, used, or partially consumed products, requests submitted after 7 days of delivery, items bought during clearly marked non-returnable promotional sales, and items damaged due to improper storage or use cannot be returned.',
  },
  {
    id: 'ret-refund',
    category: 'Returns',
    question: 'When will I get my refund?',
    answer:
      'Approved refunds are processed within 5 to 7 business days after we receive and inspect the returned item, credited to the original payment method (or via bank transfer for COD orders).',
  },

  // Privacy (2)
  {
    id: 'priv-sell',
    category: 'Privacy',
    question: 'Do you sell my personal information?',
    answer:
      'No. We never sell, rent, or trade your personal information. Data is shared only with essential service providers such as courier partners or when required by law.',
  },
  {
    id: 'priv-delete',
    category: 'Privacy',
    question: 'How can I request deletion of my data?',
    answer:
      'Please email care@doctorgreens.in and our team will assist with your deletion request, subject to applicable Indian legal and tax retention requirements.',
  },
];
