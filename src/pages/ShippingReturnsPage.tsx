import React from 'react';
import { Calendar, Building2 } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { BRAND_DATA } from '../data/brand';
import { ROUTES } from '../routes/paths';
import { useDocumentTitle } from '../hooks';

const TOC_ITEMS = [
  { id: 'delivery-area', label: '1. Delivery Area' },
  { id: 'estimated-times', label: '2. Estimated Delivery Times' },
  { id: 'shipping-charges', label: '3. Shipping Charges' },
  { id: 'risk-title', label: '4. Risk & Title' },
  { id: 'failed-delivery', label: '5. Failed Delivery' },
  { id: 'questions', label: '6. Support Contact' },
] as const;

export const ShippingReturnsPage: React.FC = () => {
  useDocumentTitle(
    'Shipping & Delivery Policy',
    'Delivery regions across India, estimated delivery timelines, and shipping charges (free delivery on orders above Rs. 499) for Doctor Greens.'
  );

  return (
    <div className="flex flex-col w-full py-10 sm:py-16 bg-cream flex-1">
      <Container width="standard">
        <Breadcrumbs items={[{ label: 'Shipping & Delivery Policy' }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Table of Contents */}
          <aside className="lg:col-span-4 bg-white border border-forest/10 rounded-2xl p-6 shadow-xs lg:sticky lg:top-28">
            <h2 className="font-serif text-xl font-bold text-forest mb-3">On this page</h2>
            <nav aria-label="Shipping Policy Table of Contents">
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
              Legal &amp; Delivery
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest tracking-tight mb-4">
              Shipping &amp; Delivery Policy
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
              We deliver across India through courier partners. Here is how shipping and delivery work at {BRAND_DATA.name}.
            </p>

            <div className="space-y-7 text-sm sm:text-base text-charcoal-muted leading-relaxed">
              <section id="delivery-area">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  1. Delivery Area
                </h2>
                <p className="m-0">
                  We deliver to most PIN codes across India. Deliverability is confirmed prior to order dispatch. We are not responsible for delays caused by incorrect or incomplete delivery addresses provided by the customer.
                </p>
              </section>

              <section id="estimated-times">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  2. Estimated Delivery Times
                </h2>
                <ul className="space-y-1.5 pl-5 m-0">
                  <li>
                    Metro cities (Delhi, Mumbai, Bengaluru, Chennai, Hyderabad, Kolkata, Pune): 3–5 business days
                  </li>
                  <li>Tier 2 &amp; Tier 3 cities: 5–7 business days</li>
                  <li>Remote areas &amp; North East India: 7–10 business days</li>
                </ul>
                <p className="mt-2.5 mb-0 text-xs sm:text-sm">
                  Timelines are estimates and may vary due to public holidays, peak seasons, or courier delays beyond our control.
                </p>
              </section>

              <section id="shipping-charges">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  3. Shipping Charges
                </h2>
                <ul className="space-y-1.5 pl-5 m-0">
                  <li>Free delivery on orders above Rs. 499</li>
                  <li>A flat shipping charge applies to orders below Rs. 499 (exact fee to be confirmed at live checkout)</li>
                  <li>Cash on Delivery (COD) handling charges, if applicable, will be shown at live checkout</li>
                </ul>
              </section>

              <section id="risk-title">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  4. Risk &amp; Title
                </h2>
                <p className="m-0">
                  Risk and title to products pass to you upon delivery to your provided address. {BRAND_DATA.name} is not liable for loss or damage occurring after delivery.
                </p>
              </section>

              <section id="failed-delivery">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  5. Failed Delivery
                </h2>
                <p className="m-0">
                  If a delivery attempt fails, our courier partner retries within 24 hours. After two failed attempts, the order may be returned to us and re-shipping charges will apply.
                </p>
              </section>

              <section id="questions">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  6. Support Contact
                </h2>
                <p className="m-0">
                  Questions? Write to{' '}
                  <a href={`mailto:${BRAND_DATA.contactEmail}`} className="text-forest font-semibold underline">
                    {BRAND_DATA.contactEmail}
                  </a>{' '}
                  or call {BRAND_DATA.contactPhone} ({BRAND_DATA.workingHours}).
                </p>
              </section>
            </div>

            <div className="mt-8 pt-6 border-t border-forest/10 flex flex-wrap gap-3">
              <Button to={ROUTES.RETURNS_REFUND} variant="outline" size="md">
                Returns &amp; Refund Policy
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
