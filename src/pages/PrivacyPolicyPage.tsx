import React from 'react';
import { Building2, Calendar } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { BRAND_DATA, BUSINESS_EXTENDED } from '../data/brand';
import { ROUTES } from '../routes/paths';
import { useDocumentTitle } from '../hooks';

const TOC_ITEMS = [
  { id: 'who-we-are', label: '1. Who We Are' },
  { id: 'info-collected', label: '2. Information We Collect' },
  { id: 'how-used', label: '3. How We Use Information' },
  { id: 'sharing', label: '4. How We Share Information' },
  { id: 'retention-security', label: '5. Data Retention & Security' },
  { id: 'cookies', label: '6. Cookies & Local Storage' },
  { id: 'your-rights', label: '7. Your Rights & Grievance Officer' },
  { id: 'children-changes', label: '8. Children & Policy Updates' },
] as const;

export const PrivacyPolicyPage: React.FC = () => {
  useDocumentTitle(
    'Privacy Policy',
    'Privacy Policy for Doctor Greens (Ananya Greein Foods) — data handling, retention, user rights, and grievance redressal.'
  );

  return (
    <div className="flex flex-col w-full py-10 sm:py-16 bg-cream flex-1">
      <Container width="standard">
        <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Table of Contents */}
          <aside className="lg:col-span-4 bg-white border border-forest/10 rounded-2xl p-6 shadow-xs lg:sticky lg:top-28">
            <h2 className="font-serif text-xl font-bold text-forest mb-3">On this page</h2>
            <nav aria-label="Privacy Policy Table of Contents">
              <ul className="space-y-2 text-sm list-none p-0 m-0">
                {TOC_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-charcoal-muted hover:text-forest hover:underline transition-colors block py-0.5"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Policy Document */}
          <article className="lg:col-span-8 bg-white border border-forest/10 rounded-2xl p-6 sm:p-10 shadow-sm">
            <span className="font-label text-primary-green text-xs uppercase tracking-widest block mb-2">
              Legal &amp; Privacy
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest tracking-tight mb-4">
              Privacy Policy
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-charcoal-muted mb-8 pb-5 border-b border-forest/10">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-primary-green" aria-hidden="true" />
                Last updated: 17 October 2026
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-primary-green" aria-hidden="true" />
                {BRAND_DATA.name} · {BRAND_DATA.legalName}
              </span>
            </div>

            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed mb-7">
              This Privacy Policy applies to doctorgreens.in and all associated services operated by {BRAND_DATA.legalName} (trade name: {BRAND_DATA.name}).
            </p>

            <div className="space-y-7 text-sm sm:text-base text-charcoal-muted leading-relaxed">
              <section id="who-we-are">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  1. Who We Are
                </h2>
                <p className="mb-2">
                  {BRAND_DATA.name} is operated by {BRAND_DATA.legalName}, a proprietorship firm under the ownership of {BUSINESS_EXTENDED.proprietor}, registered under Indian law.
                </p>
                <ul className="space-y-1 pl-5 m-0">
                  <li>Legal Name: {BUSINESS_EXTENDED.proprietor}</li>
                  <li>Trade Name: {BRAND_DATA.legalName} (Brand: {BRAND_DATA.name})</li>
                  <li>Constitution: Proprietorship</li>
                  <li>GSTIN: {BUSINESS_EXTENDED.gstin}</li>
                  <li>FSSAI License No.: {BRAND_DATA.fssaiNumber}</li>
                  <li>Registered Address: {BRAND_DATA.location}</li>
                  <li>Email: {BRAND_DATA.contactEmail} · Phone: {BRAND_DATA.contactPhone}</li>
                </ul>
              </section>

              <section id="info-collected">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  2. Information We Collect
                </h2>
                <p className="mb-2">
                  When online ordering is active, customer information collected includes personal details (full name, email address, mobile number, delivery address), communication messages, and standard browser/device telemetry.
                </p>
                <p className="m-0 text-xs sm:text-sm">
                  <strong>Preview note:</strong> Online ordering and payment are not live on this preview site; checkout address inputs are not stored, and cart items remain local in your browser.
                </p>
              </section>

              <section id="how-used">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  3. How We Use Information
                </h2>
                <ul className="space-y-1.5 pl-5 m-0">
                  <li>To process, confirm, dispatch, and deliver orders and handle returns or refunds</li>
                  <li>To maintain customer accounts and respond to support enquiries</li>
                  <li>To send promotional updates only with your consent (you may opt out anytime via {BRAND_DATA.contactEmail})</li>
                  <li>To analyse site performance and improve product information</li>
                </ul>
              </section>

              <section id="sharing">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  4. How We Share Information
                </h2>
                <p className="m-0">
                  We do not sell, rent, or trade your personal information. Information is shared only with essential logistics/courier partners, PCI-DSS compliant payment gateways (once online payment is live—Doctor Greens does not store card or UPI details), communication/analytics providers, or when required under applicable Indian law.
                </p>
              </section>

              <section id="retention-security">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  5. Data Retention &amp; Security
                </h2>
                <ul className="space-y-1.5 pl-5 m-0">
                  <li>Order records: retained for 7 years per Indian accounting and tax law</li>
                  <li>Account data: retained while your account remains active</li>
                  <li>Marketing data: retained until you unsubscribe or request deletion</li>
                  <li>Support communications: retained for 2 years after resolution</li>
                  <li>Security measures: HTTPS encryption, restricted internal access, and encrypted password storage in live production systems</li>
                </ul>
              </section>

              <section id="cookies">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  6. Cookies &amp; Local Storage
                </h2>
                <p className="m-0">
                  Essential browser storage/cookies support shopping cart and session state. Analytics and marketing cookies may be used in production and can be managed via your browser settings.
                </p>
              </section>

              <section id="your-rights">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  7. Your Rights &amp; Grievance Officer
                </h2>
                <p className="mb-2">
                  You may request access, correction, or deletion of personal data, or withdraw marketing consent, subject to legal retention rules.
                </p>
                <p className="m-0">
                  <strong>Grievance Officer:</strong> {BUSINESS_EXTENDED.proprietor} · Email:{' '}
                  <a href={`mailto:${BRAND_DATA.contactEmail}`} className="text-forest font-semibold underline">
                    {BRAND_DATA.contactEmail}
                  </a>{' '}
                  · Phone: {BRAND_DATA.contactPhone} · Response time: within 30 days of receipt.
                </p>
              </section>

              <section id="children-changes">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  8. Children&apos;s Privacy &amp; Updates
                </h2>
                <p className="m-0">
                  Our website and products are intended for adults aged 18 and above. Updates to this policy will be posted on this page with a revised date.
                </p>
              </section>
            </div>

            <div className="mt-8 pt-6 border-t border-forest/10 flex flex-wrap gap-3">
              <Button to={ROUTES.TERMS_OF_SERVICE} variant="outline" size="md">
                Terms &amp; Conditions
              </Button>
              <Button to={ROUTES.CONTACT} variant="primary" size="md">
                Contact Us
              </Button>
            </div>
          </article>
        </div>
      </Container>
    </div>
  );
};
