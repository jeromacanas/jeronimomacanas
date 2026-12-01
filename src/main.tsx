import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import Index from './pages/Index';
import { detectLang } from './i18n';
import './index.css';

const root = document.getElementById('root')!;
const isHome = window.location.pathname === '/';
const lang = detectLang();

if (isHome && root.hasChildNodes() && lang === 'es') {
  // The home page is prerendered in Spanish at build time.
  hydrateRoot(root, <Index lang="es" />);
} else if (isHome) {
  root.textContent = '';
  createRoot(root).render(<Index lang={lang} />);
} else {
  root.textContent = '';
  createRoot(root).render(<App />);
}
