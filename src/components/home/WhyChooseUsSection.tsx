import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Container } from '../ui/Container';
import { ROUTES } from '../../routes/paths';
import { useSupportsHoverTilt } from '../../hooks';
import moringaLeavesImg from '../../assets/images/moringa-leaves.jpg';

interface ReasonItem {
  readonly num: string;
  readonly title: string;
  readonly fact: string;
  readonly sentence: string;
  readonly link?: {
    readonly to: string;
    readonly label: string;
  };
}

const REASONS: readonly ReasonItem[] = [
  {
    num: '01',
    title: 'Moringa from Indian tradition',
    fact: 'Sahjan',
    sentence:
      'Moringa oleifera has held an everyday culinary place across Indian kitchens for generations.',
  },
  {
    num: '02',
    title: 'No artificial colours or flavours, no added preservatives',
    fact: '0 added preservatives',
    sentence:
      'Each tablet focuses cleanly on Moringa leaf extract without artificial colours, flavours, or preservatives.',
  },
  {
    num: '03',
    title: 'Documents you can check',
    fact: 'FSSAI',
    sentence:
      'Our FSSAI registration, business details, and laboratory testing reports are available openly for your review.',
    link: {
      to: ROUTES.CERTIFICATIONS,
      label: 'View Certificates',
    },
  },
  {
    num: '04',
    title: 'Simple routine',
    fact: '2 tablets a day',
    sentence:
      'Pre-measured 1000mg tablets fit effortlessly alongside breakfast and dinner with a glass of water.',
  },
];

export const WhyChooseUsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const canHover = useSupportsHoverTilt();

  return (
    <section
      id="why-choose-doctor-greens"
      className="py-16 sm:py-20 lg:py-24 bg-forest text-cream border-b border-forest-light"
    >
      <Container width="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Column (Desktop) / Mobile: Photo first then Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col">
            <div className="order-2 lg:order-1 mt-7 lg:mt-0 lg:mb-7">
              <span className="font-label text-sage text-[13px] uppercase tracking-widest block mb-2.5">
                Why Choose Doctor Greens
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.12] mb-4">
                Thoughtful Botanical Care for Everyday Routines
              </h2>
              <p className="font-sans text-base sm:text-lg text-cream/85 leading-relaxed m-0">
                Small, repeatable daily habits built around straightforward plant nutrition and open documentation.
              </p>
            </div>

            <figure className="order-1 lg:order-2 m-0">
              <div className="rounded-2xl overflow-hidden bg-forest-dark/60">
                <img
                  src={moringaLeavesImg}
                  alt="Fresh green Moringa oleifera (Sahjan) compound leaves"
                  className="w-full aspect-[4/3] object-cover block"
                />
              </div>
              <figcaption className="font-sans text-[13px] text-cream/80 mt-2.5 m-0">
                Photo: Salil Kumar Mukherjee, CC BY-SA 4.0, Wikimedia Commons
              </figcaption>
            </figure>
          </div>

          {/* Right Column: Numbered Editorial List (01–04) */}
          <div className="lg:col-span-7">
            <ol className="divide-y divide-forest-light/70 border-y border-forest-light/70 list-none p-0 m-0">
              {REASONS.map((item, idx) => {
                const rowContent = (
                  <div className="group py-6 sm:py-8 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl transition-colors duration-200 hover:bg-forest-light/25">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 mb-3">
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span className="font-serif text-4xl sm:text-5xl font-bold text-sage/85 group-hover:text-sage transition-colors leading-none shrink-0">
                          {item.num}
                        </span>
                        <h3 className="font-serif text-2xl sm:text-[1.7rem] font-bold text-white leading-snug m-0">
                          {item.title}
                        </h3>
                      </div>

                      <p className="font-serif text-2xl sm:text-3xl font-bold text-sage leading-none shrink-0 sm:text-right pl-12 sm:pl-0 m-0">
                        {item.fact}
                      </p>
                    </div>

                    <div className="pl-12 sm:pl-14 space-y-2.5">
                      <p className="font-sans text-base text-cream/90 leading-relaxed m-0 max-w-xl">
                        {item.sentence}
                      </p>

                      {item.link && (
                        <p className="m-0 pt-0.5">
                          <Link
                            to={item.link.to}
                            className="inline-flex items-center gap-1.5 text-base font-semibold text-sage hover:text-white underline underline-offset-4 transition-colors"
                          >
                            <span>{item.link.label}</span>
                            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                          </Link>
                        </p>
                      )}
                    </div>
                  </div>
                );

                if (prefersReducedMotion) {
                  return <li key={item.num}>{rowContent}</li>;
                }

                return (
                  <motion.li
                    key={item.num}
                    initial={{ opacity: 0.01, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.07,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={canHover ? { x: 4 } : undefined}
                    className="will-change-transform"
                  >
                    {rowContent}
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
};
