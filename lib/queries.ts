import { supabase } from './supabase';
import type { Servicio, Cita, Cliente } from './supabase';

// 📋 SERVICIOS
export async function getServicios(): Promise<Servicio[]> {
  const { data, error } = await supabase
    .from('servicios')
    .select('*')
    .eq('activo', true)
    .order('nombre');
  
  if (error) {
    console.error('Error al obtener servicios:', error);
    return [];
  }
  
  return data || [];
}

export async function getServicioById(id: string): Promise<Servicio | null> {
  const { data, error } = await supabase
    .from('servicios')
    .select('*')
    .eq('id', id)
    .single();
  
  if (error) {
    console.error('Error al obtener servicio:', error);
    return null;
  }
  
  return data;
}

// 📅 CITAS
export async function getCitasByFecha(fecha: string): Promise<Cita[]> {
  const { data, error } = await supabase
    .from('citas')
    .select('*')
    .eq('fecha', fecha)
    .neq('estado', 'cancelada')
    .order('hora_inicio');
  
  if (error) {
    console.error('Error al obtener citas:', error);
    return [];
  }
  
  return data || [];
}

export async function crearCita(cita: Omit<Cita, 'id' | 'created_at'>): Promise<Cita | null> {
  const { data, error } = await supabase
    .from('citas')
    .insert([cita])
    .select()
    .single();
  
  if (error) {
    console.error('Error al crear cita:', error);
    return null;
  }
  
  return data;
}

// 👤 CLIENTES
export async function crearCliente(cliente: Omit<Cliente, 'id' | 'fecha_registro'>): Promise<Cliente | null> {
  const { data, error } = await supabase
    .from('clientes')
    .insert([{ ...cliente, fecha_registro: new Date().toISOString() }])
    .select()
    .single();
  
  if (error) {
    console.error('Error al crear cliente:', error);
    return null;
  }
  
  return data;
}

export async function getClienteByTelefono(telefono: string): Promise<Cliente | null> {
  const { data, error } = await supabase
    .from('clientes')
    .select('*')
    .eq('telefono', telefono)
    .single();
  
  if (error && error.code !== 'PGRST116') { // PGRST116 = no encontrado
    console.error('Error al buscar cliente:', error);
  }
  
  return data || null;
}

// 🕐 DISPONIBILIDAD
export async function getDisponibilidad() {
  const { data, error } = await supabase
    .from('disponibilidad')
    .select('*')
    .eq('activo', true)
    .order('dia_semana');
  
  if (error) {
    console.error('Error al obtener disponibilidad:', error);
    return [];
  }
  
  return data || [];
}
