# 🎨 Guía de Personalización Visual

Esta guía te ayudará a personalizar completamente el diseño del sistema para que refleje la identidad de tu spa.

## 🌈 Cambiar Paleta de Colores

### Colores Principales

Edita `tailwind.config.ts`:

```typescript
colors: {
  gold: "#C9A961",      // Color principal (botones, acentos)
  forest: "#2C4A2E",    // Color secundario (textos, fondos)
  cream: "#FAF8F5",     // Color de fondo
}
```

### Ejemplos de Paletas Alternativas

#### Paleta Azul Spa
```typescript
colors: {
  primary: "#4A90E2",    // Azul sereno
  secondary: "#2C3E50",  // Azul oscuro
  background: "#F0F4F8", // Azul muy claro
}
```

#### Paleta Rosa Elegante
```typescript
colors: {
  primary: "#E8B4B8",    // Rosa suave
  secondary: "#5D4E60",  // Púrpura oscuro
  background: "#FFF5F7", // Rosa muy claro
}
```

#### Paleta Verde Natural
```typescript
colors: {
  primary: "#7CB342",    // Verde natural
  secondary: "#33691E",  // Verde oscuro
  background: "#F1F8E9", // Verde muy claro
}
```

## 🖼️ Cambiar Imágenes

### Imagen del Hero

Edita `components/Hero.tsx`:

```tsx
backgroundImage: 'url(https://tu-imagen.com/hero.jpg)',
```

**Recomendaciones**:
- Tamaño: Mínimo 1920x1080px
- Formato: JPG o WebP
- Peso: Máximo 500KB (optimiza con [TinyPNG](https://tinypng.com))

### Imágenes de Servicios

Tienes dos opciones:

#### Opción 1: URLs Externas (Unsplash, etc.)
```sql
UPDATE servicios 
SET imagen_url = 'https://images.unsplash.com/photo-XXXXX'
WHERE id = 'tu-servicio-id';
```

#### Opción 2: Supabase Storage (Recomendado)

1. Ve a Supabase Storage > `servicios`
2. Sube tu imagen
3. Copia la URL pública
4. Actualiza el servicio:

```sql
UPDATE servicios 
SET imagen_url = 'https://tu-proyecto.supabase.co/storage/v1/object/public/servicios/tu-imagen.jpg'
WHERE id = 'tu-servicio-id';
```

## ✏️ Cambiar Textos

### Título Principal

Edita `components/Hero.tsx`:

```tsx
<h1>
  Tu Texto Aquí
  <span className="block text-gold mt-2">Texto Destacado</span>
</h1>
```

### Subtítulo

```tsx
<p>
  Tu descripción del spa aquí...
</p>
```

### Nombre del Spa

Edita `components/Navbar.tsx`:

```tsx
<a href="#inicio">
  TU NOMBRE <span className="text-gold">SPA</span>
</a>
```

También actualiza:
- `app/layout.tsx` (metadata)
- `components/Footer.tsx`

## 🔤 Cambiar Tipografía

### Usar Google Fonts

1. Edita `app/layout.tsx`:

```tsx
import { Playfair_Display, Lato } from 'next/font/google';

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-heading',
});

const lato = Lato({ 
  weight: ['300', '400', '700'],
  subsets: ['latin'],
  variable: '--font-body',
});

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${playfair.variable} ${lato.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}
```

2. Actualiza `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    fontFamily: {
      heading: ['var(--font-heading)'],
      body: ['var(--font-body)'],
    },
  },
}
```

3. Usa en componentes:

```tsx
<h1 className="font-heading">Título</h1>
<p className="font-body">Texto</p>
```

### Tipografías Recomendadas

**Para Títulos**:
- Playfair Display (elegante)
- Cormorant Garamond (clásico)
- Cinzel (lujo)

**Para Texto**:
- Lato (moderno)
- Open Sans (limpio)
- Montserrat (versátil)

## 🎭 Personalizar Animaciones

### Velocidad de Animaciones

Edita los componentes y ajusta `duration`:

```tsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }} // Cambia este valor
>
```

- `0.3` = Rápido
- `0.6` = Normal
- `1.0` = Lento

### Desactivar Animaciones

Si prefieres un diseño más simple, puedes remover Framer Motion:

```tsx
// Antes
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
>
  Contenido
</motion.div>

// Después
<div>
  Contenido
</div>
```

## 🔘 Personalizar Botones

### Estilo de Botones

Edita `app/globals.css`:

```css
.btn-primary {
  @apply bg-gold text-white px-8 py-4 rounded-full;
  @apply hover:bg-opacity-90 transition-all;
  @apply shadow-lg hover:shadow-xl;
  @apply transform hover:-translate-y-1;
}

.btn-secondary {
  @apply bg-white text-forest px-8 py-4 rounded-full;
  @apply border-2 border-forest;
  @apply hover:bg-forest hover:text-white transition-all;
}
```

Luego usa:

```tsx
<button className="btn-primary">Reservar</button>
<button className="btn-secondary">Contactar</button>
```

### Botones Cuadrados vs Redondeados

Cambia `rounded-full` por:
- `rounded-none` = Cuadrado
- `rounded-lg` = Ligeramente redondeado
- `rounded-full` = Completamente redondeado

## 📱 Ajustar Espaciado

### Espaciado entre Secciones

Edita cada componente y ajusta `py-20`:

```tsx
<section className="py-20"> // Cambia este valor
```

- `py-10` = Menos espacio
- `py-20` = Normal
- `py-32` = Más espacio

### Espaciado del Contenedor

```tsx
<div className="container mx-auto px-4 sm:px-6 lg:px-8">
```

Ajusta `px-4`, `sm:px-6`, `lg:px-8` según necesites.

## 🌓 Agregar Modo Oscuro (Opcional)

1. Edita `tailwind.config.ts`:

```typescript
module.exports = {
  darkMode: 'class',
  // ...
}
```

2. Agrega clases dark:

```tsx
<div className="bg-white dark:bg-gray-900 text-forest dark:text-white">
```

3. Agrega toggle en Navbar:

```tsx
const [darkMode, setDarkMode] = useState(false);

useEffect(() => {
  if (darkMode) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}, [darkMode]);
```

## 🎨 Efectos Visuales

### Glassmorphism (Navbar)

Ya está implementado. Para ajustar:

```css
.glass-effect {
  background: rgba(255, 255, 255, 0.7); // Ajusta opacidad
  backdrop-filter: blur(10px); // Ajusta blur
  border: 1px solid rgba(255, 255, 255, 0.3);
}
```

### Sombras

Tailwind ofrece:
- `shadow-sm` = Sombra pequeña
- `shadow-md` = Sombra media
- `shadow-lg` = Sombra grande
- `shadow-xl` = Sombra extra grande
- `shadow-2xl` = Sombra máxima

### Gradientes

```tsx
<div className="bg-gradient-to-r from-gold to-forest">
```

Opciones:
- `bg-gradient-to-r` = Izquierda a derecha
- `bg-gradient-to-b` = Arriba a abajo
- `bg-gradient-to-br` = Diagonal

## 📐 Layout y Estructura

### Grid de Servicios

Edita `components/ServiciosGrid.tsx`:

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
```

Opciones:
- `lg:grid-cols-2` = 2 columnas en desktop
- `lg:grid-cols-3` = 3 columnas en desktop
- `lg:grid-cols-4` = 4 columnas en desktop

### Ancho Máximo del Contenido

```tsx
<div className="max-w-7xl mx-auto"> // Cambia max-w-7xl
```

Opciones:
- `max-w-4xl` = Estrecho
- `max-w-6xl` = Medio
- `max-w-7xl` = Ancho
- `max-w-full` = Sin límite

## 🎯 Checklist de Personalización

- [ ] Cambiar colores en `tailwind.config.ts`
- [ ] Actualizar logo y nombre del spa
- [ ] Cambiar imagen del hero
- [ ] Subir imágenes de servicios
- [ ] Actualizar textos principales
- [ ] Configurar información de contacto
- [ ] Agregar testimonios reales
- [ ] Personalizar footer
- [ ] Ajustar tipografía (opcional)
- [ ] Configurar redes sociales
- [ ] Optimizar imágenes
- [ ] Probar en móvil

## 🔧 Herramientas Útiles

- **Colores**: [Coolors.co](https://coolors.co)
- **Imágenes**: [Unsplash](https://unsplash.com)
- **Optimización**: [TinyPNG](https://tinypng.com)
- **Tipografías**: [Google Fonts](https://fonts.google.com)
- **Iconos**: [Lucide Icons](https://lucide.dev)

---

**¡Haz que tu spa brille con un diseño único! ✨**
