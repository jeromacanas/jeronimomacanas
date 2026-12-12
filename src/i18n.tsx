import React, { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'es' | 'en';

export const SITE = 'https://jeronimomacanas.com';

export const dict = {
  es: {
    meta: {
      title: 'Jerónimo Macanás · Empresas de IA y música, desde Madrid',
      description:
        'Jerónimo Macanás, CEO y Chief AI Officer de JUMP AI Technologies. Proyectos: JUMP Discovery, VideoIntelligence, Giggy e Islas del Inglés.',
    },
    nav: { work: 'Proyectos', about: 'Sobre mí', music: 'Música', contact: 'Contacto', write: 'Escríbeme', menu: 'Menú', close: 'Cerrar', skip: 'Saltar al contenido', lang: 'Idioma' },
    hero: {
      line: 'Fundo empresas de inteligencia artificial en Madrid. El resto del tiempo, familia, amigos y música.',
      primary: 'Ver proyectos',
      secondary: 'Escríbeme',
      facts: [
        ['CEO y Chief AI Officer', 'JUMP AI Technologies'],
        ['Más de 20 años', 'creando empresas tecnológicas'],
        ['Ingeniero Industrial', 'ETSII Madrid, con formación ejecutiva en MIT y Stanford'],
      ],
      portraitAlt: 'Retrato de Jerónimo Macanás',
    },
    work: {
      title: 'Cuatro productos, cuatro públicos.',
      intro: 'De las plataformas de televisión a las aulas de Primaria. Lo que tienen en común: IA aplicada a un problema concreto.',
      visit: 'Visitar',
      shotAlt: 'Página de inicio de',
      projects: {
        jump: {
          field: 'Medios y TV',
          headline: 'La capa de inteligencia conectada para streaming y televisión.',
          body: 'Ayuda a equipos de streaming y TV a decidir qué mostrar, entender qué hace su audiencia y sacar inteligencia del vídeo.',
          points: ['Personalización y búsqueda semántica', 'BI nativa de medios con agente de datos', 'Metadatos del vídeo fotograma a fotograma'],
        },
        vi: {
          field: 'Seguridad',
          headline: 'Vigilancia por vídeo que entiende la escena.',
          body: 'Se conecta a las cámaras que ya existen y, en lugar de detectar movimiento, interpreta lo que ocurre.',
          points: ['Triaje de alarmas para centrales receptoras', 'Rondas virtuales con checklist y parte', 'En la nube europea o dentro de tus instalaciones'],
        },
        giggy: {
          field: 'Música en directo',
          headline: 'Conciertos en Madrid según tu música.',
          body: 'Eliges tus artistas favoritos y te recomienda los conciertos que encajan con tus gustos.',
          points: ['Agenda completa de Madrid', 'Recomendaciones por artista', 'Gratis y sin registro obligatorio'],
        },
        islas: {
          field: 'Educación',
          headline: 'El inglés de Primaria, isla a isla.',
          body: 'Un juego para 2.º, 3.º y 4.º de Primaria con Pico, un loro explorador que les habla en español.',
          points: ['Escuchan, hablan, leen y escriben', 'Sin anuncios, sin cuentas, sin internet', 'La voz no sale del dispositivo'],
        },
      },
    },
    about: {
      title: 'Dirijo empresas. Y también las construyo.',
      p1: 'Llevo más de veinte años creando empresas de tecnología, y sigo metiendo las manos en el código. He construido sistemas de recomendación para plataformas de streaming y televisión, análisis de vídeo a gran escala y los pipelines de datos que los alimentan, casi siempre sobre Google Cloud.',
      p2: 'Hoy aplico esa experiencia a la IA: en mis empresas, agentes de IA definen y construyen producto a partir de datos, y se ocupan del go‑to‑market, las redes sociales, la optimización de costes, los despliegues, el análisis de datos, lo legal y la investigación.',
      pathK: 'Trayectoria',
      path: [
        ['JUMP AI Technologies', 'Cofundador, CEO y Chief AI Officer'],
        ['De Silicon Valley a Madrid', 'Más de 20 años emprendiendo'],
        ['Ingeniero Industrial', 'ETSII, Universidad Politécnica de Madrid'],
        ['MIT y Stanford', 'Programas ejecutivos'],
      ],
      skillsTitle: 'Experiencia',
      skillsSub: 'De lo general a lo concreto.',
      tiers: [
        { k: 'Dirección', items: ['Fundar y dirigir empresas de tecnología', 'Decidir qué construir a partir de datos', 'Operar empresas con agentes de IA'] },
        { k: 'Sectores', items: ['Medios, streaming y TV', 'Seguridad y videovigilancia', 'Música en directo', 'Educación'] },
        { k: 'Especialidad', items: ['Sistemas de recomendación de contenido', 'Optimización del análisis de vídeo', 'Pipelines de datos avanzados', 'Google Cloud a fondo'] },
      ],
      stackK: 'Tecnología',
      stack: [
        { k: 'Inteligencia artificial', items: ['Arquitecturas agénticas', 'Agentes que operan la empresa', 'Gemini en Vertex AI y Claude', 'Gemma en local', 'Servidores MCP', 'Embeddings y búsqueda semántica'] },
        { k: 'Desarrollo', items: ['Python y FastAPI', 'TypeScript, React y Next.js', 'Swift y Kotlin'] },
        { k: 'Datos y cloud', items: ['Google Cloud: Cloud Run y Firebase', 'BigQuery y PostgreSQL', 'Docker y Terraform', 'RGPD en la nube'] },
        { k: 'Herramientas', items: ['Claude Code', 'Cursor'] },
      ],
    },
    music: {
      title: 'La música es mi segundo idioma.',
      body: 'Compongo, toco en directo y grabo en estudio con SUNOb, rock alternativo desde Madrid. Es lo que equilibra todo lo demás, y la razón de que exista Giggy.',
      tracksK: 'Canciones',
      listen: 'Escuchar en ReverbNation',
      apple: 'Apple Music',
      video: 'SUNOb, Bloodgame en directo en la sala Siroco',
      play: 'Ver el directo',
    },
    contact: {
      title: 'Hablemos.',
      body: 'Una idea de negocio, una colaboración musical o simple curiosidad: escríbeme.',
      copy: 'Copiar',
      copied: 'Copiado',
      copiedToast: 'Correo copiado al portapapeles',
    },
    footer: { place: 'Madrid', top: 'Volver arriba', cookies: 'Cookies' },
    cookies: {
      label: 'Aviso de cookies',
      text: 'Uso Google Analytics para saber cuántas personas visitan esta web y qué leen. Solo se activa si aceptas.',
      details:
        'Google Analytics guarda las cookies _ga y _ga_* durante un máximo de dos años. Los datos los trata Google, no se usan para publicidad y no se cruzan con otros servicios. Puedes cambiar tu decisión cuando quieras desde «Cookies», al pie de la página.',
      more: 'Más información',
      less: 'Menos información',
      accept: 'Aceptar',
      reject: 'Rechazar',
    },
  },
  en: {
    meta: {
      title: 'Jerónimo Macanás · AI companies and music, from Madrid',
      description:
        'Jerónimo Macanás, CEO and Chief AI Officer at JUMP AI Technologies. Projects: JUMP Discovery, VideoIntelligence, Giggy and Islas del Inglés.',
    },
    nav: { work: 'Work', about: 'About', music: 'Music', contact: 'Contact', write: 'Get in touch', menu: 'Menu', close: 'Close', skip: 'Skip to content', lang: 'Language' },
    hero: {
      line: 'I build artificial intelligence companies in Madrid. The rest of the time, family, friends and music.',
      primary: 'See the work',
      secondary: 'Get in touch',
      facts: [
        ['CEO and Chief AI Officer', 'JUMP AI Technologies'],
        ['20+ years', 'building technology companies'],
        ['Industrial Engineer', 'ETSII Madrid, executive education at MIT and Stanford'],
      ],
      portraitAlt: 'Portrait of Jerónimo Macanás',
    },
    work: {
      title: 'Four products, four audiences.',
      intro: 'From TV platforms to primary-school classrooms. What they share: AI applied to one concrete problem.',
      visit: 'Visit',
      shotAlt: 'Home page of',
      projects: {
        jump: {
          field: 'Media and TV',
          headline: 'The connected intelligence layer for streaming and TV.',
          body: 'Helps streaming and TV teams decide what to show, understand what audiences do and extract intelligence from video.',
          points: ['Personalisation and semantic search', 'Media-native BI with a data agent', 'Frame-by-frame video metadata'],
        },
        vi: {
          field: 'Security',
          headline: 'Video surveillance that understands the scene.',
          body: 'Connects to the cameras already in place and, instead of detecting motion, interprets what is happening.',
          points: ['Alarm triage for monitoring centres', 'Virtual patrols with checklist and report', 'EU cloud or on your own premises'],
        },
        giggy: {
          field: 'Live music',
          headline: 'Madrid gigs matched to your music.',
          body: 'Pick your favourite artists and it recommends the concerts that fit your taste.',
          points: ['The full Madrid listings', 'Recommendations by artist', 'Free, no sign-up required'],
        },
        islas: {
          field: 'Education',
          headline: 'Primary-school English, one island at a time.',
          body: 'A game for 7 to 10 year olds with Pico, an explorer parrot who speaks to them in Spanish.',
          points: ['Listening, speaking, reading, writing', 'No ads, no accounts, no internet', 'Voice never leaves the device'],
        },
      },
    },
    about: {
      title: 'I run companies. And I build them, too.',
      p1: "I've been building technology companies for more than twenty years, and I still get my hands into the code. I've built recommendation systems for streaming and TV platforms, large-scale video analysis and the data pipelines that feed them, mostly on Google Cloud.",
      p2: 'Today I apply that experience to AI: in my companies, AI agents define and build product from data, and handle go‑to‑market, social media, cost optimisation, deployments, data analysis, legal work and research.',
      pathK: 'Background',
      path: [
        ['JUMP AI Technologies', 'Co-founder, CEO and Chief AI Officer'],
        ['Silicon Valley to Madrid', '20+ years as a founder'],
        ['Industrial Engineer', 'ETSII, Universidad Politécnica de Madrid'],
        ['MIT and Stanford', 'Executive programmes'],
      ],
      skillsTitle: 'Experience',
      skillsSub: 'From broad to specific.',
      tiers: [
        { k: 'Leadership', items: ['Founding and running technology companies', 'Deciding what to build from data', 'Running companies with AI agents'] },
        { k: 'Sectors', items: ['Media, streaming and TV', 'Security and video surveillance', 'Live music', 'Education'] },
        { k: 'Expertise', items: ['Content recommendation systems', 'Optimising video analysis', 'Advanced data pipelines', 'Google Cloud in depth'] },
      ],
      stackK: 'Technology',
      stack: [
        { k: 'Artificial intelligence', items: ['Agentic architectures', 'Agents that run the company', 'Gemini on Vertex AI and Claude', 'Gemma, run locally', 'MCP servers', 'Embeddings and semantic search'] },
        { k: 'Development', items: ['Python and FastAPI', 'TypeScript, React and Next.js', 'Swift and Kotlin'] },
        { k: 'Data and cloud', items: ['Google Cloud: Cloud Run and Firebase', 'BigQuery and PostgreSQL', 'Docker and Terraform', 'GDPR in the cloud'] },
        { k: 'Tools', items: ['Claude Code', 'Cursor'] },
      ],
    },
    music: {
      title: 'Music is my second language.',
      body: "I compose, play live and record in the studio with SUNOb, alternative rock from Madrid. It balances everything else, and it's the reason Giggy exists.",
      tracksK: 'Songs',
      listen: 'Listen on ReverbNation',
      apple: 'Apple Music',
      video: 'SUNOb, Bloodgame live at Siroco',
      play: 'Watch the live set',
    },
    contact: {
      title: "Let's talk.",
      body: 'A business idea, a musical collaboration or plain curiosity: write to me.',
      copy: 'Copy',
      copied: 'Copied',
      copiedToast: 'Email copied to clipboard',
    },
    footer: { place: 'Madrid', top: 'Back to top', cookies: 'Cookies' },
    cookies: {
      label: 'Cookie notice',
      text: 'I use Google Analytics to learn how many people visit this site and what they read. It only runs if you accept.',
      details:
        'Google Analytics sets the _ga and _ga_* cookies for up to two years. Google processes the data; it is not used for advertising or combined with other services. You can change your choice at any time from "Cookies" at the bottom of the page.',
      more: 'More information',
      less: 'Less information',
      accept: 'Accept',
      reject: 'Reject',
    },
  },
};

type Dict = (typeof dict)['es'];

const LangContext = createContext<{ lang: Lang; t: Dict; setLang: (l: Lang) => void }>({
  lang: 'es',
  t: dict.es,
  setLang: () => {},
});

export const pathFor = (l: Lang) => (l === 'en' ? '/en/' : '/');

export const langFromPath = (pathname: string): Lang | null => {
  if (pathname === '/' || pathname === '/index.html') return 'es';
  if (/^\/en\/?(index\.html)?$/.test(pathname)) return 'en';
  return null;
};

/**
 * The language to show on a page whose path says `pathLang`.
 * An explicit ?lang= wins; on the Spanish home page a saved choice of English wins.
 * Browser language is not used, so crawlers always get the page the URL names.
 */
export function detectLang(pathLang: Lang): Lang {
  if (typeof window === 'undefined') return pathLang;
  try {
    const url = new URLSearchParams(window.location.search).get('lang');
    if (url === 'es' || url === 'en') return url;
    const saved = window.localStorage.getItem('lang');
    if (pathLang === 'es' && saved === 'en') return 'en';
  } catch {
    /* storage unavailable */
  }
  return pathLang;
}

export function LangProvider({ children, initial = 'es' }: { children: React.ReactNode; initial?: Lang }) {
  const [lang, setLangState] = useState<Lang>(initial);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem('lang', l);
    } catch {
      /* storage unavailable */
    }
  };

  useEffect(() => {
    const target = pathFor(lang) + window.location.hash;
    if (window.location.pathname + window.location.search + window.location.hash !== target) {
      window.history.replaceState(null, '', target);
    }
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${SITE}${pathFor(lang)}`);
  }, [lang]);

  useEffect(() => {
    const t = dict[lang];
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [lang]);

  return <LangContext.Provider value={{ lang, t: dict[lang], setLang }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
