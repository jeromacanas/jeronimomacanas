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
      <div className="wrap skills">
        <div className="skills__head">
          <h3 className="display skills__title">{t.about.skillsTitle}</h3>
          <p className="skills__sub">{t.about.skillsSub}</p>
        </div>
        <div className="tiers">
          {t.about.tiers.map((tier, i) => (
            <div key={tier.k} className="tier" data-level={i + 1}>
              <h4 className="tier__k">{tier.k}</h4>
              <ul className="tier__items">
                {tier.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="tier" data-level="3">
            <h4 className="tier__k">{t.about.stackK}</h4>
            <div className="tier__items">
              {t.about.stack.map((g) => (
                <div key={g.k} className="group">
                  <h5 className="group__k">{g.k}</h5>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
