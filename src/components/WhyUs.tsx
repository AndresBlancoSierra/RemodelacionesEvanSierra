'use client';

import { motion } from 'framer-motion';
import { reasons } from '@/data/content';

export default function WhyUs() {
  return (
    <section id="nosotros" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gold-50/50 to-transparent" />
      
      <div className="container-elegant relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold-600 text-sm tracking-[0.2em] uppercase font-medium">
              Por qué elegirnos
            </span>
            <h2 className="font-display text-5xl md:text-6xl text-marble-900 mt-4 mb-6 tracking-wide">
              Más que contratistas,<br />
              <span className="text-gradient-gold">somos artesanos</span>
            </h2>
            <div className="divider-gold mb-8" />
            
            <p className="text-marble-600 text-lg leading-relaxed mb-8">
              En Evan Sierra no solo remodelamos espacios; creamos experiencias. 
              Cada proyecto es una oportunidad para demostrar nuestro compromiso 
              con la excelencia y la atención obsesiva al detalle.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-gold-600 text-xl">✓</span>
                </div>
                <div>
                  <h4 className="font-medium text-marble-900 mb-1">Equipo especializado</h4>
                  <p className="text-marble-500 text-sm">
                    Contamos con maestros marmoleros, diseñadores e ingenieros con años de experiencia.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-gold-600 text-xl">✓</span>
                </div>
                <div>
                  <h4 className="font-medium text-marble-900 mb-1">Materiales de primera</h4>
                  <p className="text-marble-500 text-sm">
                    Trabajamos exclusivamente con proveedores certificados de mármol y piedra natural.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-gold-600 text-xl">✓</span>
                </div>
                <div>
                  <h4 className="font-medium text-marble-900 mb-1">Transparencia total</h4>
                  <p className="text-marble-500 text-sm">
                    Presupuesto detallado, cronograma claro y comunicación constante durante todo el proceso.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-6">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card-elegant text-center group hover:border-gold-300"
              >
                <div className="text-4xl md:text-5xl font-display font-semibold text-gold-500 mb-2 
                                group-hover:scale-110 transition-transform duration-300">
                  {reason.stat}
                </div>
                <h4 className="font-medium text-marble-900 mb-2">{reason.title}</h4>
                <p className="text-marble-500 text-sm">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
