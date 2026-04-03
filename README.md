# 🌿 SPA LUXURY - Sistema de Gestión Integral

Sistema web completo para la gestión de un spa, con agendamiento inteligente, integración con WhatsApp y automatización de procesos.

## ✨ Características

- 🎨 **UI Premium**: Diseño minimalista con glassmorphism y animaciones elegantes
- 📅 **Agendamiento Inteligente**: Sistema que calcula disponibilidad en tiempo real
- 💾 **Base de Datos Real**: Integración completa con Supabase (PostgreSQL)
- 📱 **WhatsApp**: Botón flotante y preparado para automatización con n8n
- 🖼️ **Gestión de Imágenes**: Storage en Supabase para fotos de servicios
- 📊 **Escalable**: Arquitectura lista para crecer con tu negocio

## 🚀 Instalación Rápida

### 1. Clonar e Instalar Dependencias

```bash
cd spa-luxury-system
npm install
```

### 2. Configurar Supabase

#### ⚠️ IMPORTANTE: Base de Datos Ya Configurada

Si ya tienes una base de datos Supabase configurada, **NO ejecutes el archivo `supabase-schema.sql`**.

Lee el archivo `CONFIGURACION-SUPABASE.md` para instrucciones específicas.

#### a) Si necesitas crear un nuevo proyecto

1. Ve a [https://supabase.com](https://supabase.com)
2. Crea una cuenta y un nuevo proyecto
3. Espera a que se complete la configuración (2-3 minutos)

#### b) Ejecutar el Schema SQL (Solo si es un proyecto nuevo)

1. En tu proyecto de Supabase, ve a **SQL Editor**
2. Copia todo el contenido de `supabase-schema.sql`
3. Pégalo en el editor y haz clic en **Run**
4. Esto creará todas las tablas y datos de ejemplo

#### c) Configurar Storage para Imágenes

1. Ve a **Storage** en el panel de Supabase
2. Crea un nuevo bucket llamado `servicios`
3. Haz el bucket **público**:
   - Click en el bucket > Policies
   - Crea una política de SELECT pública
   - Policy name: `Public Access`
   - Policy definition: `true`
   - Allowed operations: `SELECT`

#### d) Obtener Credenciales

1. Ve a **Settings** > **API**
2. Copia:
   - `Project URL`
   - `anon public` key

### 3. Configurar Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```bash
cp .env.local.example .env.local
```

Edita `.env.local` y pega tus credenciales:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-clave-anonima-aqui
NEXT_PUBLIC_WHATSAPP_NUMBER=573001234567
```

### 4. Ejecutar en Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🎨 Personalización

### Cambiar Colores

Edita `tailwind.config.ts`:

```typescript
colors: {
  gold: "#C9A961",      // Color dorado
  forest: "#2C4A2E",    // Verde bosque
  cream: "#FAF8F5",     // Crema
}
```

### Cambiar Logo y Nombre

Edita `components/Navbar.tsx`:

```tsx
<a href="#inicio" className="text-2xl font-bold text-forest">
  TU NOMBRE <span className="text-gold">SPA</span>
</a>
```

### Cambiar Imagen del Hero

Edita `components/Hero.tsx` y reemplaza la URL de la imagen:

```tsx
backgroundImage: 'url(TU_IMAGEN_AQUI)',
```

### Cambiar Número de WhatsApp

Edita `.env.local`:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=57XXXXXXXXXX
```

### Agregar/Editar Servicios

Tienes dos opciones:

#### Opción 1: Desde Supabase (Recomendado)

1. Ve a **Table Editor** > `servicios`
2. Haz clic en **Insert row**
3. Llena los campos:
   - `nombre`: Nombre del servicio
   - `descripcion`: Descripción detallada
   - `precio`: Precio en números (ej: 80000)
   - `duracion_min`: Duración en minutos (ej: 60)
   - `buffer_min`: Tiempo de preparación (ej: 15)
   - `imagen_url`: URL de la imagen
   - `activo`: true

#### Opción 2: Subir Imágenes a Supabase Storage

1. Ve a **Storage** > `servicios`
2. Sube tu imagen
3. Copia la URL pública
4. Úsala en el campo `imagen_url`

### Cambiar Testimonios

Edita `components/Testimonials.tsx`:

```tsx
const testimonials = [
  {
    id: 1,
    name: 'Nombre del Cliente',
    text: 'Su testimonio aquí...',
    rating: 5,
  },
  // Agrega más...
];
```

### Cambiar Información de Contacto

Edita `components/Footer.tsx` y actualiza:
- Dirección
- Teléfono
- Email
- Horarios
- Redes sociales

## 📊 Estructura de la Base de Datos

### Tablas Principales

- **clientes**: Información de clientes
- **servicios**: Catálogo de servicios
- **citas**: Reservas agendadas
- **disponibilidad**: Horarios laborales
- **pagos**: Registro de pagos
- **bloqueos**: Días/horas bloqueadas
- **interacciones**: Historial de comunicaciones

Ver `supabase-schema.sql` para detalles completos.

## 🤖 Automatización con n8n

El sistema está preparado para integrarse con n8n para automatizar:

### Flujos Recomendados

1. **Confirmación de Cita**
   - Trigger: Nueva cita creada
   - Acción: Enviar WhatsApp de confirmación

2. **Recordatorios**
   - Trigger: 24 horas antes de la cita
   - Acción: Enviar recordatorio por WhatsApp

3. **Seguimiento Post-Servicio**
   - Trigger: 1 día después de la cita
   - Acción: Enviar mensaje de agradecimiento

### Configuración

En `app/api/bookings/route.ts` hay un comentario donde puedes agregar el webhook de n8n:

```typescript
// 👉 AQUÍ SE PUEDE INTEGRAR N8N
await fetch('https://tu-n8n.com/webhook/confirmar-cita', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ cita, cliente }),
});
```

## 🚀 Deploy en Vercel

### 1. Preparar el Proyecto

```bash
npm run build
```

Si hay errores, corrígelos antes de continuar.

### 2. Deploy

#### Opción A: Desde GitHub

1. Sube tu código a GitHub
2. Ve a [vercel.com](https://vercel.com)
3. Importa tu repositorio
4. Agrega las variables de entorno:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`
5. Haz clic en **Deploy**

#### Opción B: Desde CLI

```bash
npm install -g vercel
vercel
```

Sigue las instrucciones y agrega las variables de entorno cuando te lo pida.

## 📱 Funcionalidades del Sistema

### Para Clientes

- ✅ Ver catálogo de servicios
- ✅ Agendar citas en tiempo real
- ✅ Ver horarios disponibles
- ✅ Contacto directo por WhatsApp
- ✅ Confirmación automática

### Para el Spa

- ✅ Gestión de servicios desde Supabase
- ✅ Control de disponibilidad
- ✅ Registro de clientes
- ✅ Historial de citas
- ✅ Preparado para reportes y analytics

## 🔧 Tecnologías Utilizadas

- **Frontend**: Next.js 15, React 19, TypeScript
- **Estilos**: Tailwind CSS
- **Animaciones**: Framer Motion
- **Base de Datos**: Supabase (PostgreSQL)
- **Storage**: Supabase Storage
- **Deploy**: Vercel
- **Automatización**: n8n (opcional)

## 📖 Estructura del Proyecto

```
spa-luxury-system/
├── app/
│   ├── api/
│   │   └── bookings/
│   │       └── route.ts          # API para crear citas
│   ├── layout.tsx                # Layout principal
│   ├── page.tsx                  # Página principal
│   └── globals.css               # Estilos globales
├── components/
│   ├── Navbar.tsx                # Barra de navegación
│   ├── Hero.tsx                  # Sección hero
│   ├── ServiciosGrid.tsx         # Grid de servicios
│   ├── BookingForm.tsx           # Formulario de reservas
│   ├── Testimonials.tsx          # Testimonios
│   ├── Footer.tsx                # Footer
│   └── WhatsAppButton.tsx        # Botón flotante de WhatsApp
├── lib/
│   ├── supabase.ts               # Cliente de Supabase
│   ├── queries.ts                # Consultas a la BD
│   └── booking-logic.ts          # Lógica de agendamiento
├── supabase-schema.sql           # Schema de la base de datos
├── .env.local.example            # Ejemplo de variables de entorno
└── README.md                     # Este archivo
```

## 🐛 Solución de Problemas

### Error: "supabaseUrl is required"

- Verifica que `.env.local` existe y tiene las credenciales correctas
- Reinicia el servidor de desarrollo (`npm run dev`)

### No aparecen los servicios

- Verifica que ejecutaste el SQL en Supabase
- Revisa la consola del navegador para errores
- Verifica que los servicios tienen `activo = true`

### Las imágenes no cargan

- Verifica que el bucket `servicios` es público
- Revisa las políticas de acceso en Supabase Storage
- Usa URLs completas de Supabase Storage

### Error al crear cita

- Verifica que todas las tablas existen en Supabase
- Revisa la consola del navegador y del servidor
- Verifica que las relaciones entre tablas están correctas

## 📞 Soporte

Si tienes problemas:

1. Revisa la consola del navegador (F12)
2. Revisa los logs de Supabase
3. Verifica que todas las variables de entorno están configuradas
4. Asegúrate de que el schema SQL se ejecutó correctamente

## 🎯 Próximos Pasos

- [ ] Agregar panel de administración
- [ ] Implementar sistema de pagos
- [ ] Conectar n8n para automatizaciones
- [ ] Agregar dashboard con métricas
- [ ] Implementar sistema de membresías
- [ ] Agregar notificaciones por email

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso personal y comercial.

---

**¡Listo para transformar tu spa! 🌿✨**
