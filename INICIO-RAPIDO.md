# ⚡ Inicio Rápido - Tu Proyecto

Ya tienes la base de datos configurada. Solo necesitas 3 pasos para ejecutar el proyecto.

## 📋 Paso 1: Obtener tu ANON KEY (2 minutos)

1. Ve a: https://app.supabase.com/project/whouejjrpjcvoueyajbu/settings/api

2. En la sección **Project API keys**, copia el valor de **anon public**
   (Es una clave larga que empieza con `eyJ...`)

3. Abre el archivo `.env.local` en este proyecto

4. Reemplaza esta línea:
   ```
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.placeholder
   ```
   
   Por:
   ```
   NEXT_PUBLIC_SUPABASE_ANON_KEY=TU_CLAVE_REAL_AQUI
   ```

5. Guarda el archivo

## 📦 Paso 2: Instalar Dependencias (3 minutos)

```bash
npm install
```

Si tienes problemas, lee `INSTALL.md`

## 🚀 Paso 3: Ejecutar el Proyecto (1 minuto)

```bash
npm run dev
```

Abre tu navegador en: http://localhost:3000

## ✅ Verificación

Deberías ver:
- ✅ Página principal cargando
- ✅ Servicios desde tu base de datos
- ✅ Formulario de reservas funcionando

## 🧪 Prueba Rápida

1. Ve a la sección "Reserva tu Experiencia"
2. Selecciona un servicio
3. Elige una fecha
4. Selecciona una hora
5. Completa el formulario
6. Click en "Confirmar Reserva"

Si funciona, verás: "¡Reserva confirmada!"

## 🔍 Verificar en Supabase

1. Ve a: https://app.supabase.com/project/whouejjrpjcvoueyajbu/editor
2. Abre la tabla `citas`
3. Deberías ver tu cita creada

## 🐛 Problemas Comunes

### "supabaseUrl is required"
- Verifica que `.env.local` existe
- Verifica que pegaste bien la ANON KEY
- Reinicia el servidor: `Ctrl+C` y `npm run dev`

### No aparecen servicios
- Ve a Supabase > Table Editor > `servicios`
- Verifica que hay servicios con `activo = true`
- Si no hay, agrega algunos desde el editor

### Error al instalar
- Lee `INSTALL.md`
- Intenta: `npm cache clean --force` y luego `npm install`

## 📱 Configurar WhatsApp

Edita `.env.local` y cambia:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=573001234567
```

Por tu número real (código de país + número sin espacios)

## 🎨 Personalizar

Lee estos archivos en orden:
1. `CUSTOMIZATION-GUIDE.md` - Cambiar colores, textos, imágenes
2. `N8N-INTEGRATION.md` - Automatizar WhatsApp
3. `DEPLOYMENT.md` - Publicar en internet

## 🎯 Siguiente Paso

Una vez funcione en local, personaliza:
- Nombre del spa
- Colores
- Servicios
- Imágenes
- Información de contacto

Luego despliega en Vercel (gratis) siguiendo `DEPLOYMENT.md`

---

**¡Tu spa estará online en menos de 1 hora! 🚀**

**Tiempo total**: ~10 minutos
