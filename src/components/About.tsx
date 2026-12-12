import React from 'react';
import { useLang } from '@/i18n';

const About = () => {
  const { t } = useLang();
  const a = t.about;

  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="wrap about__grid">
        <h2 id="about-title" className="display about__title">
          {a.title.split(/(?<=\.)\s+/).map((line) => (
            <span key={line} className="about__line">
              {line}
            </span>
          ))}
        </h2>
        <div className="about__body">
          <p className="about__lead">{a.p1}</p>
          <p>{a.p2}</p>
        </div>
      </div>

      <div className="wrap skills">
        <div className="skills__head">
          <h3 className="display skills__title">{a.skillsTitle}</h3>
          <p className="skills__sub">{a.skillsSub}</p>
        </div>

        <div className="tiers">
          <div className="tier" data-level="0">
            <h4 className="tier__k">{a.pathK}</h4>
            <ul className="tier__items">
              {a.path.map(([title, sub]) => (
                <li key={title}>
                  <span className="path__title">{title}</span>
                  <span className="path__sub">{sub}</span>
                </li>
              ))}
            </ul>
          </div>

          {a.tiers.map((tier, i) => (
            <div key={tier.k} className="tier" data-level={Math.min(i + 1, 2)}>
              <h4 className="tier__k">{tier.k}</h4>
              <ul className="tier__items">
                {tier.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}

          <div className="tier" data-level="3">
            <h4 className="tier__k">{a.stackK}</h4>
            <div className="tier__items">
              {a.stack.map((g) => (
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
