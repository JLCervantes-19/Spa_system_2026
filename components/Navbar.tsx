'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'INICIO', href: '#inicio' },
    { label: 'RESERVAS', href: '#reservas' },
    { label: 'TERAPIAS', href: '#servicios' },
    { label: 'NOSOTROS', href: '#nosotros' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-effect shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#inicio" className="text-2xl font-bold text-forest">
            SPA <span className="text-gold">LUXURY</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-forest hover:text-gold transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#reservas"
              className="bg-gold text-white px-6 py-2 rounded-full hover:bg-opacity-90 transition-all"
            >
              Reservar
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-forest"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block text-sm font-medium text-forest hover:text-gold transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#reservas"
              className="block text-center bg-gold text-white px-6 py-2 rounded-full hover:bg-opacity-90 transition-all"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Reservar
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
