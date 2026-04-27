import React from 'react';
import { motion } from 'motion/react';
import { Globe, Database, Cpu } from 'lucide-react';

const services = [
  {
    title: 'Web Development',
    description: 'Building responsive, modern, and high-performance web applications tailored to your business needs.',
    icon: <Globe className="text-brand-light" size={32} />
  },
  {
    title: 'Backend Development',
    description: 'Designing reliable server-side architecture and robust APIs to power your digital products.',
    icon: <Database className="text-brand-light" size={32} />
  },
  {
    title: 'System Development',
    description: 'Creating comprehensive business systems (ERP, CRM) to automate and streamline your operations.',
    icon: <Cpu className="text-brand-light" size={32} />
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 relative z-10 px-6 sm:px-12 max-w-7xl mx-auto">
      <div className="mb-12 text-center">
         <h3 className="text-[11px] font-bold uppercase text-slate-500 tracking-widest font-mono">What I Do</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="group relative"
          >
            {/* Glowing background effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/20 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 rounded-2xl" />
            
            <div className="glass-card p-6 h-full relative border border-white/10 transition-colors duration-300 group-hover:border-cyan-500/30 z-10 overflow-hidden text-center flex flex-col items-center">
              
              <div className="text-cyan-400 mb-4">
                {service.icon}
              </div>
              
              <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-wide">{service.title}</h3>
              <p className="text-[11px] text-slate-400 font-light leading-relaxed max-w-[200px]">{service.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
