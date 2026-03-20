'use client';

import { motion } from 'framer-motion';
import { Instagram, Facebook, Linkedin, MapPin, Phone, Mail } from 'lucide-react';
import Image from 'next/image';

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

const quickLinks = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#testimonios', label: 'Testimonios' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-marble-900 to-marble-950 text-white">
      <div className="container-elegant section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="mb-6">
              <div className="relative w-20 h-20 mb-3">
                <Image
                  src="/images/logoPequeno.png"
                  alt="Van Sierra Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="font-display text-2xl font-semibold mb-1">Van Sierra</h3>
              <span className="text-gold-500 text-xs tracking-widest uppercase">Remodelaciones</span>
            </div>
            <p className="text-marble-400 mb-6 leading-relaxed">
              Transformamos espacios en obras de arte. Más de 15 años creando ambientes 
              exclusivos con acabados premium tipo mármol.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-full bg-marble-800 flex items-center justify-center 
                             hover:bg-gold-500 transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-serif text-lg font-medium mb-6 text-gold-400">Navegación</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-marble-400 hover:text-gold-400 transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-serif text-lg font-medium mb-6 text-gold-400">Servicios</h4>
            <ul className="space-y-3">
              <li className="text-marble-400">Remodelación Integral</li>
              <li className="text-marble-400">Acabados en Mármol</li>
              <li className="text-marble-400">Iluminación Diseño</li>
              <li className="text-marble-400">Diseño Interior</li>
              <li className="text-marble-400">Pisos y Piedra</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-serif text-lg font-medium mb-6 text-gold-400">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gold-500 mt-1 flex-shrink-0" />
                <span className="text-marble-400">Av. Presidente Masaryk 123, Polanco, CDMX</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold-500 flex-shrink-0" />
                <a href="tel:+525512345678" className="text-marble-400 hover:text-gold-400 transition-colors">
                  +52 55 1234 5678
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gold-500 flex-shrink-0" />
                <a href="mailto:contacto@vansierra.com" className="text-marble-400 hover:text-gold-400 transition-colors">
                  contacto@vansierra.com
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 pt-8 border-t border-marble-800"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-marble-500 text-sm text-center md:text-left">
              © 2024 Remodelaciones Van Sierra. Todos los derechos reservados.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-marble-500 hover:text-gold-400 transition-colors">Política de Privacidad</a>
              <a href="#" className="text-marble-500 hover:text-gold-400 transition-colors">Términos y Condiciones</a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
