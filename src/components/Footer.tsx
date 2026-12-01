import React from 'react';
import { useLang } from '@/i18n';

const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="wrap footer__row">
        <span>© {new Date().getFullYear()} Jerónimo Macanás</span>
        <span>{t.footer.place}</span>
        <a href="#top" className="link">{t.footer.top}</a>
      </div>
    </footer>
  );
};

export default Footer;
