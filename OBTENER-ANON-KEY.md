# 🔑 Cómo Obtener tu ANON KEY de Supabase

## ⚠️ Problema Detectado

La ANON KEY actual en `.env.local` no es válida (Error 401: No autorizado).

## 📋 Pasos para Obtener la ANON KEY Correcta

### 1. Ir a la Configuración de API

Abre este enlace en tu navegador:

👉 **https://app.supabase.com/project/whouejjrpjcvoueyajbu/settings/api**

### 2. Ubicar la Sección "Project API keys"

Verás una sección que dice **"Project API keys"** con dos claves:

- **anon public** ← Esta es la que necesitas ✅
- **service_role** ← NO uses esta (es secreta) ❌

### 3. Copiar la ANON KEY

1. Busca la clave que dice **"anon"** o **"anon public"**
2. Haz clic en el icono de copiar (📋) al lado de la clave
3. La clave debe empezar con: `eyJ...`

### 4. Actualizar .env.local

Abre el archivo `.env.local` en tu proyecto y reemplaza la línea:

```env
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indob3VlampycGpjdm91ZXlhamJ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUxNDMzMjYsImV4cCI6MjA5MDcxOTMyNn0.kZtL7A_wZhygZt-7erVTKpXz6YwyFoOsL-omMxbtgTo
```

Por:

```env
NEXT_PUBLIC_SUPABASE_ANON_KEY=TU_CLAVE_REAL_AQUI
```

**IMPORTANTE**: Asegúrate de copiar la clave COMPLETA (es muy larga, ~200 caracteres)

### 5. Verificar la Configuración

Ejecuta el script de verificación:

```bash
node scripts/test-supabase.js
```

Deberías ver:
```
✅ Conexión exitosa con Supabase!
📊 Probando consulta a tabla "servicios"...
✅ Tabla "servicios" encontrada
```

## 🖼️ Guía Visual

### Paso 1: Ir a Settings > API
![Settings API](https://supabase.com/docs/img/api-settings.png)

### Paso 2: Copiar anon public key
Busca la sección que dice:
```
Project API keys
┌─────────────────────────────────────────┐
│ anon                                    │
│ public                                  │
│ eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9... │ 📋
└─────────────────────────────────────────┘
```

## ⚠️ Errores Comunes

### Error 1: Clave Incompleta
❌ **Problema**: Solo copiaste parte de la clave
✅ **Solución**: La clave debe tener ~200 caracteres y 3 partes separadas por puntos

Ejemplo de clave válida:
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indob3VlampycGpjdm91ZXlhamJ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDM3MTI4NzAsImV4cCI6MjA1OTI4ODg3MH0.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

### Error 2: Usaste service_role en lugar de anon
❌ **Problema**: Copiaste la clave incorrecta
✅ **Solución**: Usa la clave que dice **"anon"** o **"anon public"**

### Error 3: Espacios o saltos de línea
❌ **Problema**: La clave tiene espacios o está en múltiples líneas
✅ **Solución**: La clave debe estar en UNA sola línea, sin espacios

## 🔍 Verificar que la Clave es Correcta

Una ANON KEY válida tiene esta estructura:

```
eyJ[...].eyJ[...].XXX[...]
│      │      │
│      │      └─ Firma (signature)
│      └─ Payload (datos)
└─ Header
```

Puedes decodificar tu clave en: https://jwt.io

Deberías ver algo como:
```json
{
  "iss": "supabase",
  "ref": "whouejjrpjcvoueyajbu",
  "role": "anon",
  "iat": 1775143326,
  "exp": 2090719326
}
```

Si ves `"role": "anon"`, ¡es la correcta! ✅

## 🚀 Después de Actualizar

1. Guarda el archivo `.env.local`
2. Ejecuta: `node scripts/test-supabase.js`
3. Si todo está bien, ejecuta: `npm run dev`
4. Abre: http://localhost:3000

## 🆘 Si Sigue sin Funcionar

1. **Verifica que estás en el proyecto correcto**
   - URL debe ser: `whouejjrpjcvoueyajbu.supabase.co`

2. **Verifica que el proyecto está activo**
   - Ve a: https://app.supabase.com/project/whouejjrpjcvoueyajbu
   - El proyecto debe estar en estado "Active"

3. **Regenera la clave**
   - En Settings > API
   - Busca "Reset API keys"
   - Regenera la anon key
   - Copia la nueva clave

4. **Verifica tu conexión a internet**
   ```bash
   ping whouejjrpjcvoueyajbu.supabase.co
   ```

## 📞 Enlaces Útiles

- **API Settings**: https://app.supabase.com/project/whouejjrpjcvoueyajbu/settings/api
- **Dashboard**: https://app.supabase.com/project/whouejjrpjcvoueyajbu
- **Documentación**: https://supabase.com/docs/guides/api

---

**Una vez tengas la ANON KEY correcta, todo funcionará! 🎉**
