import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

type Category = 'All Systems' | 'Business System' | 'Academic System' | 'Service Management' | 'Web Application';

interface Project {
  id: string;
  title: string;
  category: Category;
  description: string;
  techTags: string[];
  link: string;
  images: string[];
}

const projectsData: Project[] = [
  {
    id: '1',
    title: 'Enterprise Resource Planner',
    category: 'Business System',
    description: 'A comprehensive business system for managing inventory, human resources, and financial records with real-time analytics.',
    techTags: ['Laravel', 'MySQL', 'React', 'Tailwind'],
    link: '#',
    images: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000'
    ]
  },
  {
    id: '2',
    title: 'University Portal',
    category: 'Academic System',
    description: 'A modernized academic portal for students and faculty handling enrollments, grading, and course management.',
    techTags: ['PHP', 'MySQL', 'Bootstrap'],
    link: '#',
    images: [
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000'
    ]
  },
  {
    id: '3',
    title: 'TicketHub Service',
    category: 'Service Management',
    description: 'IT Service desk management software with robust ticketing workflows, SLA tracking, and resolution knowledge base.',
    techTags: ['Python', 'Django', 'React'],
    link: '#',
    images: [
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1000'
    ]
  },
  {
    id: '4',
    title: 'FinTech Dashboard',
    category: 'Web Application',
    description: 'A dark mode analytics dashboard for tracking personal finance, cryptocurrency assets, and spending habits.',
    techTags: ['Next.js', 'Tailwind', 'TypeScript'],
    link: '#',
    images: [
      'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1641375806497-3f37ab47864f?auto=format&fit=crop&q=80&w=1000'
    ]
  }
];

const categories: Category[] = [
  'All Systems',
  'Business System',
  'Academic System',
  'Service Management',
  'Web Application'
];

const ImageCarousel = ({ images }: { images: string[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="relative w-full h-64 sm:h-80 rounded-xl overflow-hidden group">
      <AnimatePresence initial={false}>
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-slate-900/30 transition-opacity opacity-0 group-hover:opacity-100" />
      
      {images.length > 1 && (
        <>
          <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 bg-slate-900/60 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-brand">
            <ChevronLeft size={20} />
          </button>
          <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 bg-slate-900/60 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-brand">
            <ChevronRight size={20} />
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, idx) => (
              <div key={idx} className={`w-2 h-2 rounded-full transition-colors ${idx === currentIndex ? 'bg-brand' : 'bg-white/50'}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('All Systems');

  const filteredProjects = projectsData.filter(
    (project) => activeCategory === 'All Systems' || project.category === activeCategory
  );

  return (
    <section id="projects" className="py-24 relative z-10 px-6 sm:px-12 max-w-7xl mx-auto">
      <div className="mb-12">
        <h2 className="text-3xl sm:text-4xl font-display font-bold mb-8">Selected Projects</h2>
        
        {/* Filter Bar */}
        <div className="flex flex-wrap gap-4 text-[10px] uppercase font-bold text-slate-500">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`transition-colors duration-300 ${
                activeCategory === category
                  ? 'text-cyan-400'
                  : 'hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-12">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                
                {/* Left: Carousel */}
                <div className="order-2 lg:order-1">
                  <ImageCarousel images={project.images} />
                </div>
                
                {/* Right: Details */}
                <div className="order-1 lg:order-2 flex flex-col justify-center h-full">
                  <div className="mb-4">
                    <span className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-2 block font-mono">{project.category}</span>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">{project.title}</h3>
                  </div>
                  
                  <p className="text-slate-400 font-light leading-relaxed mb-6 text-sm">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.techTags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="mt-auto">
                    <a
                      href={project.link}
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto py-2 px-6 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase hover:bg-cyan-500/10 transition-colors rounded-lg group"
                    >
                      View Case Study 
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};
