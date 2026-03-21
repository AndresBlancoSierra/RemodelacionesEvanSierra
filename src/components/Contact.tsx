'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { contactInfo } from '@/data/content';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      'Hola, me gustaría recibir información sobre sus servicios de remodelación.'
    );
    window.open(`https://wa.me/${contactInfo.whatsapp}?text=${message}`, '_blank');
  };

  return (
    <section id="contacto" className="section-padding bg-marble-50">
      <div className="container-elegant">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-gold-600 text-sm tracking-[0.2em] uppercase font-medium">
            Contacto
          </span>
          <h2 className="font-display text-5xl md:text-6xl text-marble-900 mt-4 mb-6 tracking-wide">
            Iniciemos tu proyecto juntos
          </h2>
          <div className="divider-gold mx-auto mb-6" />
          <p className="text-marble-600 text-lg leading-relaxed">
            Agenda una consulta sin compromiso y descubre cómo podemos 
            transformar tu espacio en algo extraordinario.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-elegant border border-marble-200">
              {submitted ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                    <span className="text-green-600 text-4xl">✓</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-marble-900 mb-4">
                    ¡Mensaje enviado!
                  </h3>
                  <p className="text-marble-600 mb-6">
                    Gracias por contactarnos. Nos pondremos en contacto contigo 
                    en las próximas 24 horas.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-secondary"
                  >
                    Enviar otro mensaje
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-marble-700 mb-2">
                        Nombre completo
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-marble-200 
                                   focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20
                                   transition-all duration-300 outline-none"
                        placeholder="Tu nombre"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-marble-700 mb-2">
                        Correo electrónico
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-marble-200 
                                   focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20
                                   transition-all duration-300 outline-none"
                        placeholder="tu@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-marble-700 mb-2">
                        Teléfono
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-marble-200 
                                   focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20
                                   transition-all duration-300 outline-none"
                        placeholder="+52 55 1234 5678"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-marble-700 mb-2">
                        Servicio de interés
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-marble-200 
                                   focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20
                                   transition-all duration-300 outline-none bg-white"
                      >
                        <option value="">Selecciona un servicio</option>
                        <option value="remodelacion">Remodelación Integral</option>
                        <option value="marmol">Acabados en Mármol</option>
                        <option value="iluminacion">Iluminación Diseño</option>
                        <option value="diseno">Diseño Interior</option>
                        <option value="otro">Otro</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-marble-700 mb-2">
                      Cuéntanos sobre tu proyecto
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-marble-200 
                                 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20
                                 transition-all duration-300 outline-none resize-none"
                      placeholder="Describe brevemente tu proyecto, ubicación y requisitos..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    className="w-full btn-primary disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Enviando...
                      </span>
                    ) : (
                      <>
                        <Send size={18} />
                        Enviar mensaje
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="card-elegant">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gold-100 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-gold-600" size={22} />
                </div>
                <div>
                  <h4 className="font-medium text-marble-900 mb-1">Ubicación</h4>
                  <p className="text-marble-500 text-sm">{contactInfo.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gold-100 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-gold-600" size={22} />
                </div>
                <div>
                  <h4 className="font-medium text-marble-900 mb-1">Teléfono</h4>
                  <a href={`tel:${contactInfo.phone}`} className="text-marble-500 text-sm hover:text-gold-600 transition-colors">
                    {contactInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gold-100 flex items-center justify-center flex-shrink-0">
                  <Mail className="text-gold-600" size={22} />
                </div>
                <div>
                  <h4 className="font-medium text-marble-900 mb-1">Email</h4>
                  <a href={`mailto:${contactInfo.email}`} className="text-marble-500 text-sm hover:text-gold-600 transition-colors">
                    {contactInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold-100 flex items-center justify-center flex-shrink-0">
                  <Clock className="text-gold-600" size={22} />
                </div>
                <div>
                  <h4 className="font-medium text-marble-900 mb-1">Horario</h4>
                  <p className="text-marble-500 text-sm">{contactInfo.schedule}</p>
                </div>
              </div>
            </div>

            <motion.button
              onClick={openWhatsApp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-3 px-6 py-4 
                         bg-[#25D366] text-white font-medium rounded-xl
                         hover:bg-[#20BD5A] transition-colors duration-300 shadow-lg"
            >
              <MessageCircle size={24} />
              <span>Chatear por WhatsApp</span>
            </motion.button>

            <div className="aspect-video rounded-2xl overflow-hidden bg-marble-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.6612806318477!2d-99.1958!3d19.4270!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDI1JzM0LjAiTiA5OcKwMTEnNDQuNCJX!5e0!3m2!1ses!2smx!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Evan Sierra"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
