import React from 'react';
import { renderToString } from 'react-dom/server';
import Index from './pages/Index';
import NotFound from './pages/NotFound';
import { dict, pathFor, SITE, type Lang } from './i18n';
import { structuredData } from './seo';

export const langs: Lang[] = ['es', 'en'];
export { SITE, pathFor };

export function render(lang: Lang) {
  return renderToString(<Index lang={lang} />);
}

export function meta(lang: Lang) {
  return { ...dict[lang].meta, url: `${SITE}${pathFor(lang)}`, jsonld: structuredData(lang) };
}

export function renderNotFound() {
  return renderToString(<NotFound />);
}
