-- 🗄️ ESQUEMA DE BASE DE DATOS PARA SISTEMA SPA
-- 
-- ⚠️ IMPORTANTE: Si tu base de datos ya está configurada, NO ejecutes este archivo
-- Este archivo es solo para proyectos nuevos
-- 
-- 👉 Si ya tienes tu base de datos en Supabase, lee: CONFIGURACION-SUPABASE.md
-- 
-- 👉 Ejecuta este script SOLO si estás creando un proyecto nuevo en Supabase
-- Panel SQL Editor: https://app.supabase.com/project/_/sql

-- ============================================
-- TABLA: clientes
-- ============================================
CREATE TABLE IF NOT EXISTS clientes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  telefono TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  fecha_registro TIMESTAMP DEFAULT NOW(),
  origen TEXT DEFAULT 'web'
);

-- ============================================
-- TABLA: servicios
-- ============================================
CREATE TABLE IF NOT EXISTS servicios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  descripcion TEXT,
  precio NUMERIC NOT NULL,
  duracion_min INTEGER NOT NULL,
  buffer_min INTEGER DEFAULT 10,
  imagen_url TEXT,
  activo BOOLEAN DEFAULT TRUE
);

-- ============================================
-- TABLA: citas
-- ============================================
CREATE TABLE IF NOT EXISTS citas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cliente_id UUID REFERENCES clientes(id) ON DELETE CASCADE,
  servicio_id UUID REFERENCES servicios(id) ON DELETE CASCADE,
  fecha DATE NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fin TIME NOT NULL,
  estado TEXT DEFAULT 'confirmada' CHECK (estado IN ('confirmada', 'cancelada', 'asistio')),
  origen TEXT DEFAULT 'web' CHECK (origen IN ('web', 'whatsapp')),
  notas TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- TABLA: pagos
-- ============================================
CREATE TABLE IF NOT EXISTS pagos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cita_id UUID REFERENCES citas(id) ON DELETE CASCADE,
  monto NUMERIC NOT NULL,
  metodo_pago TEXT,
  estado TEXT DEFAULT 'pendiente',
  fecha_pago TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- TABLA: disponibilidad
-- ============================================
CREATE TABLE IF NOT EXISTS disponibilidad (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  dia_semana INTEGER NOT NULL CHECK (dia_semana BETWEEN 0 AND 6),
  hora_inicio TIME NOT NULL,
  hora_fin TIME NOT NULL,
  activo BOOLEAN DEFAULT TRUE
);

-- ============================================
-- TABLA: bloqueos
-- ============================================
CREATE TABLE IF NOT EXISTS bloqueos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  fecha DATE NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fin TIME NOT NULL,
  motivo TEXT
);

-- ============================================
-- TABLA: interacciones
-- ============================================
CREATE TABLE IF NOT EXISTS interacciones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cliente_id UUID REFERENCES clientes(id) ON DELETE CASCADE,
  tipo TEXT NOT NULL,
  canal TEXT,
  estado TEXT,
  fecha_envio TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- ÍNDICES PARA MEJORAR RENDIMIENTO
-- ============================================
CREATE INDEX IF NOT EXISTS idx_citas_fecha ON citas(fecha);
CREATE INDEX IF NOT EXISTS idx_citas_cliente ON citas(cliente_id);
CREATE INDEX IF NOT EXISTS idx_clientes_telefono ON clientes(telefono);

-- ============================================
-- DATOS DE EJEMPLO (OPCIONAL)
-- ============================================

-- Servicios de ejemplo
INSERT INTO servicios (nombre, descripcion, precio, duracion_min, buffer_min, imagen_url, activo) VALUES
('Masaje Relajante', 'Masaje de cuerpo completo con aceites esenciales para liberar tensiones', 80000, 60, 15, 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070', TRUE),
('Limpieza Facial', 'Tratamiento facial profundo con productos naturales', 65000, 45, 10, 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070', TRUE),
('Manicure y Pedicure', 'Cuidado completo de manos y pies con esmaltado', 50000, 90, 15, 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=2070', TRUE),
('Aromaterapia', 'Sesión de relajación con aceites aromáticos y música suave', 70000, 60, 10, 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=2070', TRUE),
('Reflexología', 'Masaje terapéutico en puntos de presión de pies y manos', 55000, 45, 10, 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=2070', TRUE);

-- Disponibilidad de ejemplo (Lunes a Viernes 9:00-19:00)
INSERT INTO disponibilidad (dia_semana, hora_inicio, hora_fin, activo) VALUES
(1, '09:00', '19:00', TRUE), -- Lunes
(2, '09:00', '19:00', TRUE), -- Martes
(3, '09:00', '19:00', TRUE), -- Miércoles
(4, '09:00', '19:00', TRUE), -- Jueves
(5, '09:00', '19:00', TRUE), -- Viernes
(6, '10:00', '18:00', TRUE); -- Sábado

-- ============================================
-- CONFIGURACIÓN DE STORAGE (PARA IMÁGENES)
-- ============================================
-- 👉 Debes crear un bucket llamado "servicios" en Supabase Storage
-- 👉 Configurar políticas públicas para lectura:
-- 
-- 1. Ve a Storage > servicios > Policies
-- 2. Crea una política de SELECT pública:
--    Policy name: Public Access
--    Policy definition: true
--    Allowed operations: SELECT
