# 🤖 Guía de Integración con n8n

Esta guía te ayudará a automatizar las comunicaciones de WhatsApp usando n8n.

## 📋 Requisitos Previos

1. Cuenta en [n8n.io](https://n8n.io) (cloud) o instalación local
2. API de WhatsApp Business o servicio como:
   - Twilio
   - WhatsApp Business API
   - Evolution API
   - Baileys (para desarrollo)

## 🔄 Flujos de Automatización

### 1. Confirmación de Cita (Inmediata)

**Trigger**: Webhook desde la aplicación cuando se crea una cita

**Flujo**:
```
Webhook → Formatear Datos → Enviar WhatsApp → Guardar en Supabase
```

**Configuración del Webhook en n8n**:

1. Crea un nuevo workflow en n8n
2. Agrega un nodo **Webhook**
3. Configura:
   - Method: `POST`
   - Path: `/confirmar-cita`
4. Copia la URL del webhook

**Actualizar el código**:

Edita `app/api/bookings/route.ts`:

```typescript
// Después de crear la cita exitosamente
await fetch('https://tu-n8n.com/webhook/confirmar-cita', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    cliente: {
      nombre: cliente.nombre,
      telefono: cliente.telefono,
    },
    cita: {
      servicio: servicio_nombre,
      fecha: fecha,
      hora: hora,
      precio: precio,
    },
  }),
});
```

**Mensaje de WhatsApp**:

```
¡Hola {{nombre}}! 👋

Tu cita ha sido confirmada ✅

📅 Servicio: {{servicio}}
📆 Fecha: {{fecha}}
🕐 Hora: {{hora}}
💰 Precio: ${{precio}}

📍 Dirección: [Tu dirección]

Nos vemos pronto 🌿
```

### 2. Recordatorio 24 Horas Antes

**Trigger**: Cron job que se ejecuta diariamente

**Flujo**:
```
Schedule → Consultar Supabase → Filtrar Citas → Enviar WhatsApp
```

**Configuración**:

1. Nodo **Schedule Trigger**
   - Mode: `Every Day`
   - Hour: `10:00`

2. Nodo **Supabase**
   - Operation: `Get All`
   - Table: `citas`
   - Filter: `fecha = tomorrow AND estado = confirmada`

3. Nodo **WhatsApp**
   - Mensaje:

```
Hola {{nombre}} 👋

Te recordamos tu cita de mañana:

📅 Servicio: {{servicio}}
🕐 Hora: {{hora}}

¿Confirmas tu asistencia? 
Responde SÍ o NO

Gracias 🌿
```

### 3. Recordatorio 2 Horas Antes

Similar al anterior pero:
- Schedule: `Every Hour`
- Filter: `fecha = today AND hora_inicio = now + 2 hours`

### 4. Seguimiento Post-Servicio

**Trigger**: Cron job diario

**Flujo**:
```
Schedule → Consultar Citas Completadas → Enviar Encuesta
```

**Mensaje**:

```
Hola {{nombre}} 👋

Esperamos que hayas disfrutado tu {{servicio}} 🌿

¿Cómo fue tu experiencia?
⭐⭐⭐⭐⭐

Tu opinión nos ayuda a mejorar ❤️
```

## 🔧 Configuración de Supabase en n8n

### Credenciales

1. En n8n, ve a **Credentials**
2. Agrega **Supabase**
3. Configura:
   - Host: `https://tu-proyecto.supabase.co`
   - Service Role Key: (obtén desde Supabase > Settings > API)

### Consultas Útiles

**Obtener citas de mañana**:
```sql
SELECT 
  c.*, 
  cl.nombre, 
  cl.telefono,
  s.nombre as servicio_nombre
FROM citas c
JOIN clientes cl ON c.cliente_id = cl.id
JOIN servicios s ON c.servicio_id = s.id
WHERE c.fecha = CURRENT_DATE + INTERVAL '1 day'
AND c.estado = 'confirmada'
```

**Obtener citas de hoy**:
```sql
SELECT 
  c.*, 
  cl.nombre, 
  cl.telefono,
  s.nombre as servicio_nombre
FROM citas c
JOIN clientes cl ON c.cliente_id = cl.id
JOIN servicios s ON c.servicio_id = s.id
WHERE c.fecha = CURRENT_DATE
AND c.estado = 'confirmada'
```

## 📱 Configuración de WhatsApp

### Opción 1: Twilio (Recomendado para producción)

1. Crea cuenta en [Twilio](https://www.twilio.com)
2. Activa WhatsApp Business API
3. En n8n:
   - Agrega credenciales de Twilio
   - Usa el nodo **Twilio**
   - Configura el número de WhatsApp

### Opción 2: Evolution API (Alternativa)

1. Instala Evolution API
2. Conecta tu WhatsApp
3. En n8n:
   - Usa nodo **HTTP Request**
   - Endpoint: `https://tu-evolution-api.com/message/sendText`

### Opción 3: Baileys (Solo desarrollo)

No recomendado para producción, pero útil para pruebas.

## 🎯 Flujo Completo Recomendado

```
┌─────────────────────────────────────────────┐
│  CLIENTE AGENDA EN LA WEB                   │
└─────────────────┬───────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────┐
│  API crea cita en Supabase                  │
└─────────────────┬───────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────┐
│  Webhook a n8n: /confirmar-cita             │
└─────────────────┬───────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────┐
│  n8n envía WhatsApp de confirmación         │
└─────────────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────┐
│  Cron diario: Recordatorio 24h antes        │
└─────────────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────┐
│  Cron horario: Recordatorio 2h antes        │
└─────────────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────┐
│  Cliente asiste al spa                      │
└─────────────────┬───────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────┐
│  Actualizar estado: "asistio"               │
└─────────────────┬───────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────┐
│  Cron diario: Seguimiento post-servicio     │
└─────────────────────────────────────────────┘
```

## 📊 Tabla de Interacciones

Para trackear todas las comunicaciones, usa la tabla `interacciones`:

```typescript
await supabase.from('interacciones').insert({
  cliente_id: cliente.id,
  tipo: 'confirmacion_cita',
  canal: 'whatsapp',
  estado: 'enviado',
  fecha_envio: new Date().toISOString(),
});
```

## 🔐 Seguridad

1. **Nunca expongas** tu Service Role Key de Supabase en el frontend
2. Usa **variables de entorno** en n8n
3. Valida los webhooks con **tokens secretos**
4. Implementa **rate limiting** en los endpoints

## 🧪 Testing

### Probar Webhook Localmente

1. Usa [ngrok](https://ngrok.com) para exponer tu localhost:
```bash
ngrok http 3000
```

2. Usa la URL de ngrok en n8n temporalmente

3. Crea una cita de prueba y verifica que llegue a n8n

## 📝 Ejemplo de Workflow Completo en n8n

```json
{
  "name": "Spa - Confirmación de Cita",
  "nodes": [
    {
      "name": "Webhook",
      "type": "n8n-nodes-base.webhook",
      "position": [250, 300],
      "webhookId": "confirmar-cita"
    },
    {
      "name": "Formatear Mensaje",
      "type": "n8n-nodes-base.set",
      "position": [450, 300],
      "parameters": {
        "values": {
          "string": [
            {
              "name": "mensaje",
              "value": "¡Hola {{$json.cliente.nombre}}! Tu cita ha sido confirmada..."
            }
          ]
        }
      }
    },
    {
      "name": "Enviar WhatsApp",
      "type": "n8n-nodes-base.twilio",
      "position": [650, 300],
      "parameters": {
        "resource": "message",
        "operation": "send",
        "from": "whatsapp:+14155238886",
        "to": "whatsapp:{{$json.cliente.telefono}}",
        "message": "={{$json.mensaje}}"
      }
    }
  ]
}
```

## 🎓 Recursos Adicionales

- [Documentación de n8n](https://docs.n8n.io)
- [Twilio WhatsApp API](https://www.twilio.com/docs/whatsapp)
- [Supabase Webhooks](https://supabase.com/docs/guides/database/webhooks)

---

**¡Automatiza y escala tu spa! 🚀**
