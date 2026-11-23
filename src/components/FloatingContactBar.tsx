import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, MessageCircle, MessageSquare } from 'lucide-react';
import { useContact } from '../context/ContactContext';
import { useSiteData } from '../lib/useSiteData';

/** Dock flotante translúcido de círculos en esquina inferior derecha (web y móvil). */
export function FloatingContactBar() {
  const { t } = useTranslation();
  const { open } = useContact();
  const { settings } = useSiteData();
  const { pathname } = useLocation();
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footerEl = document.getElementById('contact');
    if (!footerEl || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(
      (entries) => {
        setFooterVisible(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0.08 }
    );
    obs.observe(footerEl);
    return () => obs.disconnect();
  }, [pathname]);

  if (pathname === '/contacto' || pathname === '/admin') return null;

  const circleCls =
    'flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#33363b]/55 text-[#faf9f7] shadow-lg shadow-[#33363b]/20 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-white active:scale-95';

  return (
    <aside
      aria-label={t('cta.title')}
      style={{ zIndex: 9990 }}
      className={`fixed bottom-4 right-4 flex flex-col items-end gap-2.5 pb-[env(safe-area-inset-bottom)] transition-all duration-300 md:bottom-6 md:right-6 ${
        footerVisible ? 'pointer-events-none translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      {settings.emailEnabled && (
        <a
          href={`mailto:${settings.email}`}
          aria-label={t('cta.quickEmail')}
          title={t('cta.quickEmail')}
          className={circleCls}
        >
          <Mail className="h-4 w-4" />
        </a>
      )}

      {settings.whatsappEnabled && (
        <a
          href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          title="WhatsApp"
          className={circleCls}
        >
          <MessageCircle className="h-4 w-4" />
        </a>
      )}

      <button
        type="button"
        onClick={() => open()}
        aria-label={t('cta.open')}
        title={t('cta.open')}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-[var(--primary)]/85 text-white shadow-xl shadow-[#33363b]/25 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-[var(--primary)] active:scale-95"
      >
        <MessageSquare className="h-4 w-4" />
      </button>
    </aside>
  );
}
