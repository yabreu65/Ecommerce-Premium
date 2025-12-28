# ABREU - E-commerce Premium

Tienda de productos tecnológicos de lujo con carrito de compras completo.

## Características

### Layout y Diseño
- Diseño premium con tipografías elegantes (Playfair Display + DM Sans)
- Gradientes suaves y paleta de colores sofisticada (stone/amber)
- Animaciones fluidas y transiciones suaves
- Responsive design (mobile-first)
- Header sticky con backdrop blur
- Cards de productos con hover effects elegantes
- **Navegación multi-página con React Router**

### Funcionalidades

1. **Navegación y Búsqueda**
   - Header sticky con navegación principal
   - **5 páginas completas**: Home, Novedades, Categorías, Ofertas, Marcas
   - Barra de búsqueda en tiempo real
   - Menú móvil responsive con enlaces a todas las páginas
   - Transiciones suaves entre páginas

2. **Catálogo de Productos**
   - 6 productos tecnológicos premium
   - Filtrado por categorías (Audio, Wearables, Laptops, Cámaras, Tablets, Drones)
   - Búsqueda en tiempo real
   - Badges dinámicos (Bestseller, Nuevo, Popular, descuentos)
   - Sistema de ratings con reseñas
   - Variantes de color por producto
   - Precios con descuentos tachados

3. **Lista de Deseos (Wishlist)**
   - Agregar/remover favoritos
   - Contador en el header
   - Animaciones al agregar

4. **Carrito de Compras**
   - Panel lateral deslizable
   - Agregar productos con animación
   - Control de cantidad (+/-)
   - Eliminar productos
   - Cálculo automático de subtotal y total
   - Envío gratis mostrado
   - Estado vacío con CTA

5. **Hero Section**
   - Banner principal con imagen destacada
   - Título grande con gradiente de texto
   - CTAs principales
   - Badge de colección
   - Card flotante con precio destacado

6. **Sección de Features**
   - Envío gratis en pedidos +$500
   - Garantía de 2 años
   - Devoluciones gratis por 30 días
   - Productos originales

## Páginas Disponibles

### 🏠 **Home** (`/`)
Página principal con:
- Hero section con banner destacado
- 6 productos premium con filtrado por categorías
- Sección de features/beneficios
- Búsqueda en tiempo real
- Sistema completo de wishlist y carrito

### ✨ **Novedades** (`/novedades`)
Últimos lanzamientos:
- 6 productos nuevos con fechas de lanzamiento
- Badges especiales "Nuevo" con animación
- Estadísticas de productos recientes
- Selector de ordenamiento (más recientes, precio, popularidad)
- Diseño con gradientes emerald/blue

### 📂 **Categorías** (`/categorias`)
Exploración por categorías:
- 8 categorías con iconos y gradientes únicos
- Audio, Wearables, Laptops, Cámaras, Tablets, Drones, Smartphones, Gaming
- Contador de productos por categoría
- Cards interactivas con hover effects
- Sección CTA de contacto

### 🏷️ **Ofertas** (`/ofertas`)
Descuentos y promociones:
- 6 productos en oferta con descuentos hasta 31%
- Countdown timer en tiempo real
- Badges de descuento y tiempo restante
- Filtros por nivel de descuento (50%, 30%, 20% OFF)
- Newsletter subscription
- Diseño con gradientes red/orange/amber

### 🌟 **Marcas** (`/marcas`)
Marcas oficiales:
- 8 marcas premium con verificación oficial
- Apple, Sony, Samsung, Canon, Dell, DJI, Bose, Logitech
- Cards con logos, ratings y número de productos
- Sección de beneficios de comprar marcas oficiales en ABREU
- Diseño con gradientes violet/purple/fuchsia

## Tecnologías Utilizadas

- **React 18** - Framework principal
- **React Router DOM 7** - Navegación entre páginas
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Estilos y diseño
- **Lucide React** - Iconos
- **Google Fonts** - Tipografías (Playfair Display, DM Sans)

## Instalación y Uso

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## Estructura del Proyecto

```
ecommerce-premium/
├── src/
│   ├── components/
│   │   ├── Header.jsx        # Header compartido con navegación
│   │   ├── CartDrawer.jsx    # Panel lateral del carrito
│   │   └── MobileMenu.jsx    # Menú móvil
│   ├── pages/
│   │   ├── Home.jsx          # Página principal
│   │   ├── Novedades.jsx     # Página de novedades
│   │   ├── Categorias.jsx    # Página de categorías
│   │   ├── Ofertas.jsx       # Página de ofertas
│   │   └── Marcas.jsx        # Página de marcas
│   ├── App.jsx               # Componente principal con Router
│   ├── main.jsx              # Punto de entrada
│   └── index.css             # Estilos globales
├── index.html                # HTML principal
├── tailwind.config.js        # Configuración Tailwind
├── postcss.config.js         # Configuración PostCSS
├── vite.config.js            # Configuración Vite
└── package.json              # Dependencias
```

## Paleta de Colores

- **Principal**: Stone (grises cálidos)
- **Acento**: Amber (dorados sutiles)
- **Texto**: Stone 900 (casi negro)
- **Backgrounds**: Stone 50/100 (blancos cálidos)

## Mejoras Implementadas

1. **Animaciones Premium**
   - Hover effects en cards con scale y shadow
   - Transiciones suaves en todos los elementos interactivos
   - Animación de entrada para items del carrito
   - Quick actions con opacity/transform en hover

2. **UX Optimizada**
   - Feedback visual en todas las interacciones
   - Estados de hover claramente definidos
   - Badges con animación pulse
   - Iconos de wishlist con fill animado

3. **Responsive Design**
   - Grid adaptable (1 col mobile, 2 tablet, 3 desktop)
   - Navegación mobile con drawer
   - Search bar oculta en mobile
   - Tipografía responsive (text-5xl → text-7xl)

## Próximas Mejoras Sugeridas

- Integración con API/backend
- Sistema de autenticación
- Checkout completo con pasarela de pago
- Página de detalle de producto
- Sistema de reviews
- Filtros avanzados (precio, rating, etc.)
- Modo oscuro

---

Desarrollado como proyecto de demostración de e-commerce premium con React y Tailwind CSS.
