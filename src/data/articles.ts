import type { ArticleCoverKey } from '../components/benefits/BenefitsIllustrations';

export interface ArticleSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
}

export interface ArticleData {
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly date: string;
  readonly readTime: string;
  readonly excerpt: string;
  readonly coverKey: ArticleCoverKey;
  readonly sections: readonly ArticleSection[];
  readonly disclaimer: string;
}

export const ARTICLES: readonly ArticleData[] = [
  {
    slug: 'what-is-moringa',
    title: "What Is Moringa? India's Traditional Botanical, Explained",
    category: 'Botanical Heritage',
    date: 'October 20, 2026',
    readTime: '2 min read',
    excerpt:
      'Known locally as Sahjan, Moringa oleifera has long been part of Indian kitchens and agricultural traditions. Explore its background and practical everyday formats.',
    coverKey: 'what-is-moringa',
    sections: [
      {
        heading: 'A Tree Rooted in Indian Food Culture',
        paragraphs: [
          'Moringa oleifera—widely recognized across Indian households as Sahjan or the drumstick tree—is a resilient, fast-growing tree native to the Indian subcontinent. For generations, families have cooked its pods in curries and prepared its tender green leaves as seasonal greens.',
          'Rather than being a new import, Moringa belongs to regional cooking and everyday household food traditions that value whole plant ingredients.',
        ],
      },
      {
        heading: 'What Studies Examine in Moringa Leaves',
        paragraphs: [
          'Botanical and food-composition literature studies Moringa leaves as a plant source of macronutrients and micronutrients, though exact levels vary with soil, climate, harvest timing, and drying:',
        ],
        bullets: [
          'Plant protein and dietary fibre',
          'Vitamins such as Vitamin A, Vitamin C, and Vitamin E',
          'Dietary minerals including calcium, iron, potassium, and magnesium',
          'Naturally occurring plant polyphenols such as quercetin and chlorogenic acid',
        ],
      },
      {
        heading: 'Everyday Ways People Include Moringa',
        paragraphs: [
          'Fresh Moringa leaves are not always easy to source year-round in busy urban routines. People commonly include Moringa in everyday diets through:',
        ],
        bullets: [
          'Cooking fresh pods and leaves in regional dishes and dals',
          'Stirring dried leaf powder into warm water, smoothies, or soups',
          'Steeping dried leaves as a mild herbal infusion',
          'Taking pre-measured Moringa leaf tablets with water after meals',
        ],
      },
    ],
    disclaimer:
      'Educational information only. Moringa is a food-based botanical ingredient and is not intended to diagnose, treat, cure, or prevent any disease.',
  },
  {
    slug: 'signs-of-nutrient-gaps',
    title: 'Everyday Clues Your Diet May Be Missing Key Nutrients',
    category: 'Daily Nutrition',
    date: 'October 20, 2026',
    readTime: '3 min read',
    excerpt:
      'Busy schedules and repetitive meals can leave quiet gaps in daily vitamin and mineral intake. Learn what common signals to discuss with a qualified professional.',
    coverKey: 'signs-of-nutrient-gaps',
    sections: [
      {
        heading: 'Why Modern Diets Can Fall Short',
        paragraphs: [
          'Even when calorie intake is adequate, skipped meals, repetitive menus, and heavy reliance on refined foods can leave gaps in micronutrients. Reviewing everyday dietary patterns with a qualified clinician helps identify what your meals may lack.',
        ],
      },
      {
        heading: 'Common Dietary Clues & Whole-Food Sources',
        paragraphs: [
          'Nutrition guidance notes several everyday signs that can sometimes accompany low intake of specific dietary nutrients—only a healthcare professional can evaluate actual causes:',
        ],
        bullets: [
          'Persistent Daytime Tiredness: Often discussed alongside low dietary iron, B-vitamins, or magnesium. Whole-food sources include spinach, lentils, nuts, seeds, and dairy.',
          'Excessive Hair Shedding: Dietary protein, iron, and zinc contribute to normal hair structure. Helpful foods include chickpeas, almonds, pumpkin seeds, and legumes.',
          'Brittle or Peeling Nails: Inadequate biotin, iron, or zinc intake can accompany nail fragility. Whole grains, peanuts, and sunflower seeds help round out meals.',
          'Dry Skin and Chapped Lips: Low intake of Vitamin A, B-complex vitamins, and dietary fats can affect skin hydration. Carrots, sweet potatoes, walnuts, and flaxseeds contribute helpful nutrients.',
          'Occasional Muscle Cramps: Low potassium, magnesium, or calcium in meals may play a role. Bananas, coconut water, yogurt, and leafy greens provide these minerals.',
          'Slow Tissue Recovery: Vitamin C, zinc, and dietary protein are building blocks in normal tissue maintenance. Guava, citrus, bell peppers, and lentils are practical staples.',
          'Recurring Seasonal Run-Down Feelings: Discuss recurring fatigue or frequent colds with a doctor, while maintaining balanced meals containing Vitamin C, Vitamin D, zinc, and protein.',
        ],
      },
      {
        heading: 'Practical Habits for Balanced Meals',
        paragraphs: [
          'Build daily meals around seasonal vegetables, pulses, fruits, nuts, and adequate hydration. Moderate morning sunlight supports Vitamin D levels, and any targeted supplement should be reviewed with a qualified physician.',
        ],
      },
    ],
    disclaimer:
      'For general informational reading only. Persistent fatigue or physical symptoms should always be evaluated by a qualified healthcare professional.',
  },
  {
    slug: 'moringa-vs-multivitamins',
    title: 'Moringa vs. Multivitamins — Comparing Everyday Options',
    category: 'Moringa Nutrition',
    date: 'October 17, 2026',
    readTime: '4 min read',
    excerpt:
      'Whole-plant Moringa and formulated multivitamins serve different roles in daily nutrition. Compare their sources, composition, and practical considerations.',
    coverKey: 'moringa-vs-multivitamins',
    sections: [
      {
        heading: 'Two Different Approaches to Daily Nutrition',
        paragraphs: [
          'When choosing an everyday addition to meals, people often compare plant-based foods like Moringa oleifera with formulated multivitamin tablets. Neither universally replaces the other—they serve different practical purposes.',
        ],
      },
      {
        heading: 'Whole-Plant Moringa at a Glance',
        paragraphs: [
          'Moringa is a plant-derived botanical source. Dried Moringa leaves contain naturally occurring plant protein, fibre, vitamins, minerals, and plant compounds such as quercetin and chlorogenic acid in a natural food matrix.',
          'Because it comes from agricultural harvests, exact micronutrient quantities vary naturally with soil, season, and processing.',
        ],
      },
      {
        heading: 'Formulated Multivitamins at a Glance',
        paragraphs: [
          'Multivitamins are manufactured blends combining standardized, measured amounts of isolated vitamins (such as A, B-complex, C, D, E, K) and minerals (such as zinc, calcium, magnesium, and sometimes iron).',
          'Because each tablet delivers a calibrated dose, clinicians commonly recommend targeted multivitamins when blood tests identify a specific deficiency or during life stages with defined nutritional requirements.',
        ],
      },
      {
        heading: 'Practical Choosing & Safety Precautions',
        paragraphs: [
          'If your meals are varied and you want a straightforward plant-based botanical addition, Moringa tablets offer convenience. If a doctor has diagnosed a vitamin or mineral deficiency, a standardized multivitamin prescribed or recommended by your clinician provides known measured doses.',
          'Caution: Combining Moringa with high-dose multivitamins can raise total intake of nutrients such as Vitamin A or iron, and Moringa may interact with diabetes or other regular medications. Always consult your physician before combining supplements.',
        ],
      },
    ],
    disclaimer:
      'Informational overview only; does not constitute medical advice. Consult a qualified healthcare professional before starting or combining supplements.',
  },
] as const;

export function getArticleBySlug(slug: string): ArticleData | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
