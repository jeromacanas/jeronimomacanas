import React from 'react';
import { LangProvider, type Lang } from '@/i18n';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import About from '../components/About';
import Music from '../components/Music';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import CookieBanner from '../components/CookieBanner';
import '../styles/site.css';

const Index = ({ lang = 'es' }: { lang?: Lang }) => (
  <LangProvider initial={lang}>
    <div className="site">
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <About />
        <Music />
        <Contact />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  </LangProvider>
);

export default Index;
