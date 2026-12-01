import React from 'react';
import { LangProvider } from '@/i18n';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import About from '../components/About';
import Music from '../components/Music';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import '../styles/site.css';

const Index = () => (
  <LangProvider>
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
    </div>
  </LangProvider>
);

export default Index;
