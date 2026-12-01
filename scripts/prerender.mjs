// Prerenders the home page in each language and writes sitemap.xml.
//   dist/index.html     Spanish, served at /
//   dist/en/index.html  English, served at /en/
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const template = readFileSync(resolve(dist, 'index.html'), 'utf8');
const { render, renderNotFound, meta, langs, pathFor, SITE } = await import(
  pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href
);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const ogLocale = { es: 'es_ES', en: 'en_US' };

function replaceOnce(html, pattern, value, label) {
  if (!pattern.test(html)) throw new Error(`prerender: ${label} not found in index.html`);
  return html.replace(pattern, value);
}

for (const lang of langs) {
  const m = meta(lang);
  const other = lang === 'es' ? 'en' : 'es';
  let html = template;

  html = replaceOnce(html, /<html lang="[^"]*">/, `<html lang="${lang}">`, 'html lang');
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`, 'title');
  html = replaceOnce(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(m.description)}" />`, 'description');
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${m.url}" />`, 'canonical');
  html = replaceOnce(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${m.url}" />`, 'og:url');
  html = replaceOnce(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(m.description)}" />`, 'og:description');
  html = replaceOnce(html, /<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${ogLocale[lang]}" />`, 'og:locale');
  html = replaceOnce(html, /<meta property="og:locale:alternate" content="[^"]*" \/>/, `<meta property="og:locale:alternate" content="${ogLocale[other]}" />`, 'og:locale:alternate');

  const jsonld = JSON.stringify(m.jsonld).replace(/</g, '\\u003c');
  html = replaceOnce(html, /<\/head>/, `  <script type="application/ld+json">${jsonld}</script>\n  </head>`, 'head end');
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${render(lang)}</div>`, 'root');

  const outDir = resolve(dist, pathFor(lang).slice(1));
  mkdirSync(outDir, { recursive: true });
  writeFileSync(resolve(outDir, 'index.html'), html);
  console.log(`prerendered ${pathFor(lang)} (${lang})`);
}

// 404.html: bilingual, not indexed, no canonical or language alternates.
{
  let html = template;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, '<title>Página no encontrada · Page not found · Jerónimo Macanás</title>', 'title');
  html = replaceOnce(html, /<meta name="description" content="[^"]*" \/>/, '<meta name="robots" content="noindex" />', 'description');
  html = html.replace(/\s*<link rel="(canonical|alternate)"[^>]*\/>/g, '');
  html = html.replace(/\s*<meta property="og:url"[^>]*\/>/, '');
  html = html.replace(/\s*<link rel="preload" as="image"[^>]*\/>/, '');
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${renderNotFound()}</div>`, 'root');
  writeFileSync(resolve(dist, '404.html'), html);
  console.log('prerendered 404.html');
}

const today = new Date().toISOString().slice(0, 10);
const alternates = langs
  .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${pathFor(l)}" />`)
  .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/" />`)
  .join('\n');
const urls = langs
  .map((l) => `  <url>\n    <loc>${SITE}${pathFor(l)}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n  </url>`)
  .join('\n');
writeFileSync(
  resolve(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
);
console.log('wrote sitemap.xml');

rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });
