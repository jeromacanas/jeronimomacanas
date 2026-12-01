import React, { useEffect, useState } from 'react';
import { useLang, pathFor, type Lang } from '@/i18n';

const LangSwitch = () => {
  const { lang, setLang, t } = useLang();
  return (
    <div className="lang" role="group" aria-label={t.nav.lang}>
      {(['es', 'en'] as Lang[]).map((l) => (
        <a
          key={l}
          href={pathFor(l)}
          hrefLang={l}
          lang={l}
          aria-current={lang === l ? 'true' : undefined}
          onClick={(e) => {
            e.preventDefault();
            setLang(l);
          }}
        >
          {l === 'es' ? 'ES' : 'EN'}
        </a>
      ))}
    </div>
  );
};

const Header = () => {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const links = [
    ['#work', t.nav.work],
    ['#about', t.nav.about],
    ['#music', t.nav.music],
  ];

  return (
    <>
      <a className="skip" href="#main">{t.nav.skip}</a>
      <header className="nav" data-scrolled={scrolled || undefined}>
        <div className="wrap nav__row">
          <a href="#top" className="wordmark" aria-label="Jerónimo Macanás">
            Jerónimo Macanás
          </a>
          <nav className="nav__links" aria-label="Principal">
            {links.map(([href, label]) => (
              <a key={href} href={href} className="link">{label}</a>
            ))}
          </nav>
          <div className="nav__end">
            <LangSwitch />
            <a href="#contact" className="btn btn--ghost nav__cta">{t.nav.write}</a>
            <button
              type="button"
              className="nav__menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? t.nav.close : t.nav.menu}
            </button>
          </div>
        </div>
      </header>
      <div id="mobile-menu" className="sheet" data-open={open || undefined} hidden={!open}>
        <nav className="wrap sheet__links" aria-label={t.nav.menu}>
          {[...links, ['#contact', t.nav.contact]].map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Header;
