import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import TechnologyBackground from './components/TechnologyBackground';
import './App.css';

function App() {
  // Dark mode is default
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    // Synchronize dark/light state with body class
    if (darkMode) {
      document.body.classList.remove('light');
    } else {
      document.body.classList.add('light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="relative min-h-screen text-slate-100 font-sans transition-colors duration-300 light:text-slate-800 bg-darkBg light:bg-lightBg overflow-x-clip">
      {/* Futuristic 3D Floating Technology & Particle Universe */}
      <TechnologyBackground darkMode={darkMode} />

      {/* Dynamic Navigation with Scroll Progress */}
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      {/* Main Single Page Sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>

      {/* Footer Branding */}
      <Footer />
    </div>
  );
}

export default App;
