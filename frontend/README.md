# Frontend - React + Vite

## Configuración Rápida

### 1. Instalar Dependencias
```bash
npm install
```

### 2. Iniciar Servidor de Desarrollo
```bash
npm run dev
```

La aplicación estará disponible en: http://localhost:3000

### 3. Build para Producción
```bash
npm run build
```

Los archivos optimizados se generarán en `dist/`

### 4. Preview de Build
```bash
npm run preview
```

## Estructura de Componentes

```
src/
├── components/          # Componentes reutilizables
│   ├── Navbar.jsx      # Barra de navegación
│   ├── Footer.jsx      # Pie de página
│   └── ShinyText.jsx   # Texto con efecto brillante
├── pages/              # Páginas principales
│   ├── Home.jsx        # Página de inicio
│   ├── Services.jsx    # Catálogo de servicios
│   ├── Appointments.jsx # Formulario de citas
│   └── Patients.jsx    # Lista de pacientes
├── App.jsx             # Componente raíz
├── main.jsx            # Punto de entrada
└── index.css           # Estilos globales
```

## Características del Frontend

### Animaciones
- Transiciones suaves con Framer Motion
- Efectos hover en tarjetas
- Loading states
- Modal animado

### Componentes Principales

#### Home
- Hero section con animaciones
- Servicios destacados
- Estadísticas
- Call-to-action

#### Services
- Grid de tratamientos
- Búsqueda y filtros
- Ordenamiento por precio
- Cards interactivas

#### Appointments
- Formulario multi-paso
- Progress indicator
- Selección de tratamientos
- Validaciones

#### Patients
- Lista de pacientes
- Modal de detalles
- Estadísticas
- Grid responsive

### Estilos

El proyecto usa CSS custom properties para temas:

```css
:root {
  --primary: #0066FF;
  --secondary: #00D4FF;
  --accent: #FF6B9D;
  --dark: #0A1628;
  --light: #F8FAFC;
}
```

### Dependencias Principales

- **react**: Biblioteca UI
- **react-router-dom**: Routing
- **framer-motion**: Animaciones
- **axios**: HTTP client
- **lucide-react**: Icons
- **react-toastify**: Notifications
- **date-fns**: Date utilities

## Desarrollo

### Hot Module Replacement (HMR)
Vite proporciona HMR instantáneo durante el desarrollo.

### Proxy API
Las peticiones a `/api/*` se redirigen automáticamente a `http://localhost:8000`

Configurado en `vite.config.js`:
```javascript
server: {
  proxy: {
    '/api': 'http://localhost:8000'
  }
}
```

## Personalización

### Colores
Edita las variables CSS en `src/index.css`

### Fuentes
Las fuentes se cargan desde Google Fonts en `index.html`

### Componentes
Todos los componentes están en `src/components/` y son fácilmente reutilizables
