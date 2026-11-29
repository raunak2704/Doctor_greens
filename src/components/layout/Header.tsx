import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, ArrowRight, User, LogOut } from 'lucide-react';
import { MAIN_NAV_ITEMS } from '../../data/navigation';
import { ROUTES } from '../../routes/paths';
import { BRAND_DATA } from '../../data/brand';
import { IconButton } from '../ui/IconButton';
import { useAuth, useCart } from '../../context';
import doctorGreensLogo from '../../assets/images/doctor-greens-logo.webp';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { itemCount } = useCart();
  const { isLoggedIn, user, logout } = useAuth();
  const cartAriaLabel = `Shopping Cart (${itemCount} ${itemCount === 1 ? 'item' : 'items'})`;
  const location = useLocation();
  const returnTo =
    location.pathname !== ROUTES.LOGIN && location.pathname !== ROUTES.SIGNUP
      ? location.pathname
      : ROUTES.HOME;
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Close mobile drawer on route change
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
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Top Announcement Bar */}
      <div className="bg-forest text-cream text-[11px] sm:text-xs py-1.5 px-4 text-center font-sans font-medium tracking-wide border-b border-forest-light/40">
        <div className="container-wide flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
          <span className="w-1.5 h-1.5 rounded-full bg-sage shrink-0" aria-hidden="true" />
          <span>Doctor Greens Moringa Tablets • 60 Tablets • 1000mg Leaf Extract</span>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-forest/10 transition-colors">
        <div className="container-wide">
          <div className="flex items-center justify-between h-20 gap-3 lg:gap-4">
            {/* Client Brand Logo */}
            <Link
              to={ROUTES.HOME}
              className="flex items-center gap-2.5 text-forest transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-green focus-visible:ring-offset-2 rounded-xs shrink-0"
              aria-label="Doctor Greens — Return to homepage"
            >
              <img
                src={doctorGreensLogo}
                alt="Doctor Greens logo"
                className="h-10 sm:h-11 w-auto object-contain mix-blend-multiply"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-4 xl:gap-6" aria-label="Primary Navigation">
              {MAIN_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-[13px] xl:text-sm font-medium tracking-wide transition-colors relative py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-green rounded-xs whitespace-nowrap ${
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

            {/* Action Group */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <div className="hidden lg:flex items-center gap-2 mr-1">
                {isLoggedIn && user ? (
                  <>
                    <span className="text-xs font-semibold text-forest bg-sage-light/70 border border-sage/40 px-2.5 py-1 rounded-full whitespace-nowrap">
                      Hi, {user.shortName}
                    </span>
                    <Link
                      to={ROUTES.ACCOUNT}
                      className="text-xs font-semibold text-forest hover:text-primary-green transition-colors px-2 py-1.5 whitespace-nowrap"
                    >
                      My Account
                    </Link>
                    <button
                      type="button"
                      onClick={logout}
                      className="text-xs font-semibold text-charcoal-muted hover:text-forest transition-colors px-2 py-1.5 cursor-pointer whitespace-nowrap"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <Link
                    to={ROUTES.LOGIN}
                    state={{ from: returnTo }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest border border-forest/25 hover:border-forest hover:bg-forest hover:text-white rounded-full px-3.5 py-1.5 transition-colors whitespace-nowrap"
                  >
                    <User className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Sign In</span>
                  </Link>
                )}
              </div>

              <IconButton
                to={ROUTES.CART}
                icon={<ShoppingBag className="w-5 h-5" />}
                aria-label={cartAriaLabel}
                badge={itemCount}
                variant="default"
                size="md"
              />

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 text-forest hover:bg-forest/5 rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-primary-green focus-visible:outline-none"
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

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-forest/40 backdrop-blur-xs transition-opacity duration-200"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        >
          <div
            id="mobile-navigation-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-y-0 right-0 w-full max-w-xs bg-cream shadow-drawer border-l border-forest/15 flex flex-col p-6 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-5 border-b border-forest/10">
              <img
                src={doctorGreensLogo}
                alt="Doctor Greens logo"
                className="h-9 w-auto object-contain mix-blend-multiply"
              />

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

            <nav className="flex flex-col gap-1.5 py-5" aria-label="Mobile Navigation Links">
              {MAIN_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors ${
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

            <div className="pt-4 border-t border-forest/10 flex flex-col gap-2">
              {isLoggedIn && user ? (
                <>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary-green px-3.5 m-0">
                    Hi, {user.shortName}
                  </p>
                  <Link
                    to={ROUTES.ACCOUNT}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3.5 py-3 rounded-lg text-base font-medium text-charcoal hover:bg-forest/5 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <User className="w-4 h-4 text-primary-green" aria-hidden="true" />
                      <span>My Account</span>
                    </span>
                    <ArrowRight className="w-4 h-4 opacity-50" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-2 px-3.5 py-3 rounded-lg text-base font-medium text-charcoal hover:bg-forest/5 transition-colors text-left cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 text-primary-green" aria-hidden="true" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <Link
                  to={ROUTES.LOGIN}
                  state={{ from: returnTo }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-forest text-white text-sm font-semibold hover:bg-primary-green transition-colors"
                >
                  <User className="w-4 h-4" aria-hidden="true" />
                  <span>Sign In</span>
                </Link>
              )}
            </div>

            <div className="mt-auto pt-5 border-t border-forest/10 text-xs text-charcoal-muted flex flex-col gap-1">
              <p className="font-semibold text-forest m-0">{BRAND_DATA.name}</p>
              <p className="text-[11px] text-charcoal-light m-0">{BRAND_DATA.legalName}</p>
              <p className="m-0">Email: {BRAND_DATA.contactEmail}</p>
              <p className="m-0">Phone: {BRAND_DATA.contactPhone}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
