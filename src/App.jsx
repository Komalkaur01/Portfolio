import React from 'react';
import Navbar from './components/Navbar';
import BackgroundBlobs from './components/BackgroundBlobs';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Query from './components/Query';
import Contact from './components/Contact';


export default function App() {
  return (
    <div className="app">
      <BackgroundBlobs />

      <div className="container">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Query/>
        <Contact />

        <footer>© 2026 Komaldeep Kaur</footer>
      </div>
    </div>
  );
}
