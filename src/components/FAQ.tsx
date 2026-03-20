'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { faqs } from '@/data/content';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="container-elegant">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold-600 text-sm tracking-[0.2em] uppercase font-medium">
              Preguntas Frecuentes
            </span>
            <h2 className="font-display text-5xl md:text-6xl text-marble-900 mt-4 mb-6 tracking-wide">
              Resolvemos tus dudas
            </h2>
            <div className="divider-gold mb-8" />
            
            <p className="text-marble-600 text-lg leading-relaxed mb-8">
              Encuentra respuestas a las preguntas más comunes sobre nuestros 
              servicios de remodelación. Si no encuentras lo que buscas, 
              no dudes en contactarnos.
            </p>

            <div className="flex items-center gap-4 p-6 bg-gold-50 rounded-2xl">
              <div className="w-12 h-12 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                <HelpCircle className="text-gold-600" size={24} />
              </div>
              <div>
                <h4 className="font-medium text-marble-900 mb-1">¿No encontraste tu respuesta?</h4>
                <p className="text-marble-500 text-sm">
                  Contáctanos directamente y te responderemos en menos de 24 horas.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="border border-marble-200 rounded-xl overflow-hidden 
                           hover:border-gold-300 transition-colors duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left bg-white 
                             hover:bg-marble-50 transition-colors duration-300"
                >
                  <span className="font-medium text-marble-900 pr-4">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-6 h-6 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0"
                  >
                    <ChevronDown size={16} className="text-gold-600" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-marble-600 leading-relaxed bg-marble-50/50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
