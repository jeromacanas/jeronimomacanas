import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '@/i18n';

const projects = [
  { key: 'jump', name: 'JUMP Discovery', domain: 'jumpdiscovery.com', url: 'https://www.jumpdiscovery.com', img: 'jumpdiscovery' },
  { key: 'vi', name: 'VideoIntelligence', domain: 'videointelligence.es', url: 'https://www.videointelligence.es', img: 'videointelligence', en: { url: 'https://www.videointelligence.es/?lang=en', img: 'videointelligence-en' } },
  { key: 'giggy', name: 'Giggy', domain: 'giggy.es', url: 'https://www.giggy.es', img: 'giggy' },
  { key: 'islas', name: 'Islas del Inglés', domain: 'islasdelingles.es', url: 'https://www.islasdelingles.es', img: 'islasdelingles' },
] as const;

type Project = (typeof projects)[number] & { en?: { url: string; img: string } };

const Projects = () => {
  const { t, lang } = useLang();
  const localized = (p: Project) => (lang === 'en' && p.en ? { ...p, ...p.en } : p);

  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="wrap work__head">
        <h2 id="work-title" className="display work__title">{t.work.title}</h2>
        <p className="work__intro">{t.work.intro}</p>
      </div>

      <div className="wrap">
        <ol className="index">
          {projects.map((p, i) => (
            <li key={p.key}>
              <a href={`#p-${p.key}`} className="index__row" data-project={p.key}>
                <span className="index__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="index__name">{p.name}</span>
                <span className="index__field">{t.work.projects[p.key].field}</span>
                <span className="index__swatch" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </div>

      <div className="stack">
        {projects.map((raw, i) => {
          const p = localized(raw as Project);
          const copy = t.work.projects[p.key];
          return (
            <article
              key={p.key}
              id={`p-${p.key}`}
              className="panel"
              data-project={p.key}
              style={{ '--i': i } as React.CSSProperties}
              aria-labelledby={`p-${p.key}-name`}
            >
              <div className="panel__inner">
                <div className="panel__text">
                  <p className="panel__meta">
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    <span>{copy.field}</span>
                  </p>
                  <h3 id={`p-${p.key}-name`} className="display panel__name">{p.name}</h3>
                  <p className="panel__headline">{copy.headline}</p>
                  <p className="panel__body">{copy.body}</p>
                  <ul className="panel__points">
                    {copy.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="panel__link">
                    <span>
                      {t.work.visit} <span className="panel__domain">{p.domain}</span>
                    </span>
                    <span className="panel__icon" aria-hidden="true">
                      <ArrowUpRight size={18} strokeWidth={1.75} />
                    </span>
                  </a>
                </div>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="panel__shot" tabIndex={-1} aria-hidden="true">
                  <img
                    src={`/work/${p.img}.webp`}
                    srcSet={`/work/${p.img}-800.webp 800w, /work/${p.img}.webp 1600w`}
                    sizes="(min-width: 960px) 56vw, 92vw"
                    width={1600}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    alt={`${t.work.shotAlt} ${p.name}`}
                  />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
