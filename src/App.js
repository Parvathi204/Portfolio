import React from 'react';
import ScrollProgress from './components/ScrollProgress';
import Nav           from './components/Nav';
import Hero          from './components/Hero';
import About         from './components/About';
import Skills        from './components/Skills';
import Certifications from './components/Certifications';
import Experience    from './components/Experience';
import Projects      from './components/Projects';
import Achievements  from './components/Achievements';
import Contact       from './components/Contact';
import Footer        from './components/Footer';

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Certifications />
      <Experience />
      <Projects />
      <Achievements />
      <Contact />
      <Footer />
    </>
  );
}
