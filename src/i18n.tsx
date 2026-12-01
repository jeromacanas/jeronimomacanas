import React, { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'es' | 'en';

const dict = {
  es: {
    meta: {
      title: 'Jerónimo Macanás · Empresas de IA y música, desde Madrid',
      description:
        'Jerónimo Macanás, CEO y Chief AI Officer de JUMP AI Technologies. Proyectos: JUMP Discovery, VideoIntelligence, Giggy e Islas del Inglés.',
    },
    nav: { work: 'Proyectos', about: 'Sobre mí', music: 'Música', contact: 'Contacto', write: 'Escríbeme', menu: 'Menú', close: 'Cerrar', skip: 'Saltar al contenido', lang: 'Idioma' },
    hero: {
      line: 'Fundo empresas de inteligencia artificial en Madrid. El resto del tiempo, música.',
      primary: 'Ver proyectos',
      secondary: 'Escríbeme',
      facts: [
        ['CEO y Chief AI Officer', 'JUMP AI Technologies'],
        ['Más de 20 años', 'creando empresas tecnológicas'],
        ['Ingeniero Industrial', 'Formación ejecutiva en MIT y Stanford'],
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
      title: 'Estrategia, tecnología y criterio humano.',
      p1: 'Soy cofundador, CEO y Chief AI Officer de JUMP AI Technologies. Llevo más de veinte años lanzando y haciendo crecer empresas tecnológicas, de Silicon Valley a Madrid.',
      p2: 'Me interesan los productos con ADN tecnológico que resuelven algo real, y los equipos que los construyen.',
      rows: [
        ['Ahora', 'JUMP AI Technologies', 'Cofundador, CEO y Chief AI Officer'],
        ['Recorrido', 'De Silicon Valley a Madrid', 'Más de 20 años emprendiendo'],
        ['Formación', 'Ingeniero Industrial', 'Universidad Politécnica'],
        ['Ejecutiva', 'MIT y Stanford', 'Programas ejecutivos'],
      ],
      skillsTitle: 'En qué soy bueno',
      skillsIn: 'Se ve en',
      skills: [
        ['Crear y dirigir empresas', 'Estrategia, equipos y crecimiento de empresas tecnológicas, de la idea a la operación.', 'JUMP AI Technologies'],
        ['IA aplicada a producto', 'Agentes, búsqueda semántica y recomendación que llegan a producción, no a una demo.', 'JUMP Discovery, Giggy'],
        ['Vídeo y visión por computador', 'Entender qué ocurre en un vídeo, fotograma a fotograma, y convertirlo en datos útiles.', 'VideoIntelligence, JUMP Discovery'],
        ['Producto de principio a fin', 'Del problema al producto publicado, para empresas, consumidores y familias.', 'Giggy, Islas del Inglés'],
      ],
    },
    music: {
      title: 'La música es mi segundo idioma.',
      body: 'Compongo, toco en directo y grabo en estudio. Es lo que equilibra todo lo demás, y la razón de que exista Giggy.',
      player: 'Reproductor de música de Jerónimo Macanás',
    },
    contact: {
      title: 'Hablemos.',
      body: 'Una idea de negocio, una colaboración musical o simple curiosidad: escríbeme.',
      copy: 'Copiar',
      copied: 'Copiado',
      copiedToast: 'Correo copiado al portapapeles',
    },
    footer: { place: 'Madrid', top: 'Volver arriba' },
  },
  en: {
    meta: {
      title: 'Jerónimo Macanás · AI companies and music, from Madrid',
      description:
        'Jerónimo Macanás, CEO and Chief AI Officer at JUMP AI Technologies. Projects: JUMP Discovery, VideoIntelligence, Giggy and Islas del Inglés.',
    },
    nav: { work: 'Work', about: 'About', music: 'Music', contact: 'Contact', write: 'Get in touch', menu: 'Menu', close: 'Close', skip: 'Skip to content', lang: 'Language' },
    hero: {
      line: 'I build artificial intelligence companies in Madrid. The rest of the time, music.',
      primary: 'See the work',
      secondary: 'Get in touch',
      facts: [
        ['CEO and Chief AI Officer', 'JUMP AI Technologies'],
        ['20+ years', 'building technology companies'],
        ['Industrial Engineer', 'Executive education at MIT and Stanford'],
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
      title: 'Strategy, technology and human judgement.',
      p1: "I'm co-founder, CEO and Chief AI Officer at JUMP AI Technologies. For more than twenty years I've launched and grown technology companies, from Silicon Valley to Madrid.",
      p2: 'I care about products with technology in their DNA that solve something real, and about the teams who build them.',
      rows: [
        ['Now', 'JUMP AI Technologies', 'Co-founder, CEO and Chief AI Officer'],
        ['Path', 'Silicon Valley to Madrid', '20+ years as a founder'],
        ['Education', 'Industrial Engineer', 'Universidad Politécnica'],
        ['Executive', 'MIT and Stanford', 'Executive programmes'],
      ],
      skillsTitle: 'What I am good at',
      skillsIn: 'See it in',
      skills: [
        ['Building and running companies', 'Strategy, teams and growth for technology companies, from the idea to day-to-day operations.', 'JUMP AI Technologies'],
        ['AI in real products', 'Agents, semantic search and recommendation that reach production, not just a demo.', 'JUMP Discovery, Giggy'],
        ['Video and computer vision', 'Understanding what happens in a video, frame by frame, and turning it into useful data.', 'VideoIntelligence, JUMP Discovery'],
        ['Product, end to end', 'From the problem to a shipped product, for businesses, consumers and families.', 'Giggy, Islas del Inglés'],
      ],
    },
    music: {
      title: 'Music is my second language.',
      body: "I compose, play live and record in the studio. It balances everything else, and it's the reason Giggy exists.",
      player: 'Music player for Jerónimo Macanás',
    },
    contact: {
      title: "Let's talk.",
      body: 'A business idea, a musical collaboration or plain curiosity: write to me.',
      copy: 'Copy',
      copied: 'Copied',
      copiedToast: 'Email copied to clipboard',
    },
    footer: { place: 'Madrid', top: 'Back to top' },
  },
};

type Dict = (typeof dict)['es'];

const LangContext = createContext<{ lang: Lang; t: Dict; setLang: (l: Lang) => void }>({
  lang: 'es',
  t: dict.es,
  setLang: () => {},
});

function initialLang(): Lang {
  try {
    const url = new URLSearchParams(window.location.search).get('lang');
    if (url === 'es' || url === 'en') return url;
    const saved = window.localStorage.getItem('lang');
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en';
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem('lang', l);
    } catch {
      /* storage unavailable */
    }
  };

  useEffect(() => {
    const t = dict[lang];
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [lang]);

  return <LangContext.Provider value={{ lang, t: dict[lang], setLang }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
