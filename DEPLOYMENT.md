# 🚀 Guía de Despliegue en Vercel

Esta guía te llevará paso a paso para publicar tu sistema en producción.

## ✅ Pre-requisitos

Antes de desplegar, asegúrate de que:

- [ ] El proyecto funciona correctamente en local (`npm run dev`)
- [ ] Supabase está configurado y funcionando
- [ ] Has personalizado textos, colores e imágenes
- [ ] Has probado crear al menos una cita de prueba
- [ ] Tienes una cuenta en GitHub (gratis)
- [ ] Tienes una cuenta en Vercel (gratis)

## 📝 Paso 1: Preparar el Proyecto

### 1.1 Verificar que Build Funciona

```bash
npm run build
```

Si hay errores, corrígelos antes de continuar.

### 1.2 Crear Repositorio en GitHub

1. Ve a [github.com](https://github.com)
2. Click en "New repository"
3. Nombre: `spa-luxury-system`
4. Descripción: "Sistema de gestión para spa"
5. Visibilidad: Private (recomendado)
6. Click "Create repository"

### 1.3 Subir Código a GitHub

```bash
# Inicializar Git (si no lo has hecho)
git init

# Agregar todos los archivos
git add .

# Hacer commit
git commit -m "Initial commit - Sistema SPA Luxury"

# Conectar con GitHub (reemplaza con tu URL)
git remote add origin https://github.com/tu-usuario/spa-luxury-system.git

# Subir código
git branch -M main
git push -u origin main
```

## 🚀 Paso 2: Desplegar en Vercel

### 2.1 Conectar GitHub con Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Click "Sign Up" o "Log In"
3. Elige "Continue with GitHub"
4. Autoriza Vercel

### 2.2 Importar Proyecto

1. En Vercel, click "Add New..." > "Project"
2. Busca `spa-luxury-system`
3. Click "Import"

### 2.3 Configurar Variables de Entorno

En la sección "Environment Variables", agrega:

```
NEXT_PUBLIC_SUPABASE_URL
```
Valor: `https://tu-proyecto.supabase.co`

```
NEXT_PUBLIC_SUPABASE_ANON_KEY
```
Valor: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

```
NEXT_PUBLIC_WHATSAPP_NUMBER
```
Valor: `573001234567`

### 2.4 Deploy

1. Click "Deploy"
2. Espera 2-3 minutos
3. ¡Listo! Tu sitio está en línea

## 🌐 Paso 3: Configurar Dominio Personalizado (Opcional)

### 3.1 Comprar Dominio

Opciones recomendadas:
- [Namecheap](https://www.namecheap.com) (~$10/año)
- [GoDaddy](https://www.godaddy.com)
- [Google Domains](https://domains.google)

Ejemplos:
- `spaluxury.com`
- `tuspa.co`
- `bienestar-spa.com`

### 3.2 Conectar Dominio en Vercel

1. En tu proyecto de Vercel, ve a "Settings" > "Domains"
2. Click "Add"
3. Ingresa tu dominio: `tuspa.com`
4. Click "Add"

### 3.3 Configurar DNS

Vercel te mostrará los registros DNS que debes agregar:

En tu proveedor de dominio, agrega:

**Tipo A**:
- Name: `@`
- Value: `76.76.21.21`

**Tipo CNAME**:
- Name: `www`
- Value: `cname.vercel-dns.com`

Espera 24-48 horas para propagación (usualmente es más rápido).

## 🔒 Paso 4: Configurar HTTPS

Vercel configura HTTPS automáticamente. No necesitas hacer nada.

## 📊 Paso 5: Verificar Despliegue

### 5.1 Checklist de Verificación

Visita tu sitio y verifica:

- [ ] La página carga correctamente
- [ ] Los servicios aparecen
- [ ] El formulario de reservas funciona
- [ ] Se pueden seleccionar horarios
- [ ] El botón de WhatsApp funciona
- [ ] Las imágenes cargan
- [ ] El diseño se ve bien en móvil
- [ ] No hay errores en la consola (F12)

### 5.2 Probar en Diferentes Dispositivos

- [ ] Desktop (Chrome, Firefox, Safari)
- [ ] Tablet
- [ ] Móvil (iOS y Android)

### 5.3 Probar Crear una Cita Real

1. Completa el formulario con datos reales
2. Verifica que la cita se crea en Supabase
3. Verifica que el cliente se crea en Supabase

## 🔧 Paso 6: Configuraciones Adicionales

### 6.1 Configurar Analytics (Opcional)

Vercel ofrece analytics gratis:

1. En tu proyecto, ve a "Analytics"
2. Click "Enable"

### 6.2 Configurar Alertas

1. Ve a "Settings" > "Notifications"
2. Activa notificaciones para:
   - Deployment failed
   - Deployment ready

### 6.3 Configurar Redirects (Si es necesario)

Si quieres que `www.tuspa.com` redirija a `tuspa.com`:

Crea `vercel.json` en la raíz:

```json
{
  "redirects": [
    {
      "source": "/:path*",
      "has": [
        {
          "type": "host",
          "value": "www.tuspa.com"
        }
      ],
      "destination": "https://tuspa.com/:path*",
      "permanent": true
    }
  ]
}
```

## 🔄 Paso 7: Actualizaciones Futuras

### 7.1 Hacer Cambios

```bash
# Edita los archivos que necesites
# Por ejemplo: components/Hero.tsx

# Guardar cambios
git add .
git commit -m "Actualizar texto del hero"
git push
```

### 7.2 Deploy Automático

Vercel detecta el push y despliega automáticamente. ¡No necesitas hacer nada más!

### 7.3 Rollback (Si algo sale mal)

1. Ve a tu proyecto en Vercel
2. Click en "Deployments"
3. Encuentra el deployment anterior que funcionaba
4. Click en los 3 puntos > "Promote to Production"

## 🌍 Paso 8: SEO y Optimización

### 8.1 Verificar SEO

Usa [Google PageSpeed Insights](https://pagespeed.web.dev/):

1. Ingresa tu URL
2. Espera el análisis
3. Objetivo: Score > 90

### 8.2 Registrar en Google Search Console

1. Ve a [search.google.com/search-console](https://search.google.com/search-console)
2. Agrega tu propiedad
3. Verifica el dominio
4. Envía el sitemap: `https://tuspa.com/sitemap.xml`

### 8.3 Crear Sitemap (Opcional)

Crea `app/sitemap.ts`:

```typescript
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://tuspa.com',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
```

## 📱 Paso 9: Configurar WhatsApp Business

### 9.1 Crear Cuenta de WhatsApp Business

1. Descarga WhatsApp Business
2. Registra tu número de negocio
3. Configura:
   - Nombre del negocio
   - Descripción
   - Horarios
   - Ubicación
   - Catálogo (opcional)

### 9.2 Mensaje de Bienvenida

Configura un mensaje automático:

```
¡Hola! 👋 Gracias por contactarnos.

Estamos aquí para ayudarte a encontrar tu momento de bienestar.

También puedes agendar directamente desde nuestra web:
https://tuspa.com

¿En qué podemos ayudarte hoy?
```

### 9.3 Respuestas Rápidas

Crea respuestas rápidas para:
- Horarios
- Precios
- Ubicación
- Servicios disponibles

## 🎉 Paso 10: Lanzamiento

### 10.1 Checklist Final

- [ ] Sitio funcionando en producción
- [ ] Dominio configurado (si aplica)
- [ ] HTTPS activo
- [ ] Todas las funcionalidades probadas
- [ ] WhatsApp Business configurado
- [ ] Google Search Console configurado
- [ ] Analytics activo

### 10.2 Anunciar el Lanzamiento

Comparte en:
- [ ] Instagram Stories
- [ ] Facebook
- [ ] WhatsApp Status
- [ ] Email a clientes existentes

Mensaje sugerido:

```
🎉 ¡Tenemos una sorpresa para ti!

Ahora puedes agendar tus citas de spa 24/7 desde nuestra nueva web:
👉 https://tuspa.com

✨ Elige tu servicio
📅 Selecciona fecha y hora
✅ Confirma en segundos

¡Así de fácil! 🌿

#Spa #Bienestar #Relajación
```

## 📊 Paso 11: Monitoreo

### 11.1 Métricas a Seguir

Semanalmente revisa:
- Visitas al sitio (Vercel Analytics)
- Citas creadas (Supabase)
- Tasa de conversión
- Errores (Vercel Logs)

### 11.2 Revisar Logs

En Vercel:
1. Ve a tu proyecto
2. Click en "Logs"
3. Revisa errores o warnings

### 11.3 Backup de Base de Datos

Supabase hace backups automáticos, pero puedes hacer uno manual:

1. Ve a Supabase > Database
2. Click en "Backups"
3. Click "Create backup"

## 🆘 Solución de Problemas

### Error: "Application error"

1. Ve a Vercel > Logs
2. Identifica el error
3. Corrige en local
4. Push a GitHub

### Sitio lento

1. Optimiza imágenes (usa WebP)
2. Reduce tamaño de imágenes
3. Usa lazy loading

### Formulario no funciona

1. Verifica variables de entorno en Vercel
2. Revisa logs de Supabase
3. Verifica que las tablas existen

## 🎯 Próximos Pasos

Después del lanzamiento:

1. **Semana 1**: Monitorear errores y ajustar
2. **Semana 2**: Recopilar feedback de clientes
3. **Mes 1**: Analizar métricas y optimizar
4. **Mes 2**: Implementar mejoras basadas en datos

## 📞 Recursos

- [Documentación de Vercel](https://vercel.com/docs)
- [Documentación de Next.js](https://nextjs.org/docs)
- [Documentación de Supabase](https://supabase.com/docs)
- [Google Search Console](https://search.google.com/search-console)

---

**¡Felicitaciones! Tu spa está online y listo para recibir clientes 24/7 🎉**
