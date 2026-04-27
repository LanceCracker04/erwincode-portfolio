import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Mail, GraduationCap, Briefcase, Github } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative z-10 px-6 sm:px-12 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="glass-card p-6 sm:p-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <div>
            <h3 className="text-[11px] font-bold uppercase text-slate-500 mb-4 tracking-widest font-mono">Who I Am</h3>
            <div className="space-y-4 text-slate-400 leading-relaxed font-light text-sm">
              <p>
                I am a passionate systems builder with a deep appreciation for structured code and scalable architectures. 
                My focus lies in bridging the gap between comprehensive backend systems and intuitive, modern frontends.
              </p>
              <p>
                Whether it's building business management systems, academic tools, or custom web applications, I enjoy solving complex structural 
                problems and delivering refined digital experiences. Every project is approached with a systematic mindset and an eye for polished design.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col justify-center">
            <h3 className="text-[11px] font-bold uppercase text-slate-500 mb-4 tracking-widest font-mono">Quick Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-slate-400">Email:</span>
                <a href="mailto:erwin03zxcv@gmail.com" className="text-cyan-400 hover:text-cyan-300 transition-colors">erwin03zxcv@gmail.com</a>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-slate-400">Location:</span>
                <span className="text-white">Philippines</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-slate-400">Education:</span>
                <span className="text-white">Freelance Developer</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-slate-400">Status:</span>
                <span className="text-emerald-400 flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Open to Opportunities
                </span>
              </div>
              
              <div className="flex justify-between items-center py-2">
                <span className="text-slate-400">GitHub:</span>
                <a href="https://github.com/erwincode" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors underline">github.com/erwincode</a>
              </div>
            </div>
          </div>
          
        </div>
      </motion.div>
    </section>
  );
};