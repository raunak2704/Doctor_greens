import React from 'react';
import { Building2, Calendar } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { BRAND_DATA, BRAND_DISCLAIMER, BUSINESS_EXTENDED } from '../data/brand';
import { ROUTES } from '../routes/paths';
import { useDocumentTitle } from '../hooks';

const TOC_ITEMS = [
  { id: 'acceptance', label: '1. Acceptance & Entity Details' },
  { id: 'products-disclaimer', label: '2. Products & Health Disclaimer' },
  { id: 'orders-pricing', label: '3. Orders, Pricing & Payment' },
  { id: 'delivery-returns', label: '4. Delivery, Cancellations & Returns' },
  { id: 'ip-conduct', label: '5. Intellectual Property & Conduct' },
  { id: 'liability-law', label: '6. Liability & Governing Law' },
  { id: 'grievance-contact', label: '7. Grievance & Contact' },
] as const;

export const TermsPage: React.FC = () => {
  useDocumentTitle(
    'Terms & Conditions',
    'Terms and Conditions governing Doctor Greens (Ananya Greein Foods), product disclaimers, pricing, shipping, returns, and Indian governing law.'
  );

  return (
    <div className="flex flex-col w-full py-10 sm:py-16 bg-cream flex-1">
      <Container width="standard">
        <Breadcrumbs items={[{ label: 'Terms & Conditions' }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Table of Contents */}
          <aside className="lg:col-span-4 bg-white border border-forest/10 rounded-2xl p-6 shadow-xs lg:sticky lg:top-28">
            <h2 className="font-serif text-xl font-bold text-forest mb-3">On this page</h2>
            <nav aria-label="Terms Table of Contents">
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
              Legal &amp; Terms
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest tracking-tight mb-4">
              Terms &amp; Conditions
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
              These Terms &amp; Conditions govern your use of doctorgreens.in, operated by {BRAND_DATA.legalName} (trade name: {BRAND_DATA.name}, Proprietor: {BUSINESS_EXTENDED.proprietor}).
            </p>

            <div className="space-y-7 text-sm sm:text-base text-charcoal-muted leading-relaxed">
              <section id="acceptance">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  1. Acceptance &amp; Business Details
                </h2>
                <p className="mb-2">
                  By accessing this site, you confirm you are at least 18 years of age and agree to these Terms and our Privacy Policy.
                </p>
                <ul className="space-y-1 pl-5 m-0">
                  <li>Brand Name: {BRAND_DATA.name} · Legal Entity: {BRAND_DATA.legalName}</li>
                  <li>Proprietor: {BUSINESS_EXTENDED.proprietor}</li>
                  <li>GSTIN: {BUSINESS_EXTENDED.gstin} · FSSAI License No.: {BRAND_DATA.fssaiNumber} (valid till {BUSINESS_EXTENDED.fssaiValidTill})</li>
                  <li>Registered Address: {BRAND_DATA.location}</li>
                </ul>
              </section>

              <section id="products-disclaimer">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  2. Products, Allergen &amp; Health Disclaimer
                </h2>
                <p className="mb-2">{BRAND_DISCLAIMER}</p>
                <p className="m-0">
                  Packaging may vary slightly from website visuals. If you have a known allergy or food sensitivity, review the full ingredient list on the product packaging before use.
                </p>
              </section>

              <section id="orders-pricing">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  3. Orders, Pricing &amp; Payment
                </h2>
                <p className="mb-2">
                  All prices are listed in Indian Rupees (INR) inclusive of applicable GST. Orders may be refused or cancelled prior to dispatch, with full refunds issued within 5–7 business days where paid.
                </p>
                <p className="m-0 text-xs sm:text-sm">
                  <strong>Preview notice:</strong> Online payment and live checkout are not active on this preview site. When live, payments (UPI, cards, net banking, and eligible COD) will be processed via a PCI-DSS compliant gateway.
                </p>
              </section>

              <section id="delivery-returns">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  4. Delivery, Cancellations &amp; Returns
                </h2>
                <p className="m-0">
                  Free delivery applies on orders above Rs. 499; orders below Rs. 499 incur a flat shipping charge (to be confirmed at live checkout). Estimated delivery is 3–5 business days (metros), 5–7 business days (Tier 2/3), and 7–10 business days (remote/North East). Eligible unopened items may be returned within 7 days of delivery; approved refunds are processed in 5–7 business days. See our full Shipping &amp; Delivery Policy and Returns &amp; Refund Policy for details.
                </p>
              </section>

              <section id="ip-conduct">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  5. Intellectual Property &amp; Acceptable Use
                </h2>
                <p className="m-0">
                  All website text, logos, product images, and graphics belong to {BRAND_DATA.legalName} / {BUSINESS_EXTENDED.proprietor}. Visitors must not submit false information, scrape site data automatically, or infringe brand intellectual property.
                </p>
              </section>

              <section id="liability-law">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  6. Liability &amp; Governing Law
                </h2>
                <p className="m-0">
                  Total liability for any claim shall not exceed the amount paid for that specific order. These Terms are governed by the laws of India (including the Consumer Protection Act, 2019, and Food Safety and Standards Act, 2006), with disputes subject to the courts of Rohtas, Bihar, India.
                </p>
              </section>

              <section id="grievance-contact">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  7. Grievance Officer &amp; Contact
                </h2>
                <p className="m-0">
                  Grievance Officer: {BUSINESS_EXTENDED.proprietor} · Email:{' '}
                  <a href={`mailto:${BRAND_DATA.contactEmail}`} className="text-forest font-semibold underline">
                    {BRAND_DATA.contactEmail}
                  </a>{' '}
                  · Phone: {BRAND_DATA.contactPhone} ({BRAND_DATA.workingHours}) · Response time: within 30 days.
                </p>
              </section>
            </div>

            <div className="mt-8 pt-6 border-t border-forest/10 flex flex-wrap gap-3">
              <Button to={ROUTES.PRIVACY_POLICY} variant="outline" size="md">
                Privacy Policy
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
