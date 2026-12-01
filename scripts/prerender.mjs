// Writes the server-rendered home page into dist/index.html.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const template = readFileSync(resolve(root, 'dist/index.html'), 'utf8');
const { render } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);

const marker = '<div id="root"></div>';
if (!template.includes(marker)) throw new Error('root marker not found in dist/index.html');

writeFileSync(resolve(root, 'dist/index.html'), template.replace(marker, `<div id="root">${render()}</div>`));
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });
console.log('prerendered dist/index.html');
