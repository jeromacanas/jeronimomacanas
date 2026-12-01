import { dict, pathFor, SITE, type Lang } from './i18n';

const PERSON_ID = `${SITE}/#person`;

const projects = [
  { key: 'jump', name: 'JUMP Discovery', url: 'https://www.jumpdiscovery.com' },
  { key: 'vi', name: 'VideoIntelligence', url: 'https://www.videointelligence.es' },
  { key: 'giggy', name: 'Giggy', url: 'https://www.giggy.es' },
  { key: 'islas', name: 'Islas del Inglés', url: 'https://www.islasdelingles.es' },
] as const;

export const sameAs = [
  'https://www.linkedin.com/in/jmacanas',
  'https://x.com/jeronimomacanas',
  'https://github.com/jeromacanas',
  'https://legacy.reverbnation.com/sunob',
];

/** schema.org graph describing the person, the work and the music, in one language. */
export function structuredData(lang: Lang) {
  const t = dict[lang];
  const url = `${SITE}${pathFor(lang)}`;
  const knowsAbout = [
    ...t.about.tiers.flatMap((tier) => tier.items),
    ...t.about.stack.flatMap((g) => g.items),
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${url}#page`,
        url,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: lang,
        mainEntity: { '@id': PERSON_ID },
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Jerónimo Macanás',
        url: `${SITE}/`,
        image: `${SITE}/img/jeronimo.webp`,
        description: t.about.p1,
        jobTitle: lang === 'es' ? 'Cofundador, CEO y Chief AI Officer' : 'Co-founder, CEO and Chief AI Officer',
        worksFor: { '@type': 'Organization', name: 'JUMP AI Technologies' },
        alumniOf: [
          {
            '@type': 'CollegeOrUniversity',
            name: 'Escuela Técnica Superior de Ingenieros Industriales, Universidad Politécnica de Madrid',
          },
          { '@type': 'CollegeOrUniversity', name: 'Massachusetts Institute of Technology' },
          { '@type': 'CollegeOrUniversity', name: 'Stanford University' },
        ],
        hasOccupation: {
          '@type': 'Occupation',
          name: lang === 'es' ? 'Ingeniero Industrial' : 'Industrial Engineer',
        },
        address: { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' },
        knowsAbout,
        sameAs,
      },
      ...projects.map((p) => ({
        '@type': 'WebApplication',
        '@id': `${p.url}/#app`,
        name: p.name,
        url: p.url,
        description: t.work.projects[p.key].headline,
        applicationCategory: t.work.projects[p.key].field,
        creator: { '@id': PERSON_ID },
      })),
      {
        '@type': 'MusicGroup',
        name: 'SUNOb',
        genre: lang === 'es' ? 'Rock alternativo' : 'Alternative rock',
        url: 'https://legacy.reverbnation.com/sunob',
        foundingLocation: { '@type': 'Place', name: 'Madrid' },
        member: { '@id': PERSON_ID },
      },
    ],
  };
}
