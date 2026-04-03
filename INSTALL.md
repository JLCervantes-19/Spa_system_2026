# 📦 Guía de Instalación de Dependencias

Si tienes problemas con `npm install`, sigue esta guía.

## 🔧 Solución de Problemas de Instalación

### Problema: Permisos de npm

Si ves errores como `EACCES` o `permission denied`:

#### Solución 1: Limpiar caché de npm

```bash
npm cache clean --force
```

#### Solución 2: Usar sudo (macOS/Linux)

```bash
sudo npm install
```

⚠️ No recomendado como solución permanente.

#### Solución 3: Cambiar permisos del directorio npm (Recomendado)

```bash
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) /usr/local/lib/node_modules
```

### Problema: Versión de Node.js

Este proyecto requiere Node.js 18 o superior.

#### Verificar versión:

```bash
node --version
```

Si es menor a v18, actualiza:

#### macOS (con Homebrew):
```bash
brew upgrade node
```

#### Windows:
Descarga desde [nodejs.org](https://nodejs.org)

#### Linux:
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### Problema: Dependencias no se instalan

#### Solución: Instalar manualmente

```bash
# Instalar dependencias principales
npm install next@latest react@latest react-dom@latest

# Instalar Supabase
npm install @supabase/supabase-js

# Instalar Framer Motion
npm install framer-motion

# Instalar Lucide Icons
npm install lucide-react

# Instalar date-fns
npm install date-fns

# Instalar dependencias de desarrollo
npm install -D typescript @types/node @types/react @types/react-dom

# Instalar Tailwind CSS
npm install -D tailwindcss postcss autoprefixer

# Instalar ESLint
npm install -D eslint eslint-config-next
```

## 🚀 Instalación Limpia

Si nada funciona, haz una instalación limpia:

```bash
# 1. Eliminar node_modules y package-lock.json
rm -rf node_modules package-lock.json

# 2. Limpiar caché
npm cache clean --force

# 3. Reinstalar
npm install
```

## 🔄 Alternativa: Usar Yarn

Si npm sigue dando problemas, prueba con Yarn:

```bash
# Instalar Yarn
npm install -g yarn

# Instalar dependencias
yarn install

# Ejecutar proyecto
yarn dev
```

## 🔄 Alternativa: Usar pnpm

O prueba con pnpm (más rápido):

```bash
# Instalar pnpm
npm install -g pnpm

# Instalar dependencias
pnpm install

# Ejecutar proyecto
pnpm dev
```

## ✅ Verificar Instalación

Después de instalar, verifica que todo funciona:

```bash
# Verificar que Next.js está instalado
npx next --version

# Verificar que TypeScript está instalado
npx tsc --version

# Intentar build
npm run build
```

Si el build funciona, ¡estás listo!

## 📋 Lista de Dependencias

### Producción
- `next`: ^15.1.0
- `react`: ^19.0.0
- `react-dom`: ^19.0.0
- `@supabase/supabase-js`: ^2.39.0
- `framer-motion`: ^11.0.0
- `lucide-react`: ^0.344.0
- `date-fns`: ^3.3.0

### Desarrollo
- `typescript`: ^5
- `@types/node`: ^20
- `@types/react`: ^19
- `@types/react-dom`: ^19
- `tailwindcss`: ^3.4.1
- `postcss`: ^8
- `autoprefixer`: ^10.0.1
- `eslint`: ^8
- `eslint-config-next`: ^15.1.0

## 🆘 Ayuda Adicional

Si sigues teniendo problemas:

1. Verifica que tienes espacio en disco
2. Verifica tu conexión a internet
3. Intenta desde otra red (a veces los firewalls corporativos bloquean npm)
4. Verifica que no tienes un antivirus bloqueando npm

## 📞 Recursos

- [Documentación de npm](https://docs.npmjs.com/)
- [Solución de problemas de npm](https://docs.npmjs.com/common-errors)
- [Node.js Downloads](https://nodejs.org/)

---

**¡No te rindas! La instalación es el paso más difícil, después todo es más fácil 💪**
