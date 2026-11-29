import React from 'react';
import { ArrowRight, Building2, Compass, Eye, Heart, Leaf, MapPin, ShieldCheck } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Reveal } from '../components/common/Reveal';
import { BRAND_DATA, BUSINESS_EXTENDED } from '../data/brand';
import { ROUTES } from '../routes/paths';
import { useDocumentTitle } from '../hooks';
import moringaLeavesImg from '../assets/images/moringa-leaves.jpg';

const KEY_FIGURES = [
  { figure: '1000 mg', label: 'Moringa leaf extract per tablet' },
  { figure: '60 tabs', label: 'One-month supply per pack (60 g)' },
  { figure: '100%', label: 'Vegan & plant-based formulation' },
  { figure: '2 / day', label: 'After breakfast & after dinner' },
] as const;

const BRAND_VALUES = [
  {
    icon: Leaf,
    title: 'Nature First',
    description:
      'No synthetic shortcuts—centered on Moringa oleifera leaf extract without artificial colours, flavours, or added preservatives.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality-Minded',
    description:
      'Every product decision prioritizes documented sourcing, clear labelling, and verifiable regulatory standards.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    description:
      'Clear ingredient quantities, honest usage guidance, and open access to business and compliance records.',
  },
  {
    icon: Heart,
    title: 'Accessibility',
    description:
      'Everyday botanical habits should be straightforward and approachable for Indian households.',
  },
] as const;

export const AboutPage: React.FC = () => {
  useDocumentTitle(
    'About Us',
    'Learn about Doctor Greens (Ananya Greein Foods), our Sahjan/Moringa story, mission, values, and key figures.'
  );

  return (
    <div className="flex flex-col w-full bg-cream flex-1">
      {/* Editorial Story Header */}
      <section className="py-12 sm:py-16 bg-cream-surface border-b border-forest/10">
        <Container width="wide">
          <Breadcrumbs items={[{ label: 'About Us' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <span className="font-label text-primary-green text-xs uppercase tracking-widest block mb-3">
                Our Story
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest tracking-tight leading-tight mb-4">
                Simple, Plant-Based Habits Rooted in Indian Tradition
              </h1>
              <p className="font-sans text-base sm:text-lg text-charcoal-muted leading-relaxed mb-4">
                Doctor Greens grew out of a straightforward observation: India has a rich tradition of household plant foods, yet busy daily schedules make it hard to keep up with balanced greens every day.
              </p>
              <p className="font-sans text-sm sm:text-base text-charcoal-muted leading-relaxed m-0">
                Known locally as Sahjan, the Moringa tree has long held a place in Indian kitchens. We packaged Moringa oleifera leaf extract into a clean, pre-measured tablet so daily consistency takes seconds rather than extra prep.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-forest/10 shadow-card bg-white">
                <img
                  src={moringaLeavesImg}
                  alt="Fresh green Moringa oleifera compound leaves"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <p className="text-[11px] text-charcoal-muted mt-2 m-0">
                Photo: Salil Kumar Mukherjee, CC BY-SA 4.0, Wikimedia Commons
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Key Figures */}
      <section className="py-12 sm:py-16 bg-forest text-cream">
        <Container width="wide">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {KEY_FIGURES.map((item) => (
              <div
                key={item.label}
                className="bg-forest-dark/50 border border-forest-light/50 rounded-2xl p-5 sm:p-6 text-center"
              >
                <p className="font-serif text-3xl sm:text-4xl font-bold text-sage mb-1.5 m-0">
                  {item.figure}
                </p>
                <p className="font-sans text-xs sm:text-sm text-cream/85 m-0">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Mission & Values */}
      <section className="py-14 sm:py-20 bg-cream border-b border-forest/10">
        <Container width="wide">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <div className="w-11 h-11 mx-auto mb-4 rounded-xl bg-sage-light text-forest flex items-center justify-center">
                <Compass className="w-5 h-5 text-primary-green" aria-hidden="true" />
              </div>
              <span className="font-label text-primary-green text-xs uppercase tracking-widest block mb-2">
                Our Mission
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest mb-4">
                Built for Lasting Daily Routines
              </h2>
              <p className="font-sans text-base text-charcoal-muted leading-relaxed m-0">
                Our goal is not short-lived trends—it is bringing dependable, plant-based Moringa nutrition to households in a format simple enough to keep up with every day.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {BRAND_VALUES.map((val) => {
                const Icon = val.icon;
                return (
                  <article
                    key={val.title}
                    className="bg-white border border-forest/10 rounded-2xl p-6 shadow-xs"
                  >
                    <div className="w-10 h-10 rounded-lg bg-cream-surface border border-forest/10 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-primary-green" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-forest mb-2">
                      {val.title}
                    </h3>
                    <p className="font-sans text-sm text-charcoal-muted leading-relaxed m-0">
                      {val.description}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* Operating Entity Card */}
            <div className="max-w-3xl mx-auto bg-white border border-forest/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                <div className="bg-cream-surface border border-forest/10 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1.5">
                    <Building2 className="w-4 h-4 text-primary-green shrink-0" aria-hidden="true" />
                    <span>Operating Entity</span>
                  </div>
                  <p className="font-serif text-xl font-bold text-forest m-0">
                    {BRAND_DATA.legalName}
                  </p>
                  <p className="text-xs text-charcoal-muted m-0 mt-1">
                    Proprietor: {BUSINESS_EXTENDED.proprietor}
                  </p>
                </div>

                <div className="bg-cream-surface border border-forest/10 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1.5">
                    <MapPin className="w-4 h-4 text-primary-green shrink-0" aria-hidden="true" />
                    <span>Registered Address</span>
                  </div>
                  <p className="font-sans text-xs sm:text-sm font-medium text-forest m-0 leading-relaxed">
                    {BRAND_DATA.location}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  to={ROUTES.SHOP}
                  variant="primary"
                  size="md"
                  icon={<ArrowRight className="w-4 h-4" />}
                  iconPosition="end"
                >
                  Explore Shop
                </Button>
                <Button to={ROUTES.CERTIFICATIONS} variant="outline" size="md">
                  View Certificates
                </Button>
                <Button to={ROUTES.CONTACT} variant="ghost" size="md">
                  Contact Us
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
};
