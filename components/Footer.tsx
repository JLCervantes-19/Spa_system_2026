'use client';

import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-forest text-white py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Contacto */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gold">Contacto</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-gold mt-1 flex-shrink-0" />
                <p className="text-white/80">
                  {/* 👉 PERSONALIZAR: Tu dirección */}
                  Calle 123 #45-67<br />
                  Bogotá, Colombia
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={20} className="text-gold flex-shrink-0" />
                <p className="text-white/80">+57 300 123 4567</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={20} className="text-gold flex-shrink-0" />
                <p className="text-white/80">contacto@spaluxury.com</p>
              </div>
            </div>
          </div>

          {/* Horarios */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gold">Horarios</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Clock size={20} className="text-gold mt-1 flex-shrink-0" />
                <div className="text-white/80">
                  <p className="font-medium">Lunes a Viernes</p>
                  <p>9:00 AM - 7:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={20} className="text-gold mt-1 flex-shrink-0" />
                <div className="text-white/80">
                  <p className="font-medium">Sábados</p>
                  <p>10:00 AM - 6:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={20} className="text-gold mt-1 flex-shrink-0" />
                <div className="text-white/80">
                  <p className="font-medium">Domingos</p>
                  <p>Cerrado</p>
                </div>
              </div>
            </div>
          </div>

          {/* Redes Sociales */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gold">Síguenos</h3>
            <div className="flex gap-4">
              {/* 👉 PERSONALIZAR: Tus redes sociales */}
              <a
                href="https://instagram.com/tu_spa"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-full hover:bg-gold transition-colors"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://facebook.com/tu_spa"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-full hover:bg-gold transition-colors"
              >
                <Facebook size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 pt-8 text-center text-white/60">
          <p>&copy; {new Date().getFullYear()} SPA LUXURY. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
