import React from 'react';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="mt-auto relative z-10 max-w-7xl mx-auto px-6 sm:px-12 w-full pb-8 pt-24 text-[10px] font-bold uppercase tracking-widest text-slate-500">
      <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-4 gap-4">
        <span className="mono tracking-widest">ERWIN_CODE_SITE // REV_{currentYear}.01</span>
        <span>SYSTEM_STATUS: <span className="text-cyan-400">OPTIMIZED</span></span>
        <span>DESIGNED BY RODRIGO</span>
      </div>
    </footer>
  );
};
