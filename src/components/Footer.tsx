import React from 'react';
import { useLang } from '@/i18n';
import { analyticsEnabled, openCookieSettings } from '@/analytics';

const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="wrap footer__row">
        <span>© {new Date().getFullYear()} Jerónimo Macanás</span>
        <span>{t.footer.place}</span>
        <span className="footer__links">
          {analyticsEnabled() && (
            <button type="button" className="link footer__btn" onClick={openCookieSettings}>
              {t.footer.cookies}
            </button>
          )}
          <a href="#top" className="link">{t.footer.top}</a>
        </span>
      </div>
    </footer>
  );
};

export default Footer;
