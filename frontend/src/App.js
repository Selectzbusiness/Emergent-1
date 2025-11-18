import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import VisualShowcase from './components/VisualShowcase';
import CodeDemo from './components/CodeDemo';
import AIFeatures from './components/AIFeatures';
import Pricing from './components/Pricing';
import Addons from './components/Addons';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App bg-[#0d1117] min-h-screen">
      <Header />
      <main>
        <Hero />
        <VisualShowcase />
        <CodeDemo />
        <Features />
        <AIFeatures />
        <Pricing />
        <Addons />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;