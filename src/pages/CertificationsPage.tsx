import React from 'react';
import { AlertCircle, ExternalLink, FileText, ShieldCheck } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { CERTIFICATES } from '../data/certificates';
import { BRAND_DATA, BUSINESS_EXTENDED } from '../data/brand';
import { ROUTES } from '../routes/paths';
import { useDocumentTitle } from '../hooks';

export const CertificationsPage: React.FC = () => {
  useDocumentTitle(
    'Certificates & Compliance',
    'View FSSAI license 10426030000074, NABL laboratory test report, and GST registration 10EFSPS6537H1Z0 for Doctor Greens (Ananya Greein Foods).'
  );

  return (
    <div className="flex flex-col w-full bg-cream flex-1">
      <section className="py-12 sm:py-16 bg-cream-surface border-b border-forest/10">
        <Container width="wide">
          <Breadcrumbs items={[{ label: 'Certificates' }]} />
          <div className="max-w-2xl">
            <span className="font-label text-primary-green text-xs uppercase tracking-widest block mb-3">
              Regulatory &amp; Lab Records
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest tracking-tight leading-tight mb-4">
              Quality &amp; Certificates
            </h1>
            <p className="font-sans text-base sm:text-lg text-charcoal-muted leading-relaxed m-0">
              Official food safety, laboratory analysis, and tax registration documents linked directly for transparent customer review.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container width="wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            {CERTIFICATES.map((cert) => (
              <article
                key={cert.id}
                className="bg-white border border-forest/10 rounded-2xl p-6 sm:p-7 shadow-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <Badge variant="default" size="sm">
                      {cert.badgeLabel}
                    </Badge>
                    <ShieldCheck className="w-5 h-5 text-primary-green shrink-0" aria-hidden="true" />
                  </div>

                  <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                    {cert.title}
                  </h2>

                  <div className="bg-cream-surface border border-forest/10 rounded-xl px-3.5 py-2.5 mb-3">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-muted block">
                      {cert.identifierLabel}
                    </span>
                    <span className="font-mono text-sm font-bold text-forest break-all">
                      {cert.identifierValue}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-primary-green mb-3">
                    {cert.validityText}
                  </p>

                  <p className="font-sans text-sm text-charcoal-muted leading-relaxed mb-4">
                    {cert.summary}
                  </p>

                  {cert.verificationNote && (
                    <div
                      role="note"
                      className="p-3 rounded-xl bg-cream-surface border border-forest/15 text-xs text-charcoal-muted leading-relaxed mb-4 flex items-start gap-2"
                    >
                      <AlertCircle className="w-4 h-4 text-primary-green shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{cert.verificationNote}</span>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-forest/10">
                  <a
                    href={cert.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full rounded-full bg-forest text-white hover:bg-primary-green px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{cert.actionLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Entity Details Summary */}
          <div className="bg-white border border-forest/10 rounded-2xl p-6 sm:p-8 shadow-xs">
            <h2 className="font-serif text-2xl font-bold text-forest mb-4">
              Registered Business Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm mb-6">
              <div className="bg-cream-surface rounded-xl p-4 border border-forest/10">
                <span className="text-[11px] uppercase tracking-wider text-charcoal-muted font-semibold block mb-1">
                  Trade Name
                </span>
                <span className="font-semibold text-forest">
                  {BRAND_DATA.legalName} ({BRAND_DATA.name})
                </span>
              </div>
              <div className="bg-cream-surface rounded-xl p-4 border border-forest/10">
                <span className="text-[11px] uppercase tracking-wider text-charcoal-muted font-semibold block mb-1">
                  Proprietor
                </span>
                <span className="font-semibold text-forest">{BUSINESS_EXTENDED.proprietor}</span>
              </div>
              <div className="bg-cream-surface rounded-xl p-4 border border-forest/10">
                <span className="text-[11px] uppercase tracking-wider text-charcoal-muted font-semibold block mb-1">
                  GSTIN &amp; FSSAI
                </span>
                <span className="font-mono font-semibold text-forest block">
                  GST: {BUSINESS_EXTENDED.gstin}
                </span>
                <span className="font-mono font-semibold text-forest block mt-0.5">
                  FSSAI: {BRAND_DATA.fssaiNumber}
                </span>
              </div>
              <div className="bg-cream-surface rounded-xl p-4 border border-forest/10">
                <span className="text-[11px] uppercase tracking-wider text-charcoal-muted font-semibold block mb-1">
                  Registered Address
                </span>
                <span className="text-forest font-medium">{BRAND_DATA.location}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button to={ROUTES.CONTACT} variant="outline" size="md">
                Contact Support
              </Button>
              <Button to={ROUTES.SHOP} variant="primary" size="md">
                Explore Shop
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};
