import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  Info,
  ShieldAlert,
} from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/common/Reveal';
import {
  ArticleSvgCover,
  InteractiveLeafDiagram,
  MoonSvg,
  SunriseSvg,
  TabletSvg,
  type LeafHotspot,
} from '../components/benefits/BenefitsIllustrations';
import { ARTICLES } from '../data/articles';
import { MORINGA_TABLETS_PRODUCT } from '../data/products';
import { formatINR } from '../utils/formatters';
import { ROUTES } from '../routes/paths';
import { useDocumentTitle } from '../hooks';
import moringaLeavesImg from '../assets/images/moringa-leaves.jpg';

const JUMP_LINKS = [
  { href: '#meet-the-leaf', label: 'Meet the leaf' },
  { href: '#what-it-contains', label: 'What it contains' },
  { href: '#what-research-says', label: 'What research says' },
  { href: '#your-day', label: 'Your day' },
  { href: '#before-you-start', label: 'Before you start' },
  { href: '#common-questions', label: 'Common questions' },
  { href: '#sources', label: 'Sources' },
  { href: '#reading-corner', label: 'Reading corner' },
] as const;

const LEAF_POINTS: readonly LeafHotspot[] = [
  {
    id: 'kitchens',
    num: '01',
    label: 'Sahjan in Indian kitchens',
    summary: 'A familiar culinary tree long before it became a supplement.',
    detail:
      'Across Indian homes, Moringa oleifera is known as Sahjan or the drumstick tree. Families have cooked its tender pods in dals and curries and used its fresh green leaves as seasonal greens for generations.',
    xPct: 14,
    yPct: 84,
  },
  {
    id: 'leaf',
    num: '02',
    label: 'The leaf',
    summary: 'Small compound leaflets studied as a concentrated leafy green.',
    detail:
      'Unlike the woody drumstick pod, the delicate green leaflets are the part dried and studied for everyday botanical nutrition. Fresh leaves spoil quickly after harvest, so drying helps preserve them cleanly.',
    xPct: 12,
    yPct: 24,
  },
  {
    id: 'extract',
    num: '03',
    label: 'From leaf to extract',
    summary: 'Cleaned, dried, and prepared into consistent leaf extract.',
    detail:
      'Once harvested, Moringa leaves are cleaned, dried, and processed into concentrated leaf extract. Composition naturally shifts with soil, rainfall, harvest stage, and drying temperature.',
    xPct: 87,
    yPct: 20,
  },
  {
    id: 'tablet',
    num: '04',
    label: 'The tablet',
    summary: 'Pre-measured 1000mg tablets without messy mixing.',
    detail:
      'Compressing Moringa leaf extract into a 1000mg tablet gives you a straightforward morning-and-evening routine with water—without artificial colours, flavours, or added preservatives.',
    xPct: 88,
    yPct: 84,
  },
];

const CONTAINED_GROUPS = [
  {
    title: 'Plant Protein',
    note: 'Leaves supply plant-derived amino acids as part of their dry matter.',
  },
  {
    title: 'Vitamins',
    note: 'Studied for naturally occurring vitamins including A, C, and E.',
  },
  {
    title: 'Minerals',
    note: 'Botanical analyses examine calcium, iron, potassium, and magnesium.',
  },
  {
    title: 'Antioxidant Plant Compounds',
    note: 'Contains leaf polyphenols such as quercetin and chlorogenic acid.',
  },
] as const;

const EVIDENCE_STAGES = [
  {
    scaleLabel: 'Tradition',
    heading: 'Traditional use',
    status: 'reached',
    body: 'Long part of Indian food—cooked across regional households as Sahjan pods and leafy greens for generations.',
  },
  {
    scaleLabel: 'Early signals',
    heading: 'Early research',
    status: 'in_progress',
    body: 'Lab, animal, and small human studies have examined Moringa extracts, and more rigorous human research is still needed.',
  },
  {
    scaleLabel: 'Proven',
    heading: 'Not established',
    status: 'unproven',
    body: 'A 2025 meta-analysis of 9 trials found no consistent heart or metabolic benefit and rated the certainty very low.',
  },
] as const;

const COMMON_QUESTIONS = [
  {
    id: 'q-replace',
    q: 'Does Moringa replace a balanced diet or prescribed medicine?',
    a: 'No. Doctor Greens Moringa Tablets are a plant-based dietary supplement meant to sit alongside balanced meals. They do not replace regular food or any prescribed medication.',
  },
  {
    id: 'q-prove',
    q: 'Is Moringa proven to treat blood sugar, blood pressure, or cholesterol?',
    a: 'No. Current clinical evidence has not established consistent heart or metabolic benefits in humans, and a 2025 meta-analysis of 9 trials rated the certainty of evidence as very low.',
  },
  {
    id: 'q-vary',
    q: 'Why do different Moringa products vary?',
    a: 'Because Moringa is an agricultural plant, natural nutrient levels vary with soil, climate, harvest timing, and how leaves are dried or extracted.',
  },
  {
    id: 'q-bottle',
    q: 'How long does one bottle last at the suggested routine?',
    a: 'Each bottle holds 60 tablets. At the suggested routine of 2 tablets per day (1 after breakfast and 1 after dinner), one bottle covers a 30-day supply.',
  },
  {
    id: 'q-doctor',
    q: 'Who should check with a doctor before taking it?',
    a: 'Anyone who is pregnant or breastfeeding, managing diabetes, or taking regular prescription medicines should consult a doctor first before starting Moringa.',
  },
] as const;

export const BenefitsPage: React.FC = () => {
  useDocumentTitle(
    'The Honest Moringa Guide — Benefits & Evidence',
    'Know your Moringa: interactive botanical guide, what Moringa leaves contain, honest research certainty, daily routine, cautions, and references.'
  );

  const [activeLeafId, setActiveLeafId] = useState<string>(LEAF_POINTS[0].id);
  const [openQuestionId, setOpenQuestionId] = useState<string | null>(COMMON_QUESTIONS[0].id);

  const activePoint = LEAF_POINTS.find((p) => p.id === activeLeafId) ?? LEAF_POINTS[0];
  const product = MORINGA_TABLETS_PRODUCT;

  return (
    <div className="flex flex-col w-full bg-cream flex-1">
      {/* 1. HERO — Full-width tall photo with forest overlay & cream headline */}
      <section
        id="guide-hero"
        className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex flex-col justify-between bg-forest-dark text-cream overflow-hidden"
      >
        <img
          src={moringaLeavesImg}
          alt="Fresh green Moringa oleifera compound leaves"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-forest-dark/94 via-forest/84 to-forest/62"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-transparent to-forest-dark/45"
        />

        <Container width="wide" className="relative z-10 pt-10 pb-8 sm:pt-14 sm:pb-12 flex-1 flex flex-col justify-between">
          <div>
            <nav aria-label="Breadcrumb" className="mb-8 sm:mb-10">
              <ol className="flex flex-wrap items-center gap-1.5 text-[13px] sm:text-sm text-cream/85 list-none p-0 m-0">
                <li>
                  <Link to={ROUTES.HOME} className="hover:text-sage transition-colors font-medium">
                    Home
                  </Link>
                </li>
                <li className="inline-flex items-center gap-1.5 min-w-0">
                  <ChevronRight className="w-4 h-4 text-sage/80 shrink-0" aria-hidden="true" />
                  <span className="text-sage font-semibold truncate" aria-current="page">
                    The Honest Moringa Guide
                  </span>
                </li>
              </ol>
            </nav>

            <div className="max-w-3xl">
              <span className="font-label text-sage text-[13px] sm:text-sm uppercase tracking-widest block mb-4">
                The Honest Moringa Guide
              </span>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-cream tracking-tight leading-[1.04] mb-6">
                Know your Moringa
              </h1>
              <p className="font-sans text-base sm:text-xl text-cream/92 leading-relaxed mb-8 max-w-2xl">
                A plain-spoken guide to <em>Moringa oleifera</em>—where it comes from in Indian kitchens, what studies actually show, how to fit it into your day, and when to speak with a doctor first.
              </p>

              {/* Jump Links */}
              <nav aria-label="Guide sections" className="flex flex-wrap gap-2.5">
                {JUMP_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center px-4 py-2 rounded-full bg-forest-dark/65 border border-cream/30 text-[13px] font-semibold text-cream hover:bg-sage hover:text-forest hover:border-sage backdrop-blur-xs transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          <p className="font-sans text-[13px] text-cream/80 mt-10 sm:mt-12 sm:text-right m-0">
            Photo: Salil Kumar Mukherjee, CC BY-SA 4.0, Wikimedia Commons
          </p>
        </Container>
      </section>

      {/* 2. MEET THE LEAF */}
      <section id="meet-the-leaf" className="py-20 sm:py-24 lg:py-28 bg-cream border-b border-forest/12">
        <Container width="wide">
          <Reveal>
            <div className="max-w-2xl mb-12 sm:mb-14">
              <span className="font-label text-primary-green text-[13px] uppercase tracking-widest block mb-2.5">
                Botanical Explorer
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-forest tracking-tight mb-4">
                Meet the leaf
              </h2>
              <p className="font-sans text-base sm:text-lg text-charcoal-muted leading-relaxed m-0">
                Select any numbered point on the Moringa compound leaf—by tap, click, or keyboard—to follow its path from Indian kitchens to a tablet.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-7">
                <InteractiveLeafDiagram
                  points={LEAF_POINTS}
                  activeId={activeLeafId}
                  onSelect={setActiveLeafId}
                />
              </div>

              <div className="lg:col-span-5 flex flex-col gap-8">
                {/* Accessible step tabs synchronized with SVG hotspots */}
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 border-t border-forest/15 divide-y divide-forest/15"
                  role="group"
                  aria-label="Leaf stages"
                >
                  {LEAF_POINTS.map((pt) => {
                    const isSelected = pt.id === activeLeafId;
                    return (
                      <button
                        key={pt.id}
                        type="button"
                        onClick={() => setActiveLeafId(pt.id)}
                        aria-pressed={isSelected}
                        className={`text-left px-4 py-3.5 text-base font-semibold transition-colors cursor-pointer flex items-baseline gap-3 border-l-2 ${
                          isSelected
                            ? 'bg-sage-light/65 text-forest border-l-forest'
                            : 'bg-transparent text-charcoal-muted border-l-transparent hover:bg-cream-surface hover:text-forest'
                        }`}
                      >
                        <span
                          className={`font-mono text-[13px] font-bold shrink-0 ${
                            isSelected ? 'text-primary-green' : 'text-charcoal-light'
                          }`}
                        >
                          {pt.num}
                        </span>
                        <span>{pt.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Open editorial panel with hairline left rule */}
                <div aria-live="polite" className="border-l-2 border-primary-green pl-6 py-1">
                  <span className="font-serif text-5xl sm:text-6xl font-bold text-sage-dark leading-none block mb-3">
                    {activePoint.num}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest mb-2">
                    {activePoint.label}
                  </h3>
                  <p className="font-sans text-base font-semibold text-primary-green mb-3">
                    {activePoint.summary}
                  </p>
                  <p className="font-sans text-base sm:text-[17px] text-charcoal-muted leading-relaxed m-0">
                    {activePoint.detail}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 3. WHAT THE LEAF CONTAINS — Full-width dark forest typographic layout */}
      <section id="what-it-contains" className="py-20 sm:py-24 lg:py-28 bg-forest text-cream">
        <Container width="wide">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <span className="font-label text-sage text-[13px] uppercase tracking-widest block mb-3">
                  Leaf Composition
                </span>
                <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
                  What the leaf contains
                </h2>
                <p className="font-sans text-base sm:text-lg text-cream/85 leading-relaxed mb-6">
                  Moringa leaves are studied as a plant source of protein, vitamins, minerals, and antioxidant plant compounds. Natural composition varies widely with soil, growing conditions, harvest timing, and drying or extraction methods.
                </p>
                <p className="font-sans text-base font-semibold text-sage border-l-2 border-sage pl-4 py-1 m-0">
                  This describes the leaf in general, not the measured content of our tablet.
                </p>
              </div>

              <div className="lg:col-span-7 divide-y divide-forest-light/70 border-y border-forest-light/70">
                {CONTAINED_GROUPS.map((group, idx) => (
                  <div
                    key={group.title}
                    className="py-6 sm:py-7 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 sm:gap-8"
                  >
                    <div className="flex items-baseline gap-4 shrink-0">
                      <span className="font-mono text-[13px] text-sage">0{idx + 1}</span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white m-0">
                        {group.title}
                      </h3>
                    </div>
                    <p className="font-sans text-base text-cream/85 sm:text-right max-w-lg leading-relaxed m-0">
                      {group.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 4. WHAT RESEARCH SAYS — Unified Horizontal Evidence Scale */}
      <section id="what-research-says" className="py-20 sm:py-24 lg:py-28 bg-cream-surface border-b border-forest/12">
        <Container width="wide">
          <Reveal>
            <div className="max-w-3xl mb-10 sm:mb-12">
              <span className="font-label text-primary-green text-[13px] uppercase tracking-widest block mb-2.5">
                Evidence Meter
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-forest tracking-tight mb-4">
                What research says
              </h2>
              <p className="font-sans text-base sm:text-lg text-charcoal-muted leading-relaxed mb-5">
                Separating culinary heritage from preliminary lab work and what human clinical trials actually support today.
              </p>
              <p className="font-sans text-base font-semibold text-forest border-l-2 border-forest pl-4 py-1 m-0">
                Clinical benefit in humans is not established.
              </p>
            </div>

            {/* Single Unified Horizontal Scale: Tradition -> Early signals -> Proven */}
            <div className="mb-10 max-w-4xl" aria-label="Evidence scale from Tradition to Proven">
              <div className="relative grid grid-cols-3 items-start text-center">
                {/* Base horizontal track aligned exactly center-to-center between col 1 and col 3 */}
                <div
                  aria-hidden="true"
                  className="absolute left-[16.67%] right-[16.67%] top-3.5 h-1 bg-forest/15 rounded-full"
                />
                {/* Filled portion reaching up to Early signals (center of col 2) */}
                <div
                  aria-hidden="true"
                  className="absolute left-[16.67%] w-[33.33%] top-3.5 h-1 bg-gradient-to-r from-sage-dark to-primary-green rounded-full"
                />

                {EVIDENCE_STAGES.map((stage) => {
                  const isUnproven = stage.status === 'unproven';
                  return (
                    <div key={stage.scaleLabel} className="relative z-10 flex flex-col items-center gap-2.5 px-1">
                      <span
                        aria-hidden="true"
                        className={`w-7 h-7 rounded-full border-2 flex items-center justify-center ${
                          stage.status === 'reached'
                            ? 'bg-forest border-forest'
                            : stage.status === 'in_progress'
                              ? 'bg-primary-green border-cream-surface ring-2 ring-primary-green/35'
                              : 'bg-cream-surface border-charcoal-light border-dashed'
                        }`}
                      >
                        {!isUnproven && <span className="w-2 h-2 rounded-full bg-cream" />}
                      </span>
                      <span
                        className={`text-[13px] sm:text-sm font-semibold leading-snug ${
                          stage.status === 'reached'
                            ? 'text-forest'
                            : stage.status === 'in_progress'
                              ? 'text-primary-green'
                              : 'text-charcoal-muted'
                        }`}
                      >
                        {isUnproven ? 'Proven (not established)' : stage.scaleLabel}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Three typographic breakdown columns separated by hairlines (no card boxes) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 border-y border-forest/15 divide-y lg:divide-y-0 lg:divide-x divide-forest/15">
              {EVIDENCE_STAGES.map((col) => (
                <article key={col.heading} className="py-7 lg:py-8 lg:px-8 first:lg:pl-0 last:lg:pr-0">
                  <span className="font-label text-[13px] text-primary-green uppercase tracking-wider block mb-2">
                    {col.scaleLabel}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest mb-3">
                    {col.heading}
                  </h3>
                  <p className="font-sans text-base text-charcoal-muted leading-relaxed m-0">
                    {col.body}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 5. YOUR DAY WITH MORINGA — Horizontal timeline on desktop, vertical on mobile */}
      <section id="your-day" className="py-20 sm:py-24 lg:py-28 bg-cream border-b border-forest/12">
        <Container width="standard">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 sm:mb-14">
              <div>
                <span className="font-label text-primary-green text-[13px] uppercase tracking-widest block mb-2.5">
                  Daily Routine
                </span>
                <h2 className="font-serif text-4xl sm:text-5xl font-bold text-forest tracking-tight m-0">
                  Your day with Moringa
                </h2>
              </div>
              <p className="font-sans text-base sm:text-lg text-charcoal-muted max-w-md leading-relaxed m-0">
                Keep it simple and predictable alongside regular meals and water.
              </p>
            </div>

            <ol className="relative grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 list-none p-0 m-0">
              {/* Desktop horizontal sunrise-to-night gradient connector line */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-8 left-[calc(16.67%)] right-[calc(16.67%)] h-0.5 bg-gradient-to-r from-[#C88A1E]/75 via-primary-green to-forest"
              />
              {/* Mobile vertical sunrise-to-night gradient connector line */}
              <div
                aria-hidden="true"
                className="md:hidden absolute top-8 bottom-8 left-7 w-0.5 bg-gradient-to-b from-[#C88A1E]/75 via-primary-green to-forest"
              />

              {/* Stop 1: Morning */}
              <li className="relative flex md:flex-col items-start md:items-center md:text-center gap-5 md:gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#FBF3E0] border-2 border-[#C88A1E]/60 flex items-center justify-center shrink-0 relative z-10 shadow-xs">
                  <SunriseSvg className="w-8 h-8" />
                </div>
                <div className="pt-0.5 md:pt-2 max-w-xs">
                  <span className="font-mono text-[13px] text-primary-green font-semibold uppercase tracking-wider block mb-1.5">
                    Morning
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-forest mb-2">
                    1 tablet after breakfast
                  </h3>
                  <p className="font-sans text-base text-charcoal-muted leading-relaxed m-0">
                    Take with a glass of water after your morning meal.
                  </p>
                </div>
              </li>

              {/* Stop 2: Evening */}
              <li className="relative flex md:flex-col items-start md:items-center md:text-center gap-5 md:gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-sage-light border-2 border-primary-green/70 flex items-center justify-center shrink-0 relative z-10 shadow-xs">
                  <MoonSvg className="w-8 h-8" />
                </div>
                <div className="pt-0.5 md:pt-2 max-w-xs">
                  <span className="font-mono text-[13px] text-primary-green font-semibold uppercase tracking-wider block mb-1.5">
                    Evening
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-forest mb-2">
                    1 tablet after dinner
                  </h3>
                  <p className="font-sans text-base text-charcoal-muted leading-relaxed m-0">
                    Take with water after dinner to complete the 2-tablet routine.
                  </p>
                </div>
              </li>

              {/* Stop 3: Night / Daily Baseline */}
              <li className="relative flex md:flex-col items-start md:items-center md:text-center gap-5 md:gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-forest border-2 border-forest flex items-center justify-center shrink-0 relative z-10 shadow-xs">
                  <TabletSvg className="w-8 h-8" />
                </div>
                <div className="pt-0.5 md:pt-2 max-w-xs">
                  <span className="font-mono text-[13px] text-forest font-semibold uppercase tracking-wider block mb-1.5">
                    Remember
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-forest mb-2">
                    Food &amp; Medicine First
                  </h3>
                  <p className="font-sans text-base text-charcoal-muted leading-relaxed m-0">
                    Moringa tablets do not replace balanced meals or prescribed medicine.
                  </p>
                </div>
              </li>
            </ol>
          </Reveal>
        </Container>
      </section>

      {/* 6. BEFORE YOU START — Calm editorial caution band */}
      <section id="before-you-start" className="py-18 sm:py-22 bg-[#F7F1E8] border-b border-forest/12">
        <Container width="standard">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start border-l-4 border-[#9B2C2C]/65 pl-6 sm:pl-8">
              <div className="lg:col-span-4">
                <div className="inline-flex items-center gap-2 text-[#9B2C2C] text-[13px] font-semibold uppercase tracking-wider mb-2.5">
                  <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Safety Cautions</span>
                </div>
                <h2 className="font-serif text-4xl sm:text-5xl font-bold text-forest mb-3">
                  Before you start
                </h2>
                <p className="font-sans text-base text-charcoal-muted leading-relaxed m-0">
                  Read these precautions before adding Moringa tablets to your routine.
                </p>
              </div>

              <ul className="lg:col-span-8 divide-y divide-[#9B2C2C]/15 border-y border-[#9B2C2C]/15 list-none p-0 m-0">
                <li className="flex items-start gap-3.5 py-5">
                  <AlertTriangle className="w-5 h-5 text-[#9B2C2C] shrink-0 mt-1" aria-hidden="true" />
                  <span className="font-sans text-base sm:text-[17px] text-charcoal leading-relaxed">
                    <strong>Pregnancy &amp; breastfeeding:</strong> Avoid during pregnancy and breastfeeding unless your doctor advises otherwise.
                  </span>
                </li>
                <li className="flex items-start gap-3.5 py-5">
                  <Info className="w-5 h-5 text-primary-green shrink-0 mt-1" aria-hidden="true" />
                  <span className="font-sans text-base sm:text-[17px] text-charcoal leading-relaxed">
                    <strong>Regular medicines:</strong> Ask a doctor before use if you take diabetes or other regular prescription medicines.
                  </span>
                </li>
                <li className="flex items-start gap-3.5 py-5">
                  <ShieldAlert className="w-5 h-5 text-[#9B2C2C] shrink-0 mt-1" aria-hidden="true" />
                  <span className="font-sans text-base sm:text-[17px] text-charcoal leading-relaxed">
                    <strong>Allergic reactions:</strong> Stop taking the tablets and seek medical care if you develop a rash, swelling, or breathing difficulty.
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 7. COMMON QUESTIONS — Open hairline editorial accordion */}
      <section id="common-questions" className="py-20 sm:py-24 bg-cream-surface border-b border-forest/12">
        <Container width="narrow">
          <Reveal>
            <div className="mb-10">
              <span className="font-label text-primary-green text-[13px] uppercase tracking-widest block mb-2.5">
                Straight Answers
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-forest m-0">
                Common questions
              </h2>
            </div>

            <div className="divide-y divide-forest/15 border-y border-forest/15">
              {COMMON_QUESTIONS.map((item) => {
                const isOpen = openQuestionId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenQuestionId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:text-primary-green transition-colors"
                    >
                      <span className="font-serif text-xl sm:text-2xl font-bold text-forest">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-forest shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-6 text-base text-charcoal-muted leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 8. SOURCES */}
      <section id="sources" className="py-14 sm:py-16 bg-cream border-b border-forest/12">
        <Container width="standard">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-primary-green shrink-0" aria-hidden="true" />
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest m-0">
                Sources
              </h2>
            </div>

            <ul className="divide-y divide-forest/12 border-y border-forest/12 list-none p-0 m-0">
              <li className="py-4">
                <a
                  href="https://www.mdpi.com/2072-6643/17/22/3501"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-base font-semibold text-forest hover:text-primary-green underline underline-offset-4"
                >
                  <span>MDPI Nutrients (2025): Moringa Clinical Meta-Analysis</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li className="py-4">
                <a
                  href="https://mskcc.org/cancer-care/herb/moringa-oleifera"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-base font-semibold text-forest hover:text-primary-green underline underline-offset-4"
                >
                  <span>Memorial Sloan Kettering: Moringa oleifera Herb Monograph</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li className="py-4">
                <a
                  href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12003216/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-base font-semibold text-forest hover:text-primary-green underline underline-offset-4"
                >
                  <span>Food Science &amp; Nutrition (2025): Moringa oleifera Nutrient &amp; Phytochemical Review (PMC12003216)</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </Container>
      </section>

      {/* 9. READING CORNER — Compact Numbered List with SVG Covers */}
      <section id="reading-corner" className="py-20 sm:py-24 bg-cream-surface border-b border-forest/12">
        <Container width="standard">
          <Reveal>
            <div className="mb-10">
              <span className="font-label text-primary-green text-[13px] uppercase tracking-widest block mb-2.5">
                Reading Corner
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-forest mb-3">
                Three short guides to explore further
              </h2>
              <p className="font-sans text-base sm:text-lg text-charcoal-muted leading-relaxed m-0">
                Longer reads on botanical background, diet gaps, and how whole-plant Moringa compares with multivitamins.
              </p>
            </div>

            <ol className="divide-y divide-forest/15 border-y border-forest/15 list-none p-0 m-0">
              {ARTICLES.map((article, idx) => (
                <li key={article.slug} className="py-6 sm:py-7">
                  <Link
                    to={`/benefits/${article.slug}`}
                    className="group grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center"
                  >
                    <div className="sm:col-span-1 flex items-center gap-3">
                      <span className="font-serif text-3xl sm:text-4xl font-bold text-sage-dark group-hover:text-forest transition-colors">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="sm:col-span-2 w-32 sm:w-full max-w-[144px]">
                      <ArticleSvgCover
                        coverKey={article.coverKey}
                        className="w-full h-auto rounded-xl"
                      />
                    </div>

                    <div className="sm:col-span-7 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5 text-[13px] text-primary-green font-semibold mb-1.5">
                        <span>{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-charcoal-muted font-normal">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          {article.readTime}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-[1.7rem] font-bold text-forest group-hover:text-primary-green transition-colors mb-1.5">
                        {article.title}
                      </h3>
                      <p className="font-sans text-base text-charcoal-muted m-0 line-clamp-2 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="sm:col-span-2 flex sm:justify-end">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest group-hover:translate-x-1 transition-transform">
                        <span>Read guide</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      {/* 10. CLOSING CTA TO PRODUCT WITH BOTTLE PHOTO — Alternating warm cream band above forest footer */}
      <section id="guide-cta" className="py-20 sm:py-24 bg-cream">
        <Container width="wide">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center max-w-5xl mx-auto">
              <div className="md:col-span-5">
                <div className="aspect-square max-w-[380px] mx-auto rounded-2xl overflow-hidden bg-cream-surface">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <div className="md:col-span-7 flex flex-col items-start">
                <span className="font-label text-primary-green text-[13px] uppercase tracking-widest mb-2.5">
                  Doctor Greens
                </span>
                <h2 className="font-serif text-4xl sm:text-5xl font-bold text-forest mb-4">
                  {product.name}
                </h2>
                <p className="font-sans text-base sm:text-lg text-charcoal-muted leading-relaxed mb-6">
                  {product.packSize} ({product.strength}) · {product.suggestedUse}.
                </p>
                <p className="font-serif text-3xl sm:text-4xl font-bold text-forest mb-7">
                  {formatINR(product.referencePrice)}
                </p>

                <div className="flex flex-wrap gap-3.5 w-full sm:w-auto">
                  <Button
                    to={product.routePath}
                    variant="primary"
                    size="lg"
                    icon={<ArrowRight className="w-4 h-4" />}
                    iconPosition="end"
                    className="w-full sm:w-auto"
                  >
                    View Product Details
                  </Button>
                  <Button
                    to={ROUTES.SHOP}
                    variant="outline"
                    size="lg"
                    className="text-forest border-forest/30 hover:bg-forest hover:text-white w-full sm:w-auto"
                  >
                    Explore Shop
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
};
