'use client';

import { motion } from 'framer-motion';
import { Sparkles, Heart, Zap, Leaf } from 'lucide-react';

const benefits = [
  {
    icon: Sparkles,
    title: 'Relajación Profunda',
    description: 'Libera el estrés y encuentra la paz interior en cada sesión',
  },
  {
    icon: Heart,
    title: 'Bienestar Total',
    description: 'Cuida tu cuerpo y mente con tratamientos personalizados',
  },
  {
    icon: Zap,
    title: 'Energía Renovada',
    description: 'Recarga tu vitalidad y recupera tu mejor versión',
  },
  {
    icon: Leaf,
    title: 'Equilibrio Natural',
    description: 'Conecta con tu esencia usando productos 100% naturales',
  },
];

export default function Benefits() {
  return (
    <section id="nosotros" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-forest mb-4">
            ¿Por qué <span className="text-gold">elegirnos?</span>
          </h2>
          <p className="text-lg text-forest/70 max-w-2xl mx-auto">
            Más que un spa, somos tu refugio de bienestar y transformación
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl hover:bg-cream transition-all"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gold/10 rounded-full mb-4">
                  <Icon size={32} className="text-gold" />
                </div>
                <h3 className="text-xl font-bold text-forest mb-3">
                  {benefit.title}
                </h3>
                <p className="text-forest/70">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
