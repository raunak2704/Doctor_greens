import React from 'react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { BotanicalImage } from '../common/BotanicalImage';
import { BOTANICAL_TOPICS } from '../../data/homepageData';

export const BotanicalEditorialSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-cream-surface border-b border-forest/10">
      <Container width="wide">
        <SectionHeading
          eyebrow="Botanical Perspective"
          heading="Understanding Moringa Oleifera"
          description="A factual look at the botanical heritage, preservation philosophy, and practical use of Moringa leaves."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: 3 Educational Cards */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {BOTANICAL_TOPICS.map((topic, index) => (
              <article
                key={topic.title}
                className="bg-white border border-forest/10 rounded-xl p-6 sm:p-7 transition-all duration-200 hover:border-forest/25 shadow-xs"
              >
                <div className="flex items-center gap-3 mb-2.5">
                  <span className="font-mono text-xs font-semibold text-primary-green bg-cream-surface px-2.5 py-0.5 rounded-full border border-forest/10">
                    0{index + 1}
                  </span>
                  <span className="font-label text-charcoal-muted text-[11px] uppercase tracking-wider">
                    {topic.category}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-forest mb-2">
                  {topic.title}
                </h3>

                <p className="font-sans text-sm sm:text-base text-charcoal-muted leading-relaxed m-0">
                  {topic.summary}
                </p>
              </article>
            ))}
          </div>

          {/* Right Column: Editorial Botanical Visual */}
          <div className="lg:col-span-5 w-full">
            <BotanicalImage
              src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80"
              alt="Carefully dried botanical leaves highlighting natural green pigment on textured parchment"
              fallbackLabel="Botanical Foliage & Leaf Structure"
              containerClassName="aspect-[4/5] shadow-card rounded-2xl"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

