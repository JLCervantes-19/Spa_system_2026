import { getCitasByFecha } from './queries';
import type { Servicio, Cita } from './supabase';

/**
 * 🧠 LÓGICA DE AGENDAMIENTO INTELIGENTE
 * 
 * Esta función calcula los horarios disponibles para un servicio en una fecha específica,
 * considerando:
 * - Duración del servicio
 * - Tiempo de buffer (preparación entre citas)
 * - Citas ya agendadas
 * - Horario laboral del spa
 */

interface HorarioDisponible {
  hora: string;
  disponible: boolean;
}

export async function calcularHorariosDisponibles(
  fecha: string,
  servicio: Servicio,
  horarioInicio: string = '09:00',
  horarioFin: string = '19:00'
): Promise<HorarioDisponible[]> {
  
  // Obtener citas existentes para esa fecha
  const citasExistentes = await getCitasByFecha(fecha);
  
  // Calcular duración total (servicio + buffer)
  const duracionTotal = servicio.duracion_min + servicio.buffer_min;
  
  // Generar slots de 30 minutos
  const slots: HorarioDisponible[] = [];
  let horaActual = convertirHoraAMinutos(horarioInicio);
  const horaFinMinutos = convertirHoraAMinutos(horarioFin);
  
  while (horaActual < horaFinMinutos) {
    const horaStr = convertirMinutosAHora(horaActual);
    const horaFinSlot = horaActual + duracionTotal;
    
    // Verificar si hay conflicto con citas existentes
    const hayConflicto = citasExistentes.some(cita => {
      const citaInicio = convertirHoraAMinutos(cita.hora_inicio);
      const citaFin = convertirHoraAMinutos(cita.hora_fin);
      
      // Hay conflicto si los rangos se solapan
      return (horaActual < citaFin && horaFinSlot > citaInicio);
    });
    
    slots.push({
      hora: horaStr,
      disponible: !hayConflicto && horaFinSlot <= horaFinMinutos
    });
    
    // Avanzar 30 minutos
    horaActual += 30;
  }
  
  return slots;
}

// Convertir hora "HH:MM" a minutos desde medianoche
function convertirHoraAMinutos(hora: string): number {
  const [horas, minutos] = hora.split(':').map(Number);
  return horas * 60 + minutos;
}

// Convertir minutos desde medianoche a "HH:MM"
function convertirMinutosAHora(minutos: number): string {
  const horas = Math.floor(minutos / 60);
  const mins = minutos % 60;
  return `${horas.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
}

// Calcular hora de fin basada en hora de inicio y duración
export function calcularHoraFin(horaInicio: string, duracionMinutos: number): string {
  const minutosInicio = convertirHoraAMinutos(horaInicio);
  const minutosFin = minutosInicio + duracionMinutos;
  return convertirMinutosAHora(minutosFin);
}
