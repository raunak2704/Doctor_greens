import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Leaf, ArrowRight } from 'lucide-react';
import { MAIN_NAV_ITEMS } from '../../data/navigation';
import { ROUTES } from '../../routes/paths';
import { BRAND_DATA } from '../../data/brand';
import { IconButton } from '../ui/IconButton';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Synchronize mobile drawer close on route change (React-compliant state derivation)
  const [prevPath, setPrevPath] = useState(location.pathname);
  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname);
    setMobileMenuOpen(false);
  }

  // Lock body scroll and handle Escape key when mobile menu is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      // Focus close button when drawer opens
      setTimeout(() => closeButtonRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Accessible Skip Link */}
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Subtle Botanical Announcement Bar */}
      <div className="bg-forest text-cream text-[11px] sm:text-xs py-1.5 px-4 text-center font-sans font-medium tracking-wide border-b border-forest-light/40">
        <div className="container-wide flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
          <span className="w-1.5 h-1.5 rounded-full bg-sage shrink-0" aria-hidden="true" />
          <span>Pure Indian Moringa • Sustainably Cultivated • 100% Plant-Based Nutrition</span>
        </div>
      </div>

      {/* Main Header Bar */}
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-forest/10 transition-colors">
        <div className="container-wide">
          <div className="flex items-center justify-between h-20 gap-4">
            {/* Brand Identity / Wordmark */}
            <Link
              to={ROUTES.HOME}
              className="flex items-center gap-2.5 sm:gap-3 text-forest group transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-green focus-visible:ring-offset-2 rounded-xs min-w-0"
              aria-label="Doctor Greens — Return to homepage"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-forest text-cream flex items-center justify-center transition-transform group-hover:scale-105 shrink-0 shadow-xs border border-forest-light">
                <Leaf className="w-4 h-4 sm:w-5 sm:h-5 text-sage" aria-hidden="true" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-serif text-xl sm:text-2xl lg:text-[1.65rem] font-bold tracking-tight text-forest leading-none truncate">
                  {BRAND_DATA.name}
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-charcoal-muted font-semibold mt-0.5 sm:mt-1 truncate">
                  Plant-Based Wellness
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Primary Navigation">
              {MAIN_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-sm font-medium tracking-wide transition-colors relative py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-green rounded-xs whitespace-nowrap ${
                      isActive
                        ? 'text-forest font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary-green after:rounded-full'
                        : 'text-charcoal-muted hover:text-forest'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Action Group: Cart & Mobile Menu Toggle */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <IconButton
                to={ROUTES.CART}
                icon={<ShoppingBag className="w-5 h-5" />}
                aria-label="Shopping Cart (0 items)"
                badge="0"
                variant="default"
                size="md"
              />

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden p-2 text-forest hover:bg-forest/5 rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-primary-green focus-visible:outline-none"
                aria-label="Open mobile navigation menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
              >
                <Menu className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop & Panel */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-forest/40 backdrop-blur-xs transition-opacity duration-200"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        >
          <div
            id="mobile-navigation-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-y-0 right-0 w-full max-w-xs bg-cream shadow-drawer border-l border-forest/15 flex flex-col p-6 overflow-y-auto animate-in slide-in-from-right duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-5 border-b border-forest/10">
              <div className="flex items-center gap-2.5 text-forest">
                <div className="w-8 h-8 rounded-full bg-forest text-cream flex items-center justify-center">
                  <Leaf className="w-4 h-4 text-sage" aria-hidden="true" />
                </div>
                <span className="font-serif text-xl font-bold tracking-tight">
                  {BRAND_DATA.name}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-forest hover:bg-forest/5 rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-primary-green focus-visible:outline-none"
                aria-label="Close mobile navigation menu"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col gap-1.5 py-6" aria-label="Mobile Navigation Links">
              {MAIN_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3.5 py-3 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-forest text-white font-semibold'
                        : 'text-charcoal hover:bg-forest/5'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 opacity-50" aria-hidden="true" />
                </NavLink>
              ))}
            </nav>

            {/* Mobile Drawer Footer */}
            <div className="mt-auto pt-6 border-t border-forest/10 text-xs text-charcoal-muted flex flex-col gap-1.5">
              <p className="font-semibold text-forest">{BRAND_DATA.name}</p>
              <p className="text-[11px] text-charcoal-light">{BRAND_DATA.legalName}</p>
              <p>Email: {BRAND_DATA.contactEmail}</p>
              <p>Phone: {BRAND_DATA.contactPhone}</p>
              <p className="text-[11px] text-charcoal-light mt-1">
                {BRAND_DATA.location}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
