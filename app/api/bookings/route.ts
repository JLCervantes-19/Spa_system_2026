import { NextRequest, NextResponse } from 'next/server';
import { crearCita, crearCliente, getClienteByTelefono } from '@/lib/queries';
import { calcularHoraFin } from '@/lib/booking-logic';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nombre, telefono, email, fecha, hora, servicio_id, servicio_nombre, precio } = body;

    // Validaciones
    if (!nombre || !telefono || !email || !fecha || !hora || !servicio_id) {
      return NextResponse.json(
        { error: 'Faltan campos requeridos' },
        { status: 400 }
      );
    }

    // 1. Buscar o crear cliente
    let cliente = await getClienteByTelefono(telefono);
    
    if (!cliente) {
      cliente = await crearCliente({
        nombre,
        telefono,
        email,
        origen: 'web',
      });

      if (!cliente) {
        return NextResponse.json(
          { error: 'Error al crear cliente' },
          { status: 500 }
        );
      }
    }

    // 2. Calcular hora de fin (asumiendo duración desde el body o default 60 min)
    const duracion = 60; // 👉 Esto debería venir del servicio
    const hora_fin = calcularHoraFin(hora, duracion);

    // 3. Crear cita
    const cita = await crearCita({
      cliente_id: cliente.id,
      servicio_id,
      fecha,
      hora_inicio: hora,
      hora_fin,
      estado: 'confirmada',
      origen: 'web',
      notas: `Servicio: ${servicio_nombre} - Precio: $${precio}`,
    });

    if (!cita) {
      return NextResponse.json(
        { error: 'Error al crear la cita' },
        { status: 500 }
      );
    }

    // 4. 👉 AQUÍ SE PUEDE INTEGRAR N8N PARA ENVIAR WHATSAPP
    // Ejemplo: await fetch('https://tu-n8n.com/webhook/confirmar-cita', { ... })

    return NextResponse.json({
      success: true,
      message: 'Cita creada exitosamente',
      cita,
    });

  } catch (error) {
    console.error('Error en POST /api/bookings:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}
