import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyAutomation from './components/WhyAutomation';
import Solution from './components/Solution';
import WhatIncluded from './components/WhatIncluded';
import UseCases from './components/UseCases';
import Benefits from './components/Benefits';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Pricing from './components/Pricing';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <WhyAutomation />
      <Solution />
      <WhatIncluded />
      <UseCases />
      <Benefits />
      <Testimonials />
      <FAQ />
      <Pricing />
      <FinalCTA />
      <Footer />
      <FloatingCTA />
    </div>
  );
}

export default App;