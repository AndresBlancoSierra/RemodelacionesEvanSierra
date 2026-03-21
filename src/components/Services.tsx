'use client';

import { motion } from 'framer-motion';
import { Home, Gem, Lightbulb, Palette } from 'lucide-react';
import { services } from '@/data/content';

const iconMap: Record<string, React.ElementType> = {
  Home,
  Gem,
  Lightbulb,
  Palette,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function Services() {
  return (
    <section id="servicios" className="section-padding bg-white">
      <div className="container-elegant">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-gold-600 text-sm tracking-[0.2em] uppercase font-medium">
            Nuestros Servicios
          </span>
          <h2 className="font-display text-5xl md:text-6xl text-marble-900 mt-4 mb-6 tracking-wide">
            Excelencia en cada detalle
          </h2>
          <div className="divider-gold mx-auto mb-6" />
          <p className="text-marble-600 text-lg leading-relaxed">
            Ofrecemos soluciones integrales de remodelación con materiales premium 
            y acabados de lujo que transforman espacios ordinarios en experiencias extraordinarias.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative bg-marble-50 rounded-2xl p-8 border border-marble-200 
                           hover:border-gold-300 hover:shadow-elegant transition-all duration-300"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-400 to-gold-600 
                                rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold-500/10 to-gold-600/20 
                                flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="text-gold-600" size={28} />
                </div>

                <h3 className="font-serif text-xl font-medium text-marble-900 mb-3">
                  {service.title}
                </h3>

                <p className="text-marble-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-marble-500">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-6 border-t border-marble-200">
                  <a
                    href="#contacto"
                    className="text-gold-600 font-medium text-sm flex items-center gap-2 
                               group-hover:gap-3 transition-all duration-300"
                  >
                    Solicitar info
                    <span className="text-lg">→</span>
                  </a>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
