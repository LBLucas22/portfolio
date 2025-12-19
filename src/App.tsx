import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Documentation from './components/Documentation';
import BTSSIOOptions from './components/BTSSIOOptions';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Documentation />
      <BTSSIOOptions />
      <Footer />
    </div>
  );
}

export default App;