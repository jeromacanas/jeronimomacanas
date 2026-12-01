import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { useLang } from '@/i18n';

const EMAIL = 'jeromacanas@gmail.com';

const socials = [
  { label: 'LinkedIn', handle: 'in/jmacanas', url: 'https://www.linkedin.com/in/jmacanas' },
  { label: 'X', handle: '@jeronimomacanas', url: 'https://x.com/jeronimomacanas' },
  { label: 'GitHub', handle: 'jeromacanas', url: 'https://github.com/jeromacanas' },
];

const Contact = () => {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="display contact__title">{t.contact.title}</h2>
        <p className="contact__body">{t.contact.body}</p>

        <div className="contact__mail">
          <a href={`mailto:${EMAIL}`} className="contact__email">{EMAIL}</a>
          <button type="button" className="btn btn--ghost contact__copy" onClick={copy} aria-live="polite">
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            <span>{copied ? t.contact.copied : t.contact.copy}</span>
          </button>
        </div>

        <ul className="socials">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="socials__link">
                <span className="socials__label">{s.label}</span>
                <span className="socials__handle">{s.handle}</span>
                <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" className="socials__icon" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Contact;
