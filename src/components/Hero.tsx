'use client';

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import gsap from 'gsap';
import Image from 'next/image';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-content', {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.15,
        delay: 0.3,
      });

      gsap.from('.hero-image', {
        scale: 1.1,
        duration: 1.8,
        ease: 'power3.out',
        delay: 0.5,
      });

      const tl = gsap.timeline({ delay: 1.5 });
      tl.to('.gold-line', {
        width: '80px',
        duration: 0.8,
        ease: 'power2.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-marble-900 via-marble-800 to-marble-900">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
            alt="Interior luxury"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-marble-900/95 via-marble-900/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-marble-900/50 via-transparent to-transparent" />
      </div>

      <motion.div 
        ref={imageRef}
        style={{ y, opacity }}
        className="hero-image absolute right-0 top-0 w-full lg:w-1/2 h-full"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&q=80"
            alt="Luxury marble interior"
            fill
            className="object-cover object-left"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-marble-900/30" />
        </div>
      </motion.div>

      <div className="container-elegant relative z-10 pt-32 pb-20">
        <div className="max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="gold-line w-0 h-px bg-gradient-to-r from-gold-400 to-gold-600" />
            <span className="text-gold-400 text-sm tracking-[0.3em] uppercase font-medium">
              Premium Remodelations
            </span>
          </motion.div>

          <div className="hero-content">
            <h1 className="font-display text-7xl md:text-8xl lg:text-9xl text-white leading-[0.9] mb-6 tracking-wide">
              Transformamos espacios en{' '}
              <span className="bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500 bg-clip-text text-transparent">
                obras de arte
              </span>
            </h1>
          </div>

          <div className="hero-content">
            <p className="text-marble-300 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
              Remodelaciones premium con acabados tipo mármol italiano. 
              Diseño elegante, ejecución impecable y atención obsesiva al detalle.
            </p>
          </div>

          <div className="hero-content flex flex-wrap gap-4">
            <motion.a
              href="#contacto"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-600 
                         text-white font-medium rounded-full shadow-gold hover:shadow-gold-lg 
                         transition-all duration-300 group"
            >
              Agenda tu Consulta
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>

            <motion.a
              href="#proyectos"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 px-8 py-4 border-2 border-white/20 text-white 
                         font-medium rounded-full hover:border-gold-400 hover:bg-gold-500/10 
                         transition-all duration-300"
            >
              Ver Proyectos
              <Play size={16} className="text-gold-400" />
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mt-16 grid grid-cols-3 gap-8 max-w-md"
          >
            {[
              { value: '500+', label: 'Proyectos' },
              { value: '15+', label: 'Años' },
              { value: '100%', label: 'Garantía' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-display font-semibold text-gold-400">
                  {stat.value}
                </div>
                <div className="text-marble-400 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-2 bg-gold-400 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
