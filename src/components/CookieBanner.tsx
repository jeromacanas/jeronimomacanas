import React, { useEffect, useRef, useState } from 'react';
import { useLang } from '@/i18n';
import {
  analyticsEnabled,
  getChoice,
  loadAnalytics,
  setChoice,
  trackPageView,
  OPEN_SETTINGS_EVENT,
  type Choice,
} from '@/analytics';

/** Consent notice for Google Analytics. Rendered only in the browser, after hydration. */
const CookieBanner = () => {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const firstLang = useRef(true);

  useEffect(() => {
    if (!analyticsEnabled()) return;
    const choice = getChoice();
    if (choice === 'granted') loadAnalytics();
    else if (choice === null) setOpen(true);

    const reopen = () => {
      setDetails(false);
      setOpen(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, reopen);
  }, []);

  // The language switch changes the URL in place: count it as a page view
  // once the provider has updated the title.
  useEffect(() => {
    if (firstLang.current) {
      firstLang.current = false;
      return;
    }
    const id = window.setTimeout(trackPageView, 0);
    return () => window.clearTimeout(id);
  }, [lang]);

  if (!open) return null;

  const decide = (v: Choice) => {
    setChoice(v);
    setOpen(false);
  };

  return (
    <section className="consent" role="region" aria-label={t.cookies.label}>
      <p className="consent__text">{t.cookies.text}</p>
      {details && <p className="consent__details">{t.cookies.details}</p>}
      <button type="button" className="consent__more link" onClick={() => setDetails((d) => !d)} aria-expanded={details}>
        {details ? t.cookies.less : t.cookies.more}
      </button>
      <div className="consent__actions">
        <button type="button" className="btn btn--ghost" onClick={() => decide('denied')}>
          {t.cookies.reject}
        </button>
        <button type="button" className="btn btn--ghost" onClick={() => decide('granted')}>
          {t.cookies.accept}
        </button>
      </div>
    </section>
  );
};

export default CookieBanner;
