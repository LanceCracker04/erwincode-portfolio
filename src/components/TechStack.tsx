import React from 'react';
import { motion } from 'motion/react';
import { Server, Layout, Wrench } from 'lucide-react';

const techs = [
  {
    category: 'Backend',
    icon: <Server className="text-brand-light" size={24} />,
    items: ['PHP', 'Python', 'Laravel', 'MySQL']
  },
  {
    category: 'Frontend',
    icon: <Layout className="text-brand-light" size={24} />,
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind']
  },
  {
    category: 'Tools',
    icon: <Wrench className="text-brand-light" size={24} />,
    items: ['GitHub', 'VS Code', 'Firebase']
  }
];

export const TechStack: React.FC = () => {
  return (
    <section id="tech" className="py-24 relative z-10 px-6 sm:px-12 max-w-7xl mx-auto">
      <div className="mb-12">
        <h3 className="text-[11px] font-bold uppercase text-slate-500 mb-4 tracking-widest font-mono text-center">Tech Ecosystem</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {techs.map((block, i) => (
          <motion.div
            key={block.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="mono text-[9px] text-slate-400 uppercase tracking-widest">{block.category}</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {block.items.map((item) => (
                <span 
                  key={item} 
                  className="tag"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
