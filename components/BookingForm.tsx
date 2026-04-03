'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Phone, Mail } from 'lucide-react';
import { getServicios } from '@/lib/queries';
import { calcularHorariosDisponibles, calcularHoraFin } from '@/lib/booking-logic';
import type { Servicio } from '@/lib/supabase';

export default function BookingForm() {
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [selectedServicio, setSelectedServicio] = useState<Servicio | null>(null);
  const [horariosDisponibles, setHorariosDisponibles] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    email: '',
    fecha: '',
    hora: '',
  });

  useEffect(() => {
    async function fetchServicios() {
      const data = await getServicios();
      setServicios(data);
    }
    fetchServicios();
  }, []);

  useEffect(() => {
    if (formData.fecha && selectedServicio) {
      fetchHorariosDisponibles();
    }
  }, [formData.fecha, selectedServicio]);

  async function fetchHorariosDisponibles() {
    if (!selectedServicio) return;
    setLoading(true);
    const horarios = await calcularHorariosDisponibles(
      formData.fecha,
      selectedServicio
    );
    setHorariosDisponibles(horarios);
    setLoading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    
    if (!selectedServicio) {
      alert('Por favor selecciona un servicio');
      return;
    }

    // Calcular hora de fin
    const horaFin = calcularHoraFin(formData.hora, selectedServicio.duracion_min);

    // Preparar datos para enviar al API
    const bookingData = {
      ...formData,
      servicio_id: selectedServicio.id,
      servicio_nombre: selectedServicio.nombre,
      hora_fin: horaFin,
      precio: selectedServicio.precio,
    };

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      });

      const result = await response.json();

      if (response.ok) {
        alert('¡Reserva confirmada! Recibirás un mensaje de confirmación por WhatsApp.');
        // Resetear formulario
        setFormData({ nombre: '', telefono: '', email: '', fecha: '', hora: '' });
        setSelectedServicio(null);
      } else {
        alert(result.error || 'Error al crear la reserva');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al procesar la reserva');
    }
  }

  // Obtener fecha mínima (hoy)
  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="reservas" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-forest mb-4">
            Reserva tu <span className="text-gold">Experiencia</span>
          </h2>
          <p className="text-lg text-forest/70">
            Completa el formulario y asegura tu momento de bienestar
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-cream p-8 rounded-2xl shadow-xl"
        >
          {/* Servicio */}
          <div className="mb-6">
            <label className="block text-forest font-medium mb-2">
              Selecciona tu Terapia
            </label>
            <select
              required
              value={selectedServicio?.id || ''}
              onChange={(e) => {
                const servicio = servicios.find(s => s.id === e.target.value);
                setSelectedServicio(servicio || null);
              }}
              className="w-full px-4 py-3 rounded-lg border border-forest/20 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
            >
              <option value="">-- Elige un servicio --</option>
              {servicios.map((servicio) => (
                <option key={servicio.id} value={servicio.id}>
                  {servicio.nombre} - ${servicio.precio.toLocaleString()} ({servicio.duracion_min} min)
                </option>
              ))}
            </select>
          </div>

          {/* Nombre */}
          <div className="mb-6">
            <label className="block text-forest font-medium mb-2 flex items-center gap-2">
              <User size={18} />
              Nombre Completo
            </label>
            <input
              type="text"
              required
              value={formData.nombre}
              onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-forest/20 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
              placeholder="Tu nombre"
            />
          </div>

          {/* Teléfono */}
          <div className="mb-6">
            <label className="block text-forest font-medium mb-2 flex items-center gap-2">
              <Phone size={18} />
              Teléfono
            </label>
            <input
              type="tel"
              required
              value={formData.telefono}
              onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-forest/20 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
              placeholder="3001234567"
            />
          </div>

          {/* Email */}
          <div className="mb-6">
            <label className="block text-forest font-medium mb-2 flex items-center gap-2">
              <Mail size={18} />
              Email
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-forest/20 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
              placeholder="tu@email.com"
            />
          </div>

          {/* Fecha */}
          <div className="mb-6">
            <label className="block text-forest font-medium mb-2 flex items-center gap-2">
              <Calendar size={18} />
              Fecha
            </label>
            <input
              type="date"
              required
              min={today}
              value={formData.fecha}
              onChange={(e) => setFormData({ ...formData, fecha: e.target.value, hora: '' })}
              className="w-full px-4 py-3 rounded-lg border border-forest/20 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
            />
          </div>

          {/* Hora */}
          {formData.fecha && selectedServicio && (
            <div className="mb-6">
              <label className="block text-forest font-medium mb-2 flex items-center gap-2">
                <Clock size={18} />
                Hora
              </label>
              {loading ? (
                <p className="text-forest/60">Cargando horarios...</p>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {horariosDisponibles.map((slot) => (
                    <button
                      key={slot.hora}
                      type="button"
                      disabled={!slot.disponible}
                      onClick={() => setFormData({ ...formData, hora: slot.hora })}
                      className={`py-2 px-4 rounded-lg font-medium transition-all ${
                        formData.hora === slot.hora
                          ? 'bg-gold text-white'
                          : slot.disponible
                          ? 'bg-white border border-forest/20 text-forest hover:border-gold'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {slot.hora}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-gold text-white py-4 rounded-full text-lg font-medium hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Confirmar Reserva
          </button>
        </motion.form>
      </div>
    </section>
  );
}
