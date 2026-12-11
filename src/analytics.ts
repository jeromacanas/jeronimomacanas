/**
 * Google Analytics 4 with prior consent (Spanish LSSI / AEPD guidance).
 * gtag.js is only requested after the visitor accepts; until then nothing
 * is loaded and no cookie is set. Advertising features stay off.
 */

/** GA4 measurement ID, e.g. "G-XXXXXXXXXX". Empty disables analytics and the banner. */
export const GA_ID: string = 'G-GW6XMPV1Y3';

export type Choice = 'granted' | 'denied';

const KEY = 'consent.analytics';
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000; // ask again after 12 months
export const OPEN_SETTINGS_EVENT = 'cookie-settings:open';

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

export const analyticsEnabled = () => GA_ID !== '';

export function getChoice(): Choice | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const { v, t } = JSON.parse(raw) as { v: Choice; t: number };
    if ((v !== 'granted' && v !== 'denied') || Date.now() - t > MAX_AGE_MS) return null;
    return v;
  } catch {
    return null;
  }
}

export function setChoice(v: Choice) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ v, t: Date.now() }));
  } catch {
    /* storage unavailable: the choice applies to this visit only */
  }
  if (v === 'granted') loadAnalytics();
  else disableAnalytics();
}

let loaded = false;

export function loadAnalytics() {
  if (!analyticsEnabled() || typeof window === 'undefined') return;
  window[`ga-disable-${GA_ID}`] = false;
  if (loaded) {
    window.gtag?.('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  // gtag must push the arguments object itself, not an array.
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
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

export function disableAnalytics() {
  if (!analyticsEnabled() || typeof window === 'undefined') return;
  window[`ga-disable-${GA_ID}`] = true;
  window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
  // Remove any Google Analytics cookies already set on this domain.
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((name) => name === '_ga' || name.startsWith('_ga_'))
    .forEach((name) => {
      domains.forEach((d) => {
        document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`;
      });
    });
}

/** Records a page view after an in-page URL change (the language switch). */
export function trackPageView() {
  if (!loaded || !window.gtag || window[`ga-disable-${GA_ID}`]) return;
  window.gtag('event', 'page_view', {
    page_location: window.location.href,
    page_title: document.title,
  });
}

export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
