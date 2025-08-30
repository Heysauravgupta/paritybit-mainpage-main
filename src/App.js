import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import SecurityCarousel from './components/SecurityCarousel';
import About from './components/About';
import Careers from './components/Careers';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Services />
        <SecurityCarousel />
        <About />
        <Careers />
        <Contact />
      </main>
      <Chatbot />
    </div>
  );
}

export default App; 