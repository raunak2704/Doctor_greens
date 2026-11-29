import React from 'react';
import { Building2, Calendar } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { BRAND_DATA } from '../data/brand';
import { ROUTES } from '../routes/paths';
import { useDocumentTitle } from '../hooks';

const TOC_ITEMS = [
  { id: 'order-cancellation', label: '1. Order Cancellation' },
  { id: 'return-policy', label: '2. Return Policy (7 Days)' },
  { id: 'non-returnable', label: '3. Non-Returnable Items' },
  { id: 'refund-processing', label: '4. Refund Processing' },
  { id: 'support', label: '5. Support Contact' },
] as const;

export const ReturnsRefundPage: React.FC = () => {
  useDocumentTitle(
    'Returns & Refund Policy',
    'Order cancellation, 7-day return eligibility, non-returnable items, and 5–7 business day refund processing at Doctor Greens.'
  );

  return (
    <div className="flex flex-col w-full py-10 sm:py-16 bg-cream flex-1">
      <Container width="standard">
        <Breadcrumbs items={[{ label: 'Returns & Refund Policy' }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Table of Contents */}
          <aside className="lg:col-span-4 bg-white border border-forest/10 rounded-2xl p-6 shadow-xs lg:sticky lg:top-28">
            <h2 className="font-serif text-xl font-bold text-forest mb-3">On this page</h2>
            <nav aria-label="Returns Policy Table of Contents">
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
              Legal &amp; Returns
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest tracking-tight mb-4">
              Returns &amp; Refund Policy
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
              We want you to be satisfied with every order. Here is how cancellations, returns, and refunds work at {BRAND_DATA.name}.
            </p>

            <div className="space-y-7 text-sm sm:text-base text-charcoal-muted leading-relaxed">
              <section id="order-cancellation">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  1. Order Cancellation
                </h2>
                <p className="m-0">
                  Orders may be cancelled before dispatch. Contact us immediately at{' '}
                  <a href={`mailto:${BRAND_DATA.contactEmail}`} className="text-forest font-semibold underline">
                    {BRAND_DATA.contactEmail}
                  </a>{' '}
                  or {BRAND_DATA.contactPhone}. Once dispatched, the return process below applies.
                </p>
              </section>

              <section id="return-policy">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  2. Return Policy (Within 7 Days)
                </h2>
                <p className="mb-2">We accept returns within 7 days of delivery for:</p>
                <ul className="space-y-1.5 pl-5 m-0">
                  <li>Product received damaged or broken</li>
                  <li>Wrong product delivered</li>
                  <li>Product found expired at time of delivery</li>
                  <li>Product significantly different from website description</li>
                </ul>
                <p className="mt-3 mb-0">
                  To initiate a return, email{' '}
                  <a href={`mailto:${BRAND_DATA.contactEmail}`} className="text-forest font-semibold underline">
                    {BRAND_DATA.contactEmail}
                  </a>{' '}
                  with your Order ID, reason, and photographs of the product and packaging.
                </p>
              </section>

              <section id="non-returnable">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  3. Non-Returnable Items
                </h2>
                <ul className="space-y-1.5 pl-5 m-0">
                  <li>Opened, used, or partially consumed products</li>
                  <li>Returns requested after the 7-day window</li>
                  <li>Products purchased during clearly stated non-returnable promotional sales</li>
                  <li>Products damaged due to improper use or storage by the customer</li>
                </ul>
              </section>

              <section id="refund-processing">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  4. Refund Processing
                </h2>
                <ul className="space-y-1.5 pl-5 m-0">
                  <li>
                    Approved refunds are processed within 5–7 business days of receiving and inspecting the returned product
                  </li>
                  <li>Refunds are credited to the original payment method</li>
                  <li>
                    For Cash on Delivery (COD) orders, refunds are made via bank transfer—please share your bank details when raising a return request
                  </li>
                  <li>Shipping charges (if any) are non-refundable unless the return is due to our error</li>
                </ul>
              </section>

              <section id="support">
                <h2 className="font-serif text-2xl font-bold text-forest mb-2">
                  5. Support Contact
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
              <Button to={ROUTES.SHIPPING_RETURNS} variant="outline" size="md">
                Shipping &amp; Delivery Policy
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
