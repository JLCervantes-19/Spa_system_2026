#!/bin/bash

# Script simple para verificar la conexión con Supabase
# Ejecutar con: bash scripts/verificar-conexion.sh

echo "🔍 Verificando conexión con Supabase..."
echo ""

# Leer variables del .env.local
if [ ! -f .env.local ]; then
    echo "❌ Error: No se encontró el archivo .env.local"
    exit 1
fi

SUPABASE_URL=$(grep NEXT_PUBLIC_SUPABASE_URL .env.local | cut -d '=' -f2)
SUPABASE_KEY=$(grep NEXT_PUBLIC_SUPABASE_ANON_KEY .env.local | cut -d '=' -f2)

echo "✅ Variables encontradas:"
echo "   URL: ${SUPABASE_URL:0:30}..."
echo "   KEY: ${SUPABASE_KEY:0:30}..."
echo ""

# Probar conexión
echo "🔌 Probando conexión..."
RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" \
  -H "apikey: $SUPABASE_KEY" \
  -H "Authorization: Bearer $SUPABASE_KEY" \
  "$SUPABASE_URL/rest/v1/")

echo "   Status Code: $RESPONSE"
echo ""

if [ "$RESPONSE" = "200" ]; then
    echo "✅ ¡Conexión exitosa!"
    echo ""
    echo "🚀 Siguiente paso:"
    echo "   npm run dev"
    echo "   Luego abre: http://localhost:3000"
elif [ "$RESPONSE" = "401" ]; then
    echo "❌ Error de autenticación (401)"
    echo ""
    echo "La ANON KEY no es válida. Sigue estos pasos:"
    echo ""
    echo "1. Ve a: https://app.supabase.com/project/whouejjrpjcvoueyajbu/settings/api"
    echo "2. Copia la clave 'anon public'"
    echo "3. Pégala en .env.local"
    echo ""
    echo "📖 Lee OBTENER-ANON-KEY.md para más detalles"
else
    echo "❌ Error de conexión (Status: $RESPONSE)"
    echo ""
    echo "Verifica:"
    echo "- Tu conexión a internet"
    echo "- Que el proyecto de Supabase esté activo"
fi
