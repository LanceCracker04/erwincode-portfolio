import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { TechStack } from './components/TechStack';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ParticlesBackground } from './components/ParticlesBackground';

export default function App() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 relative overflow-hidden font-sans">
      <div className="absolute inset-0 z-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(34, 211, 238, 0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute w-[400px] h-[400px] -top-20 -left-20 rounded-full z-0 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%)', filter: 'blur(40px)' }}></div>
      <div className="absolute w-[400px] h-[400px] -bottom-20 -right-20 rounded-full z-0 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)', filter: 'blur(40px)' }}></div>
      
      <ParticlesBackground />
      <Header />
      
      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <TechStack />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
