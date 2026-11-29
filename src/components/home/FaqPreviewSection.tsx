import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../common/Reveal';
import { FAQS } from '../../data/faqs';
import { ROUTES } from '../../routes/paths';

const PREVIEW_FAQ_IDS = ['prod-dosage', 'prod-timeline', 'prod-who', 'prod-brand-name'];

export const FaqPreviewSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(PREVIEW_FAQ_IDS[0]);
  const previewFaqs = FAQS.filter((f) => PREVIEW_FAQ_IDS.includes(f.id));

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-cream-surface border-b border-forest/10">
      <Container width="narrow">
        <Reveal>
          <SectionHeading
            eyebrow="Help Centre"
            heading="Frequently Asked Questions"
            description="Quick answers on dosage, suitability, and product details."
            align="center"
          />

          <div className="space-y-3 mb-8">
            {previewFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white border border-forest/10 rounded-xl overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-cream-surface/60 transition-colors"
                  >
                    <span className="font-serif text-lg sm:text-xl font-bold text-forest">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-forest shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-sm text-charcoal-muted leading-relaxed border-t border-forest/5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <Button
              to={ROUTES.FAQS}
              variant="outline"
              size="md"
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="end"
            >
              View All FAQs
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
