# 🔑 Diferencia entre URLs de Supabase

## ⚠️ Problema Común

Hay **DOS tipos de URLs** en Supabase y es fácil confundirlas:

## 1️⃣ Connection String (PostgreSQL) ❌

**NO uses esta para la aplicación web:**

```
postgresql://postgres:[PASSWORD]@db.whouejjrpjcvoueyajbu.supabase.co:5432/postgres
```

**Para qué sirve**: Conectar directamente a la base de datos con herramientas como:
- pgAdmin
- DBeaver
- psql
- Prisma
- TypeORM

## 2️⃣ API URL (REST) ✅

**SÍ usa esta para la aplicación web:**

```
https://whouejjrpjcvoueyajbu.supabase.co
```

**Para qué sirve**: Conectar desde tu aplicación web usando el cliente de Supabase

---

## 📋 Configuración Correcta

Tu `.env.local` debe tener:

```env
# ✅ CORRECTO - URL de la API REST
NEXT_PUBLIC_SUPABASE_URL=https://whouejjrpjcvoueyajbu.supabase.co

# ✅ CORRECTO - ANON KEY (clave pública)
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**NO debe tener:**

```env
# ❌ INCORRECTO - Connection string de PostgreSQL
NEXT_PUBLIC_SUPABASE_URL=postgresql://postgres:...
```

---

## 🔍 Dónde Encontrar Cada Una

### API URL (la que necesitas)

1. Ve a: https://app.supabase.com/project/whouejjrpjcvoueyajbu/settings/api
2. Busca la sección **"Project URL"** o **"API URL"**
3. Copia la URL que empieza con `https://`

**Ejemplo**:
```
Project URL
https://whouejjrpjcvoueyajbu.supabase.co
```

### Connection String (NO la necesitas para la web)

1. Ve a: https://app.supabase.com/project/whouejjrpjcvoueyajbu/settings/database
2. Busca **"Connection string"**
3. Esta es solo para conexiones directas a PostgreSQL

---

## 🔑 Sobre la ANON KEY

Tu ANON KEY actual parece estar expirada o ser inválida.

### Cómo Obtener una Nueva

1. Ve a: https://app.supabase.com/project/whouejjrpjcvoueyajbu/settings/api

2. Busca la sección **"Project API keys"**

3. Verás dos claves:
   ```
   anon
   public
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...  [📋 Copiar]
   
   service_role
   secret
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...  [📋 Copiar]
   ```

4. **Copia la primera** (anon public) - NO la service_role

5. Pégala en `.env.local`

---

## ✅ Verificación Final

Después de actualizar, ejecuta:

```bash
node scripts/test-supabase.js
```

Deberías ver:

```
✅ Formato de URL válido
✅ Formato de ANON KEY válido
✅ Conexión exitosa con Supabase!
📊 Probando consulta a tabla "servicios"...
```

---

## 🎯 Resumen

| Tipo | Formato | Uso |
|------|---------|-----|
| **API URL** ✅ | `https://xxx.supabase.co` | Aplicación web |
| **Connection String** ❌ | `postgresql://postgres:...` | Herramientas de BD |

**Para tu aplicación web, SIEMPRE usa la API URL (https://...)**

---

## 🆘 Si Sigue sin Funcionar

1. **Verifica que el proyecto esté activo**:
   - Ve a: https://app.supabase.com/project/whouejjrpjcvoueyajbu
   - El estado debe ser "Active" (verde)

2. **Regenera las claves**:
   - En Settings > API
   - Busca "Reset API keys"
   - Regenera la anon key
   - Copia la nueva

3. **Verifica que no haya espacios**:
   - La ANON KEY debe estar en UNA sola línea
   - Sin espacios al inicio o al final
   - Sin saltos de línea

---

**¡Con la URL y ANON KEY correctas, todo funcionará! 🚀**
