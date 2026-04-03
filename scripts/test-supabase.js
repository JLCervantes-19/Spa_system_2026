// Script para verificar la conexión con Supabase
// Ejecutar con: node scripts/test-supabase.js

const https = require('https');

// Leer variables de entorno del archivo .env.local
const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', '.env.local');
const envContent = fs.readFileSync(envPath, 'utf8');

const SUPABASE_URL = envContent.match(/NEXT_PUBLIC_SUPABASE_URL=(.+)/)?.[1]?.trim();
const SUPABASE_ANON_KEY = envContent.match(/NEXT_PUBLIC_SUPABASE_ANON_KEY=(.+)/)?.[1]?.trim();

console.log('🔍 Verificando configuración de Supabase...\n');

// 1. Verificar que las variables existen
console.log('✅ Variables de entorno:');
console.log(`   URL: ${SUPABASE_URL ? '✓ Configurada' : '✗ Falta'}`);
console.log(`   ANON KEY: ${SUPABASE_ANON_KEY ? '✓ Configurada' : '✗ Falta'}`);
console.log('');

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error('❌ Error: Faltan variables de entorno');
  process.exit(1);
}

// 2. Verificar formato de la URL
const urlPattern = /^https:\/\/[a-z]+\.supabase\.co$/;
if (!urlPattern.test(SUPABASE_URL)) {
  console.error('❌ Error: URL de Supabase inválida');
  process.exit(1);
}
console.log('✅ Formato de URL válido');

// 3. Verificar formato de ANON KEY (debe ser un JWT)
const jwtPattern = /^eyJ[a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+$/;
if (!jwtPattern.test(SUPABASE_ANON_KEY)) {
  console.error('❌ Error: ANON KEY inválida (no es un JWT válido)');
  process.exit(1);
}
console.log('✅ Formato de ANON KEY válido');
console.log('');

// 4. Probar conexión a Supabase
console.log('🔌 Probando conexión con Supabase...');

const url = new URL(`${SUPABASE_URL}/rest/v1/`);

const options = {
  hostname: url.hostname,
  path: url.pathname,
  method: 'GET',
  headers: {
    'apikey': SUPABASE_ANON_KEY,
    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
  }
};

const req = https.request(options, (res) => {
  console.log(`   Status: ${res.statusCode}`);
  
  if (res.statusCode === 200) {
    console.log('✅ Conexión exitosa con Supabase!');
    console.log('');
    
    // 5. Probar consulta a la tabla servicios
    console.log('📊 Probando consulta a tabla "servicios"...');
    
    const serviciosUrl = new URL(`${SUPABASE_URL}/rest/v1/servicios?select=*&limit=5`);
    
    const serviciosOptions = {
      hostname: serviciosUrl.hostname,
      path: serviciosUrl.pathname + serviciosUrl.search,
      method: 'GET',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
      }
    };
    
    const serviciosReq = https.request(serviciosOptions, (serviciosRes) => {
      let data = '';
      
      serviciosRes.on('data', (chunk) => {
        data += chunk;
      });
      
      serviciosRes.on('end', () => {
        if (serviciosRes.statusCode === 200) {
          try {
            const servicios = JSON.parse(data);
            console.log(`✅ Tabla "servicios" encontrada`);
            console.log(`   Total de servicios: ${servicios.length}`);
            
            if (servicios.length > 0) {
              console.log('');
              console.log('📋 Servicios encontrados:');
              servicios.forEach((servicio, index) => {
                console.log(`   ${index + 1}. ${servicio.nombre} - $${servicio.precio}`);
              });
            } else {
              console.log('');
              console.log('⚠️  No hay servicios en la base de datos');
              console.log('   Puedes agregar servicios desde:');
              console.log('   https://app.supabase.com/project/whouejjrpjcvoueyajbu/editor');
            }
            
            console.log('');
            console.log('🎉 ¡Todo está configurado correctamente!');
            console.log('');
            console.log('🚀 Siguiente paso:');
            console.log('   npm run dev');
            console.log('   Luego abre: http://localhost:3000');
            
          } catch (error) {
            console.error('❌ Error al parsear respuesta:', error.message);
          }
        } else {
          console.error(`❌ Error al consultar servicios (Status: ${serviciosRes.statusCode})`);
          console.log('   Verifica que la tabla "servicios" existe en Supabase');
        }
      });
    });
    
    serviciosReq.on('error', (error) => {
      console.error('❌ Error de conexión:', error.message);
    });
    
    serviciosReq.end();
    
  } else if (res.statusCode === 401) {
    console.error('❌ Error de autenticación (401)');
    console.log('   La ANON KEY es inválida o ha expirado');
    console.log('   Obtén una nueva desde:');
    console.log('   https://app.supabase.com/project/whouejjrpjcvoueyajbu/settings/api');
  } else {
    console.error(`❌ Error de conexión (Status: ${res.statusCode})`);
  }
});

req.on('error', (error) => {
  console.error('❌ Error de conexión:', error.message);
  console.log('   Verifica tu conexión a internet');
});

req.end();
