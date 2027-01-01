import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Cookie } from 'lucide-react';
import { analyticsAvailable, getConsent, setConsent } from '../../lib/analytics';
import { useT } from '../../lib/i18n';
import { openExternal } from '../../lib/openExternal';

/**
 * Einwilligung fuer Google Analytics. Beide Knoepfe gleich gross und gleich
 * erreichbar (kein «Nudging»), kein Vorab-Laden. Erscheint nur im Web.
 */
export default function CookieBanner() {
  const t = useT();
  const [offen, setOffen] = useState<boolean>(() => analyticsAvailable() && getConsent() === null);

  useEffect(() => {
    const oeffnen = () => analyticsAvailable() && setOffen(true);
    window.addEventListener('path-consent-open', oeffnen);
    return () => window.removeEventListener('path-consent-open', oeffnen);
  }, []);

  if (!offen) return null;

  const waehlen = (c: 'granted' | 'denied') => {
    setConsent(c);
    setOffen(false);
  };

  // Portal direkt in <body>: die Startseite hat eigene Ebenen und Scroll-Container,
  // ein Banner im App-Baum lag dort hinter dem Inhalt (gemessen 01.01.2027).
  return createPortal(
    <div
      role="dialog"
      aria-live="polite"
      aria-label={t('Cookie-Einstellungen')}
      style={{
        background: 'var(--bg-overlay)', border: '1px solid var(--border-default)',
        backdropFilter: 'blur(16px) saturate(1.2)', WebkitBackdropFilter: 'blur(16px) saturate(1.2)',
        color: 'var(--text-1)',
        position: 'fixed', left: 16, right: 16, bottom: 'calc(16px + env(safe-area-inset-bottom, 0px))',
        maxWidth: 560, margin: '0 auto', zIndex: 2147483000, isolation: 'isolate',
        borderRadius: 'var(--radius-xl)', padding: '18px 20px',
        boxShadow: '0 12px 40px rgba(0,0,0,0.35)',
      }}
    >
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        <Cookie size={22} style={{ flexShrink: 0, marginTop: 2, opacity: 0.8 }} aria-hidden />
        <div style={{ fontSize: 14, lineHeight: 1.5 }}>
          <div style={{ fontWeight: 600, marginBottom: 4 }}>{t('Darf PATH anonyme Statistiken erheben?')}</div>
          <div style={{ color: 'var(--text-2)' }}>
            {t('Mit deiner Zustimmung nutzen wir Google Analytics, um zu sehen, welche Seiten genutzt werden. Dein Lebenslauf, dein Name und deine Eingaben werden dabei nie übermittelt. Du kannst die Wahl jederzeit in der Fusszeile oder im Konto ändern.')}{' '}
            <button
              type="button"
              onClick={() => openExternal('https://pixmatic.ch/datenschutz')}
              style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', textDecoration: 'underline', cursor: 'pointer', font: 'inherit' }}
            >
              {t('Datenschutzerklärung')}
            </button>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
        <button type="button" className="btn-glass" onClick={() => waehlen('denied')}
          style={{ flex: 1, justifyContent: 'center', padding: '11px 16px', fontWeight: 600 }}>
          {t('Ablehnen')}
        </button>
        <button type="button" className="btn-glass btn-primary" onClick={() => waehlen('granted')}
          style={{ flex: 1, justifyContent: 'center', padding: '11px 16px', fontWeight: 600 }}>
          {t('Zustimmen')}
        </button>
      </div>
    </div>,
    document.body,
  );
}
