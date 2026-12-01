import React from 'react';
import '../styles/site.css';

/** Served by Firebase as 404.html for any path that has no page. Bilingual, no language switch. */
const NotFound = () => (
  <div className="site">
    <header className="nav">
      <div className="wrap nav__row">
        <a href="/" className="wordmark">
          Jerónimo Macanás
        </a>
      </div>
    </header>
    <main id="main" className="notfound">
      <div className="wrap">
        <p className="display notfound__code" aria-hidden="true">
          404
        </p>
        <h1 className="display notfound__title">Esta página no existe.</h1>
        <p className="notfound__en" lang="en">
          This page does not exist.
        </p>
        <div className="notfound__actions">
          <a href="/" className="btn btn--solid">
            Volver al inicio
          </a>
          <a href="/en/" className="btn btn--ghost" lang="en" hrefLang="en">
            Go to the English site
          </a>
        </div>
      </div>
    </main>
  </div>
);

export default NotFound;
