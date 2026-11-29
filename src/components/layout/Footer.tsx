import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FacebookIcon, InstagramIcon } from '../common/SocialIcons';
import { FOOTER_NAV_ITEMS, FOOTER_LEGAL_ITEMS } from '../../data/navigation';
import { BRAND_DATA, BRAND_DISCLAIMER, BUSINESS_EXTENDED, SOCIAL_LINKS } from '../../data/brand';
import { ROUTES } from '../../routes/paths';
import doctorGreensLogoLight from '../../assets/images/doctor-greens-logo-light.png';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="bg-forest text-cream border-t border-forest-light mt-auto" aria-label="Site Footer">
      <div className="container-wide pt-14 lg:pt-16 pb-24 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Identity & Social */}
          <div className="flex flex-col gap-4">
            <Link
              to={ROUTES.HOME}
              className="inline-flex items-center w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage rounded-xs"
              aria-label="Doctor Greens Home"
            >
              <img
                src={doctorGreensLogoLight}
                alt="Doctor Greens logo"
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-cream/85 leading-relaxed max-w-sm m-0">
              {BRAND_DATA.description}
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Doctor Greens on Facebook"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-forest-dark/80 border border-forest-light/60 text-cream hover:bg-sage hover:text-forest transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Doctor Greens on Instagram"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-forest-dark/80 border border-forest-light/60 text-cream hover:bg-sage hover:text-forest transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-sage text-sm font-semibold uppercase tracking-wider mb-4 font-sans">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm list-none p-0 m-0" role="list">
              {FOOTER_NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-cream/80 hover:text-white transition-colors duration-150 inline-block py-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sage rounded-xs"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="text-sage text-sm font-semibold uppercase tracking-wider mb-4 font-sans">
              Policies
            </h3>
            <ul className="space-y-2.5 text-sm list-none p-0 m-0 mb-5" role="list">
              {FOOTER_LEGAL_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-cream/80 hover:text-white transition-colors duration-150 inline-block py-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sage rounded-xs"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="bg-forest-dark/50 p-3 rounded-lg border border-forest-light/40 text-xs text-cream/75 leading-relaxed space-y-1">
              <p className="m-0 font-semibold text-cream">{BRAND_DATA.legalName}</p>
              <p className="m-0">Proprietor: {BUSINESS_EXTENDED.proprietor}</p>
              <p className="m-0">GSTIN: {BUSINESS_EXTENDED.gstin}</p>
            </div>
          </div>

          {/* Get in Touch */}
          <div>
            <h3 className="text-sage text-sm font-semibold uppercase tracking-wider mb-4 font-sans">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm text-cream/85 list-none p-0 m-0" role="list">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${BRAND_DATA.contactEmail}`}
                  className="hover:text-white transition-colors underline-offset-2 hover:underline break-all"
                >
                  {BRAND_DATA.contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`tel:${BRAND_DATA.contactPhone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {BRAND_DATA.contactPhone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND_DATA.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Brand Name & Dietary Supplement Disclaimer */}
        <div className="mt-10 p-4 rounded-xl bg-forest-dark/60 border border-forest-light/40 text-xs text-cream/75 leading-relaxed">
          <p className="m-0">
            <strong className="text-cream">Important Note:</strong> {BRAND_DISCLAIMER}
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 pt-6 border-t border-forest-light/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/70">
          <p className="m-0">
            © {CURRENT_YEAR} {BRAND_DATA.legalName} ({BRAND_DATA.name}). All rights reserved.
          </p>
          <p className="m-0">
            {BUSINESS_EXTENDED.shortLocation}
          </p>
        </div>
      </div>
    </footer>
  );
};
