'use client';

import { motion } from 'framer-motion';
import { MessageCircle, PenTool, Hammer, CheckCircle } from 'lucide-react';
import { processSteps } from '@/data/content';

const iconMap: Record<string, React.ElementType> = {
  MessageCircle,
  PenTool,
  Hammer,
  CheckCircle,
};

export default function Process() {
  return (
    <section id="proceso" className="section-padding bg-gradient-to-b from-marble-50 to-white">
      <div className="container-elegant">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-gold-600 text-sm tracking-[0.2em] uppercase font-medium">
            Cómo trabajamos
          </span>
          <h2 className="font-display text-5xl md:text-6xl text-marble-900 mt-4 mb-6 tracking-wide">
            Tu proyecto, paso a paso
          </h2>
          <div className="divider-gold mx-auto mb-6" />
          <p className="text-marble-600 text-lg leading-relaxed">
            Un proceso transparente y estructurado que garantiza resultados 
            excepcionales y una experiencia sin estrés.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-gold-200 via-gold-400 to-gold-200 -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => {
              const Icon = iconMap[step.icon];
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative"
                >
                  <div className="bg-white rounded-2xl p-8 shadow-elegant border border-marble-200 
                                  hover:border-gold-300 hover:shadow-gold transition-all duration-300">
                    <div className="relative z-10">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-500 to-gold-600 
                                      flex items-center justify-center mb-6 mx-auto
                                      shadow-gold group-hover:scale-110 transition-transform duration-300">
                        <Icon className="text-white" size={28} />
                      </div>
                      
                      <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-marble-900 
                                      flex items-center justify-center text-white text-sm font-semibold">
                        {step.step}
                      </div>

                      <h3 className="font-serif text-xl font-medium text-marble-900 mb-3 text-center">
                        {step.title}
                      </h3>
                      
                      <p className="text-marble-500 text-sm text-center leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <a href="#contacto" className="btn-primary inline-flex items-center gap-3">
            Inicia tu proyecto hoy
            <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
