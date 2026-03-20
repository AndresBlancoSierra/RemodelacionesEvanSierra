'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { projects } from '@/data/content';

export default function Projects() {
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [showBefore, setShowBefore] = useState<Record<number, boolean>>({});
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = (index: number) => {
    setActiveProject(index);
    setCurrentIndex(0);
  };

  const closeModal = () => {
    setActiveProject(null);
  };

  const nextProject = () => {
    setActiveProject((prev) => 
      prev !== null ? (prev + 1) % projects.length : null
    );
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setActiveProject((prev) => 
      prev !== null ? (prev - 1 + projects.length) % projects.length : null
    );
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const toggleBeforeAfter = (projectId: number) => {
    setShowBefore((prev) => ({
      ...prev,
      [projectId]: !prev[projectId],
    }));
  };

  return (
    <section id="proyectos" className="section-padding bg-marble-50">
      <div className="container-elegant">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-gold-600 text-sm tracking-[0.2em] uppercase font-medium">
            Portafolio
          </span>
          <h2 className="font-display text-5xl md:text-6xl text-marble-900 mt-4 mb-6 tracking-wide">
            Proyectos que inspiran
          </h2>
          <div className="divider-gold mx-auto mb-6" />
          <p className="text-marble-600 text-lg leading-relaxed">
            Cada proyecto es una historia única de transformación. 
            Descubre cómo hemos convertido espacios en ambientes de lujo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
              onClick={() => openModal(index)}
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
                <Image
                  src={showBefore[project.id] ? project.before : project.after}
                  alt={`${project.title} - ${showBefore[project.id] ? 'Antes' : 'Después'}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-marble-900/80 via-transparent to-transparent" />
                
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-marble-800">
                    {project.category}
                  </span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleBeforeAfter(project.id);
                  }}
                  className="absolute bottom-4 left-4 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full 
                             text-xs font-medium text-marble-800 hover:bg-white transition-colors
                             flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-gold-500" />
                  {showBefore[project.id] ? 'Ver Después' : 'Ver Antes'}
                </button>

                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center">
                    <span className="text-white text-lg">→</span>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-serif text-2xl font-medium text-marble-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-marble-500 text-sm mb-3">
                  📍 {project.location}
                </p>
                <p className="text-marble-600 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeProject !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-marble-900/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative max-w-5xl w-full bg-white rounded-3xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-marble-100 
                           flex items-center justify-center hover:bg-marble-200 transition-colors"
              >
                <X size={20} />
              </button>

              <button
                onClick={prevProject}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full 
                           bg-white/90 flex items-center justify-center hover:bg-white transition-colors shadow-lg"
              >
                <ChevronLeft size={24} />
              </button>

              <button
                onClick={nextProject}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full 
                           bg-white/90 flex items-center justify-center hover:bg-white transition-colors shadow-lg"
              >
                <ChevronRight size={24} />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="relative aspect-square md:aspect-auto">
                  <Image
                    src={projects[activeProject].after}
                    alt={projects[activeProject].title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <span className="text-gold-600 text-sm tracking-wider uppercase font-medium">
                    {projects[activeProject].category}
                  </span>
                  <h3 className="font-serif text-3xl font-medium text-marble-900 mt-2 mb-4">
                    {projects[activeProject].title}
                  </h3>
                  <p className="text-marble-500 mb-2">
                    📍 {projects[activeProject].location}
                  </p>
                  <p className="text-marble-600 leading-relaxed mb-8">
                    {projects[activeProject].description}
                  </p>
                  <a
                    href="#contacto"
                    onClick={closeModal}
                    className="btn-primary self-start"
                  >
                    Solicitar Cotización
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
