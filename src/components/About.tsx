import React from 'react';
import { useLang } from '@/i18n';

const About = () => {
  const { t } = useLang();
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="wrap about__grid">
        <h2 id="about-title" className="display about__title">{t.about.title}</h2>
        <div className="about__body">
          <p className="about__lead">{t.about.p1}</p>
          <p>{t.about.p2}</p>
        </div>
      </div>
      <div className="wrap">
        <ul className="rows">
          {t.about.rows.map(([k, title, sub]) => (
            <li key={k} className="rows__row">
              <span className="rows__k">{k}</span>
              <span className="rows__title">{title}</span>
              <span className="rows__sub">{sub}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default About;
