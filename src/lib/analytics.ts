/**
 * Google Analytics (GA4) nur mit Einwilligung — und ohne persoenliche Daten.
 *
 * Grundsaetze (Stefan, 01.01.2027: «Wichtig ist, dass die persoenlichen Daten
 * nicht ausgelesen werden»):
 *  - Vor der Zustimmung wird von Google NICHTS geladen (kein Skript, kein Cookie).
 *  - In den nativen Apps (Capacitor) gibt es gar kein Google Analytics.
 *  - Google bekommt nie die echte Adresse und nie den echten Seitentitel:
 *    gesendet wird nur der Routenname ("/editor", "/shared") ohne Query,
 *    Tokens oder IDs, und ein fester Titel je Route. Ein geteilter Lebenslauf
 *    setzt z. B. den Namen der Person in document.title — der geht so nie raus.
 *  - Google Signals und Werbepersonalisierung sind aus, automatische
 *    Seitenaufrufe ebenfalls (wir senden nur den bereinigten Aufruf).
 *  - Widerruf jederzeit (Fusszeile «Cookie-Einstellungen», Konto → Datenschutz);
 *    danach werden die _ga-Cookies geloescht.
 */
import { Capacitor } from '@capacitor/core';

export const GA_ID = 'G-T5SJLKKZJQ';
const STORAGE_KEY = 'path-consent-analytics';
export type Consent = 'granted' | 'denied';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Start',
  '/editor': 'Editor',
  '/preview': 'Vorschau',
  '/account': 'Konto',
  '/tracker': 'Bewerbungen',
  '/shared': 'Geteilter Lebenslauf',
  '/auth': 'Anmeldung',
  '/auth/callback': 'Anmeldung',
};

let geladen = false;

export function analyticsAvailable(): boolean {
  if (typeof window === 'undefined' || Capacitor.isNativePlatform()) return false;
  // Vorgerendertes HTML (scripts/prerender.mjs besucht /?prerender=1) darf keinen
  // Banner enthalten: er stuende sonst als tote Kopie neben dem echten im <body>.
  if (new URLSearchParams(window.location.search).has('prerender')) return false;
  return true;
}

export function getConsent(): Consent | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

/** Nur der Routenname aus dem Hash (HashRouter), ohne Query, Tokens oder IDs. */
export function sanitizedRoute(hash: string = window.location.hash): string {
  const pfad = (hash.replace(/^#/, '').split('?')[0] || '/').split('#')[0];
  const teile = pfad.split('/').filter(Boolean);
  // Nur bekannte, feste Segmente behalten; alles, was wie eine Kennung aussieht, faellt weg.
  const fest = teile.filter((s) => /^[a-z-]{2,20}$/.test(s)).slice(0, 2);
  const route = '/' + fest.join('/');
  return ROUTE_TITLES[route] ? route : fest.length ? '/' + fest[0] : '/';
}

function pageFields() {
  const route = sanitizedRoute();
  return {
    page_location: window.location.origin + route,
    page_path: route,
    page_title: 'PATH – ' + (ROUTE_TITLES[route] ?? 'Seite'),
    page_referrer: '',
  };
}

function trackPage() {
  if (!geladen || !window.gtag) return;
  const f = pageFields();
  window.gtag('set', f); // gilt fuer alle folgenden Treffer, auch automatische
  window.gtag('event', 'page_view', f);
}

function loadGtag() {
  if (geladen || !analyticsAvailable()) return;
  geladen = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    ...pageFields(),
  });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  window.addEventListener('hashchange', trackPage);
  trackPage();
}

function deleteGaCookies() {
  const domains = ['', window.location.hostname, '.' + window.location.hostname.split('.').slice(-2).join('.')];
  document.cookie.split(';').map((c) => c.trim().split('=')[0]).filter((n) => /^_ga/.test(n)).forEach((name) => {
    domains.forEach((d) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? '; domain=' + d : ''}`;
    });
  });
}

export function setConsent(c: Consent) {
  try {
    localStorage.setItem(STORAGE_KEY, c);
  } catch { /* Privatmodus: dann eben nur fuer diese Sitzung */ }
  if (c === 'granted') {
    loadGtag();
  } else {
    if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' });
    // GA4-Standard: window['ga-disable-<ID>'] stoppt jede weitere Uebertragung
    (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = true;
    deleteGaCookies();
  }
  window.dispatchEvent(new CustomEvent('path-consent-changed', { detail: c }));
}

/** Beim Start: nur laden, wenn frueher ausdruecklich zugestimmt wurde. */
export function initAnalytics() {
  if (analyticsAvailable() && getConsent() === 'granted') loadGtag();
}

/** Banner erneut zeigen (Fusszeile / Konto → «Cookie-Einstellungen»). */
export function openConsentSettings() {
  window.dispatchEvent(new CustomEvent('path-consent-open'));
}
