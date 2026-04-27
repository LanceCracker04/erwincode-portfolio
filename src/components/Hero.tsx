import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Terminal } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen relative flex items-center justify-center pt-20 pb-12 z-10 px-6 sm:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 w-fit text-cyan-400 text-[11px] uppercase tracking-widest font-mono">
            <Terminal size={16} />
            <span>SYSTEMS ARCHITECT & DEV</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tighter leading-[0.9]">
            I'm <br/><span className="text-white">Erwin<br/>Rodrigo.</span>
          </h1>
          
          <p className="text-xs sm:text-sm text-slate-400 max-w-sm font-light leading-relaxed mb-2">
            Freelance Developer & Systems Builder based in Philippines. Crafting robust digital infrastructure for modern businesses.
          </p>
          
          <div className="flex flex-wrap gap-3 mt-2">
            <a href="#projects" className="inline-flex justify-center items-center gap-2 btn-cyan px-6 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wider transition-opacity hover:opacity-90">
              Explore Work <ArrowRight size={16} />
            </a>
            <a href="#contact" className="inline-flex justify-center items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wider border border-white/10 hover:bg-white/5 transition-colors text-white">
              Start Project
            </a>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-72 h-72 sm:w-96 sm:h-96">
            {/* Glowing background effects */}
            <div className="absolute inset-0 bg-brand/20 blur-[100px] rounded-full mix-blend-screen" />
            <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-blue-600/30 blur-[60px] rounded-full mix-blend-screen" />
            
            {/* Image Frame */}
            <div className="relative w-full h-full rounded-3xl p-1 bg-gradient-to-b from-brand/50 to-slate-800/50">
              <div className="w-full h-full rounded-2xl bg-slate-900 overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=1000&auto=format&fit=crop" 
                  alt="Erwin Rodrigo"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
              </div>
            </div>
            
            {/* Decorative Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 glass-card p-4 flex items-center gap-3"
            >
              <div className="w-3 h-3 rounded-full bg-brand-light animate-pulse" />
              <span className="text-sm font-medium">Available for work</span>
            </motion.div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
};
