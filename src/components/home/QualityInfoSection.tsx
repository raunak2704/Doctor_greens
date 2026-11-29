import React from 'react';
import { ArrowRight, FileText, ShieldCheck } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../common/Reveal';
import { CERTIFICATES } from '../../data/certificates';
import { ROUTES } from '../../routes/paths';

export const QualityInfoSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-cream border-b border-forest/10">
      <Container width="wide">
        <Reveal>
          <SectionHeading
            eyebrow="Quality & Certificates"
            heading="Open Access to Regulatory & Lab Records"
            description="Review the FSSAI license, NABL laboratory analysis report, and GST registration documents directly."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {CERTIFICATES.map((cert) => (
              <div
                key={cert.id}
                className="bg-white border border-forest/10 rounded-2xl p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-sage-light text-forest flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5 text-primary-green" aria-hidden="true" />
                    </div>
                    <span className="font-label text-[11px] text-primary-green uppercase tracking-wider">
                      {cert.badgeLabel}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-forest mb-1.5">
                    {cert.title}
                  </h3>
                  <p className="font-mono text-xs font-semibold text-forest bg-cream-surface px-2.5 py-1 rounded-md border border-forest/10 inline-block mb-3">
                    {cert.identifierLabel}: {cert.identifierValue}
                  </p>
                  <p className="font-sans text-xs sm:text-sm text-charcoal-muted leading-relaxed m-0">
                    {cert.validityText}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-forest/10">
                  <a
                    href={cert.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-primary-green transition-colors"
                  >
                    <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{cert.actionLabel}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button
              to={ROUTES.CERTIFICATIONS}
              variant="outline"
              size="md"
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="end"
            >
              View All Certificates &amp; Notes
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
