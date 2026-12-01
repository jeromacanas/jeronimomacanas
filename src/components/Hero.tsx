import React from 'react';
import { useLang } from '@/i18n';

const Hero = () => {
  const { t } = useLang();
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <h1 id="hero-title" className="display hero__title">
            <span className="rise" style={{ '--d': '0ms' } as React.CSSProperties}>Jerónimo</span>
            <span className="rise" style={{ '--d': '90ms' } as React.CSSProperties}>Macanás</span>
          </h1>
          <p className="hero__line rise" style={{ '--d': '220ms' } as React.CSSProperties}>{t.hero.line}</p>
          <div className="hero__actions rise" style={{ '--d': '300ms' } as React.CSSProperties}>
            <a href="#work" className="btn btn--solid">{t.hero.primary}</a>
            <a href="#contact" className="btn btn--ghost">{t.hero.secondary}</a>
          </div>
        </div>

        <figure className="hero__portrait reveal-img">
          <img
            src="/img/jeronimo.webp"
            srcSet="/img/jeronimo-720.webp 720w, /img/jeronimo.webp 1200w"
            sizes="(min-width: 960px) 36vw, 90vw"
            width={1200}
            height={1500}
            alt={t.hero.portraitAlt}
            {...{ fetchpriority: 'high' }}
          />
        </figure>
      </div>

      <div className="wrap">
        <dl className="facts">
          {t.hero.facts.map(([k, v]) => (
            <div key={k} className="facts__item">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
