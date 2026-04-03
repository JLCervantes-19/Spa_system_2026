import { createClient } from '@supabase/supabase-js';

// 👉 CONFIGURACIÓN: Pega aquí tus credenciales de Supabase
// Las obtienes desde: https://app.supabase.com/project/_/settings/api
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// 👉 TIPOS DE DATOS (basados en la estructura de la BD)
export interface Cliente {
  id: string;
  nombre: string;
  telefono: string;
  email: string;
  fecha_registro: string;
  origen: string;
}

export interface Servicio {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  duracion_min: number;
  buffer_min: number;
  imagen_url: string;
  activo: boolean;
}

export interface Cita {
  id: string;
  cliente_id: string;
  servicio_id: string;
  fecha: string;
  hora_inicio: string;
  hora_fin: string;
  estado: 'confirmada' | 'cancelada' | 'asistio';
  origen: 'web' | 'whatsapp';
  notas?: string;
  created_at: string;
}

export interface Disponibilidad {
  id: string;
  dia_semana: number; // 0 = Domingo, 6 = Sábado
  hora_inicio: string;
  hora_fin: string;
  activo: boolean;
}
