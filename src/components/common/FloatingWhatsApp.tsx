import React from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_CONFIG } from '../../data/brand';
import { ROUTES } from '../../routes/paths';

export const FloatingWhatsApp: React.FC = () => {
  const { pathname } = useLocation();
  const hasMobileStickyBar = pathname === ROUTES.PRODUCT_MORINGA;

  const href = `https://wa.me/${WHATSAPP_CONFIG.waMeNumber}?text=${encodeURIComponent(
    WHATSAPP_CONFIG.defaultMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp (${WHATSAPP_CONFIG.displayPhone} — ${WHATSAPP_CONFIG.note})`}
      title={`WhatsApp: ${WHATSAPP_CONFIG.displayPhone} (${WHATSAPP_CONFIG.note})`}
      className={`fixed right-4 sm:right-6 z-30 inline-flex items-center gap-2 rounded-full bg-forest text-white px-4 py-3 shadow-dropdown border border-sage/30 hover:bg-primary-green transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-green focus-visible:ring-offset-2 ${
        hasMobileStickyBar ? 'bottom-20 md:bottom-6' : 'bottom-4 sm:bottom-6'
      }`}
    >
      <MessageCircle className="w-5 h-5 text-sage shrink-0" aria-hidden="true" />
      <span className="text-xs font-semibold tracking-wide hidden sm:inline">
        WhatsApp
      </span>
    </a>
  );
};
