import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, MapPin } from 'lucide-react';
import { FOOTER_NAV_ITEMS, FOOTER_LEGAL_ITEMS } from '../../data/navigation';
import { BRAND_DATA } from '../../data/brand';
import { ROUTES } from '../../routes/paths';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="bg-forest text-cream border-t border-forest-light mt-auto select-none" aria-label="Site Footer">
      <div className="container-wide py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Identity & Mission */}
          <div className="flex flex-col gap-4">
            <Link
              to={ROUTES.HOME}
              className="flex items-center gap-2.5 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage rounded-xs w-fit"
              aria-label="Doctor Greens Home"
            >
              <div className="w-9 h-9 rounded-full bg-sage text-forest flex items-center justify-center shrink-0">
                <Leaf className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight">
                {BRAND_DATA.name}
              </span>
            </Link>

            <p className="text-sm text-cream/80 leading-relaxed max-w-sm">
              {BRAND_DATA.description}
            </p>

            <div className="flex items-center gap-2 text-xs text-sage bg-forest-dark/80 py-1.5 px-3 rounded-md border border-forest-light/60 w-fit">
              <Leaf className="w-3.5 h-3.5 text-sage shrink-0" aria-hidden="true" />
              <span>Plant-Based Wellness</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4 font-sans text-sage">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm" role="list">
              {FOOTER_NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-cream/75 hover:text-white transition-colors duration-150 inline-block py-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sage rounded-xs"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support & Contact */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4 font-sans text-sage">
              Customer Support
            </h3>
            <ul className="space-y-3.5 text-sm text-cream/80" role="list">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${BRAND_DATA.contactEmail}`}
                  className="hover:text-white transition-colors underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sage rounded-xs"
                >
                  {BRAND_DATA.contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`tel:${BRAND_DATA.contactPhone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sage rounded-xs"
                >
                  {BRAND_DATA.contactPhone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND_DATA.location}</span>
              </li>
            </ul>

            <div className="mt-4 pt-3 border-t border-forest-light/30">
              <span className="text-[11px] text-cream/60">
                Formulated & Manufactured in India
              </span>
            </div>
          </div>

          {/* Legal & Botanical Standard */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4 font-sans text-sage">
              Legal & Policies
            </h3>
            <ul className="space-y-2.5 text-sm mb-5" role="list">
              {FOOTER_LEGAL_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="text-cream/75 hover:text-white transition-colors duration-150 inline-block py-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sage rounded-xs"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="bg-forest-dark/50 p-3 rounded-md border border-forest-light/40 text-xs text-cream/70 leading-relaxed">
              <p className="m-0">
                Operating entity: {BRAND_DATA.legalName}. Sourced from shade-dried Indian Moringa Oleifera leaves.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Phase Notice */}
        <div className="mt-12 pt-8 border-t border-forest-light/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/60">
          <p className="m-0">
            © {CURRENT_YEAR} {BRAND_DATA.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <span>Doctor Greens Redesign</span>
            <span aria-hidden="true">•</span>
            <span className="text-sage">Phase 1 Design System Active</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
