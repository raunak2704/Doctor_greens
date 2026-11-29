import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_CONFIG } from '../../data/brand';
import { ROUTES } from '../../routes/paths';

export const FloatingWhatsApp: React.FC = () => {
  const { pathname } = useLocation();
  const isHome = pathname === ROUTES.HOME;
  const hasMobileStickyBar = pathname === ROUTES.PRODUCT_MORINGA;
  const [pastHeroTrust, setPastHeroTrust] = useState(false);

  useEffect(() => {
    if (!isHome) return;

    const updateVisibility = () => {
      const trustEl = document.getElementById('home-trust-strip');
      if (!trustEl) {
        setPastHeroTrust(window.scrollY > 560);
        return;
      }
      const rect = trustEl.getBoundingClientRect();
      // Hide while hero and trust strip remain in view; reveal once scrolled cleanly past them
      setPastHeroTrust(rect.bottom <= 0);
    };

    const rafId = window.requestAnimationFrame(updateVisibility);
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, [isHome]);

  const visible = !isHome || pastHeroTrust;

  const href = `https://wa.me/${WHATSAPP_CONFIG.waMeNumber}?text=${encodeURIComponent(
    WHATSAPP_CONFIG.defaultMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp (${WHATSAPP_CONFIG.displayPhone} — ${WHATSAPP_CONFIG.note})`}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      title={`WhatsApp: ${WHATSAPP_CONFIG.displayPhone} (${WHATSAPP_CONFIG.note})`}
      className={`fixed right-4 sm:right-6 z-30 inline-flex items-center justify-center sm:gap-2 rounded-full bg-forest text-white w-11 h-11 p-0 sm:w-auto sm:h-auto sm:px-4 sm:py-2.5 shadow-dropdown border border-sage/30 hover:bg-primary-green transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-green focus-visible:ring-offset-2 ${
        hasMobileStickyBar ? 'bottom-24 md:bottom-6' : 'bottom-4 sm:bottom-6'
      } ${visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-3 pointer-events-none'}`}
    >
      <MessageCircle className="w-5 h-5 text-sage shrink-0" aria-hidden="true" />
      <span className="text-xs font-semibold tracking-wide hidden sm:inline">
        WhatsApp
      </span>
    </a>
  );
};
