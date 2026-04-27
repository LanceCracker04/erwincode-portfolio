import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative z-10 px-6 sm:px-12 max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-card p-6 sm:p-8 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="mb-6 relative z-10">
          <h3 className="text-[10px] uppercase font-bold text-slate-500 mb-3 tracking-widest font-mono text-center">Direct Contact</h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input 
              type="text" 
              id="name" 
              required
              placeholder="Full Name"
              className="w-full bg-white/5 border border-white/10 rounded-md p-2 text-[11px] outline-none focus:border-cyan-500/50 text-white placeholder-slate-500 transition-colors"
            />
            <input 
              type="email" 
              id="email" 
              required
              placeholder="Email Address"
              className="w-full bg-white/5 border border-white/10 rounded-md p-2 text-[11px] outline-none focus:border-cyan-500/50 text-white placeholder-slate-500 transition-colors"
            />
          </div>
          
          <textarea 
            id="projectInfo" 
            required
            rows={4}
            placeholder="Tell me about your project, timeline, and goals..."
            className="w-full bg-white/5 border border-white/10 rounded-md p-2 text-[11px] outline-none focus:border-cyan-500/50 text-white placeholder-slate-500 transition-colors resize-none"
          />

          <button 
            type="submit" 
            disabled={isSubmitting}
            className={`w-full py-2 rounded-md uppercase text-[10px] font-bold transition-colors ${
              success 
                ? 'bg-emerald-500 text-white' 
                : 'bg-white text-slate-900 hover:bg-cyan-400'
            }`}
          >
            {isSubmitting ? (
              <span className="animate-pulse">Sending...</span>
            ) : success ? (
              'Inquiry Sent!'
            ) : (
              'Send Inquiry'
            )}
          </button>
        </form>
      </motion.div>
    </section>
  );
};
