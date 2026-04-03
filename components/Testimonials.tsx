'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

// 👉 PERSONALIZAR: Agrega testimonios reales de tus clientes
const testimonials = [
  {
    id: 1,
    name: 'María González',
    text: 'Una experiencia transformadora. El ambiente es perfecto y el servicio excepcional. Salí renovada y con una paz interior increíble.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Carlos Ramírez',
    text: 'El mejor spa de la ciudad. La atención es personalizada y los terapeutas son verdaderos profesionales. Totalmente recomendado.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Ana Martínez',
    text: 'Cada visita es un regalo para mi bienestar. El lugar transmite tranquilidad desde que entras. Mis terapias favoritas son las faciales.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-forest text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Lo que dicen <span className="text-gold">nuestros clientes</span>
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Experiencias reales de personas que han encontrado su equilibrio con nosotros
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 hover:bg-white/15 transition-all"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} fill="#C9A961" color="#C9A961" />
                ))}
              </div>

              {/* Text */}
              <p className="text-white/90 mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Name */}
              <p className="text-gold font-semibold">
                {testimonial.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
