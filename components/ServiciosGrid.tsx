'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, DollarSign } from 'lucide-react';
import { getServicios } from '@/lib/queries';
import type { Servicio } from '@/lib/supabase';

export default function ServiciosGrid() {
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchServicios() {
      const data = await getServicios();
      setServicios(data);
      setLoading(false);
    }
    fetchServicios();
  }, []);

  if (loading) {
    return (
      <section id="servicios" className="py-20 bg-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-forest mb-4">
              Nuestras <span className="text-gold">Terapias</span>
            </h2>
            <p className="text-lg text-forest/70">Cargando servicios...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="servicios" className="py-20 bg-cream">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-forest mb-4">
            Nuestras <span className="text-gold">Terapias</span>
          </h2>
          <p className="text-lg text-forest/70 max-w-2xl mx-auto">
            Descubre experiencias diseñadas para renovar tu energía y restaurar tu bienestar
          </p>
        </motion.div>

        {servicios.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-forest/60 mb-4">
              👉 No hay servicios configurados aún.
            </p>
            <p className="text-sm text-forest/50">
              Agrega servicios desde tu panel de Supabase o consulta el README.md
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicios.map((servicio, index) => (
              <motion.div
                key={servicio.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                {/* Imagen */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={servicio.imagen_url || 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070'}
                    alt={servicio.nombre}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-gold text-white px-4 py-2 rounded-full text-sm font-medium">
                    ${servicio.precio.toLocaleString()}
                  </div>
                </div>

                {/* Contenido */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-forest mb-3">
                    {servicio.nombre}
                  </h3>
                  <p className="text-forest/70 mb-4 line-clamp-3">
                    {servicio.descripcion}
                  </p>

                  <div className="flex items-center justify-between text-sm text-forest/60 mb-4">
                    <div className="flex items-center gap-2">
                      <Clock size={16} />
                      <span>{servicio.duracion_min} min</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign size={16} />
                      <span>${servicio.precio.toLocaleString()}</span>
                    </div>
                  </div>

                  <a
                    href="#reservas"
                    className="block w-full text-center bg-forest text-white py-3 rounded-full hover:bg-gold transition-colors"
                  >
                    Reservar
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
