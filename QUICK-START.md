# ⚡ Guía de Inicio Rápido

Pon tu sistema en funcionamiento en 15 minutos.

## 📋 Requisitos

- Node.js 18+ instalado
- Cuenta en Supabase (gratis)
- Editor de código (VS Code recomendado)

## 🚀 Pasos

### 1. Instalar Dependencias (2 min)

```bash
cd spa-luxury-system
npm install
```

### 2. Configurar Supabase (5 min)

#### ⚠️ Si ya tienes una base de datos Supabase

Lee el archivo `CONFIGURACION-SUPABASE.md` y salta al paso 2.3.

#### a) Crear Proyecto (Solo si es nuevo)

1. Ve a [supabase.com](https://supabase.com)
2. Click en "New Project"
3. Nombre: `spa-luxury`
4. Password: (guarda esto)
5. Region: Elige la más cercana
6. Click "Create new project"
7. Espera 2-3 minutos

#### b) Ejecutar SQL (Solo si es nuevo)

1. En Supabase, ve a **SQL Editor**
2. Abre el archivo `supabase-schema.sql` de este proyecto
3. Copia TODO el contenido
4. Pégalo en el editor de Supabase
5. Click en **Run** (botón verde)
6. Deberías ver: "Success. No rows returned"

#### c) Configurar Storage

1. Ve a **Storage** en el menú lateral
2. Click "Create a new bucket"
3. Nombre: `servicios`
4. Public bucket: ✅ (activado)
5. Click "Create bucket"

#### d) Obtener Credenciales

1. Ve a **Settings** > **API**
2. Copia:
   - `Project URL`
   - `anon public` key (la primera, NO la service_role)

### 3. Configurar Variables de Entorno (1 min)

```bash
cp .env.local.example .env.local
```

Edita `.env.local` y pega tus valores:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
NEXT_PUBLIC_WHATSAPP_NUMBER=573001234567
```

### 4. Ejecutar el Proyecto (1 min)

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## ✅ Verificación

Deberías ver:

- ✅ Página principal cargando
- ✅ 5 servicios de ejemplo en la sección "Terapias"
- ✅ Formulario de reservas funcionando
- ✅ Botón de WhatsApp flotante

## 🎨 Personalización Básica (5 min)

### Cambiar Nombre del Spa

Edita `components/Navbar.tsx` línea 42:

```tsx
SPA <span className="text-gold">LUXURY</span>
```

Cambia por:

```tsx
TU NOMBRE <span className="text-gold">SPA</span>
```

### Cambiar Número de WhatsApp

Ya lo hiciste en `.env.local` ✅

### Cambiar Colores

Edita `tailwind.config.ts`:

```typescript
colors: {
  gold: "#TU_COLOR",
  forest: "#TU_COLOR",
  cream: "#TU_COLOR",
}
```

Reinicia el servidor:

```bash
# Ctrl+C para detener
npm run dev
```

## 🧪 Probar el Sistema

### Crear una Reserva de Prueba

1. Ve a la sección "Reserva tu Experiencia"
2. Selecciona un servicio
3. Llena el formulario:
   - Nombre: Tu nombre
   - Teléfono: 3001234567
   - Email: test@test.com
   - Fecha: Mañana
   - Hora: Cualquiera disponible
4. Click "Confirmar Reserva"
5. Deberías ver: "¡Reserva confirmada!"

### Verificar en Supabase

1. Ve a Supabase > **Table Editor** > `citas`
2. Deberías ver tu cita creada
3. Ve a `clientes`
4. Deberías ver tu cliente creado

## 🐛 Problemas Comunes

### "supabaseUrl is required"

- Verifica que `.env.local` existe
- Verifica que copiaste las credenciales correctamente
- Reinicia el servidor (`Ctrl+C` y `npm run dev`)

### No aparecen los servicios

- Verifica que ejecutaste el SQL en Supabase
- Ve a Supabase > Table Editor > `servicios`
- Deberían haber 5 servicios con `activo = true`

### Error al crear cita

- Abre la consola del navegador (F12)
- Ve a la pestaña "Console"
- Copia el error y revisa el README.md

## 📚 Próximos Pasos

1. ✅ Sistema funcionando
2. 📖 Lee `README.md` para personalización completa
3. 🎨 Lee `CUSTOMIZATION-GUIDE.md` para diseño
4. 🤖 Lee `N8N-INTEGRATION.md` para automatización
5. 🚀 Lee `README.md` sección "Deploy en Vercel"

## 💡 Tips

- Guarda tus credenciales de Supabase en un lugar seguro
- Haz commits frecuentes en Git
- Prueba en móvil (el 80% de tus clientes usarán móvil)
- Optimiza las imágenes antes de subirlas

## 🆘 Ayuda

Si tienes problemas:

1. Revisa la consola del navegador (F12)
2. Revisa la terminal donde corre `npm run dev`
3. Consulta el `README.md` completo
4. Verifica que todas las tablas existen en Supabase

## 🎉 ¡Listo!

Tu sistema está funcionando. Ahora personalízalo y lánzalo al mundo.

---

**Tiempo total: ~15 minutos** ⏱️
