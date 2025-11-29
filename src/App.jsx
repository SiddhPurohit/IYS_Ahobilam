import React, { useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Itinerary from './components/Itinerary';
import Logistics from './components/Logistics';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  // Smooth scroll behavior for anchor links
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
          behavior: 'smooth'
        });
      });
    });
  }, []);

  return (
    <div className="app">
      <Hero />
      <About />
      <Itinerary />
      <Logistics />
      <Gallery />
      <Footer />
    </div>
  );
}

export default App;
