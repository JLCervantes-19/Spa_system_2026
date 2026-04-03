# 🔐 Configuración de Supabase - Tu Proyecto

## ✅ Base de Datos Ya Configurada

Tu base de datos ya está en la nube y lista para usar:

- **Host**: `db.whouejjrpjcvoueyajbu.supabase.co`
- **Puerto**: `5432`
- **Base de datos**: `postgres`
- **Usuario**: `postgres`
- **Password**: `roztyz-vaScys-mysto5`

## 🔑 Obtener tu ANON KEY

Para que la aplicación web funcione, necesitas obtener tu **ANON KEY** (clave pública):

### Paso 1: Ir a la Configuración de API

1. Ve a: [https://app.supabase.com/project/whouejjrpjcvoueyajbu/settings/api](https://app.supabase.com/project/whouejjrpjcvoueyajbu/settings/api)

2. Busca la sección **Project API keys**

3. Copia el valor de **anon public** (es una clave larga que empieza con `eyJ...`)

### Paso 2: Actualizar .env.local

Abre el archivo `.env.local` y reemplaza la línea:

```env
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.placeholder
```

Por:

```env
NEXT_PUBLIC_SUPABASE_ANON_KEY=TU_CLAVE_REAL_AQUI
```

## ⚠️ IMPORTANTE: No Ejecutar el SQL

**NO ejecutes el archivo `supabase-schema.sql`** ya que tu base de datos ya está creada y configurada.

Si ya tienes las tablas creadas, el sistema funcionará directamente con tu estructura existente.

## 🔍 Verificar Tablas Existentes

Para verificar que tu base de datos tiene las tablas necesarias:

1. Ve a: [https://app.supabase.com/project/whouejjrpjcvoueyajbu/editor](https://app.supabase.com/project/whouejjrpjcvoueyajbu/editor)

2. Verifica que existan estas tablas:
   - ✅ `clientes`
   - ✅ `servicios`
   - ✅ `citas`
   - ✅ `disponibilidad`
   - ✅ `pagos` (opcional)
   - ✅ `bloqueos` (opcional)
   - ✅ `interacciones` (opcional)

## 📊 Verificar Datos de Servicios

1. Ve a: [https://app.supabase.com/project/whouejjrpjcvoueyajbu/editor](https://app.supabase.com/project/whouejjrpjcvoueyajbu/editor)

2. Haz clic en la tabla `servicios`

3. Verifica que tengas servicios con:
   - `activo = true`
   - `imagen_url` con URLs válidas
   - `precio`, `duracion_min`, `buffer_min` configurados

Si no tienes servicios, puedes agregar algunos de ejemplo desde el editor de tablas.

## 🖼️ Configurar Storage (Si no está configurado)

Si necesitas subir imágenes de servicios:

1. Ve a: [https://app.supabase.com/project/whouejjrpjcvoueyajbu/storage/buckets](https://app.supabase.com/project/whouejjrpjcvoueyajbu/storage/buckets)

2. Si no existe, crea un bucket llamado `servicios`

3. Hazlo público:
   - Click en el bucket > Policies
   - Crea una política de SELECT pública

## 🚀 Ejecutar el Proyecto

Una vez tengas tu ANON KEY configurada:

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## ✅ Verificación Rápida

El sistema debería:
- ✅ Cargar la página principal
- ✅ Mostrar los servicios desde tu base de datos
- ✅ Permitir seleccionar fechas y horarios
- ✅ Crear citas en tu base de datos

## 🔧 Solución de Problemas

### Error: "supabaseUrl is required"
- Verifica que `.env.local` existe
- Verifica que copiaste bien la URL y la ANON KEY
- Reinicia el servidor (`Ctrl+C` y `npm run dev`)

### No aparecen servicios
- Ve a Supabase > Table Editor > `servicios`
- Verifica que hay servicios con `activo = true`
- Verifica que la ANON KEY es correcta

### Error al crear cita
- Verifica que todas las tablas existen
- Verifica las relaciones entre tablas (foreign keys)
- Revisa la consola del navegador (F12)

## 📞 Accesos Directos

- **Dashboard**: [https://app.supabase.com/project/whouejjrpjcvoueyajbu](https://app.supabase.com/project/whouejjrpjcvoueyajbu)
- **API Settings**: [https://app.supabase.com/project/whouejjrpjcvoueyajbu/settings/api](https://app.supabase.com/project/whouejjrpjcvoueyajbu/settings/api)
- **Table Editor**: [https://app.supabase.com/project/whouejjrpjcvoueyajbu/editor](https://app.supabase.com/project/whouejjrpjcvoueyajbu/editor)
- **Storage**: [https://app.supabase.com/project/whouejjrpjcvoueyajbu/storage/buckets](https://app.supabase.com/project/whouejjrpjcvoueyajbu/storage/buckets)

## 🔐 Seguridad

**NUNCA compartas**:
- ❌ Service Role Key (la clave secreta)
- ❌ Database Password en el código

**Puedes compartir**:
- ✅ ANON KEY (es pública y segura)
- ✅ Supabase URL (es pública)

---

**Tu base de datos está lista. Solo necesitas la ANON KEY para conectar la web! 🚀**
