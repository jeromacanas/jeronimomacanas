import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import Index from './pages/Index';
import { detectLang, langFromPath } from './i18n';
import './index.css';

const root = document.getElementById('root')!;
const pathLang = langFromPath(window.location.pathname);

if (pathLang) {
  // "/" is prerendered in Spanish and "/en/" in English at build time.
  const lang = detectLang(pathLang);
  if (lang === pathLang && root.hasChildNodes()) {
    hydrateRoot(root, <Index lang={lang} />);
  } else {
    root.textContent = '';
    createRoot(root).render(<Index lang={lang} />);
  }
} else {
  root.textContent = '';
  createRoot(root).render(<App />);
}
