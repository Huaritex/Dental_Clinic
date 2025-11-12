# 🦷 Clínica Dental Premium - Sistema de Reservas

Sistema completo de gestión de clínica dental con reservas de citas, gestión de pacientes, tratamientos y pagos. Desarrollado con tecnologías modernas y una interfaz UI/UX excepcional.

## ✨ Características

- 🎨 **Interfaz Moderna y Animada**: Diseño UI/UX profesional con animaciones fluidas
- 📅 **Sistema de Reservas**: Agenda citas de forma intuitiva con selección de tratamientos
- 👥 **Gestión de Pacientes**: Registro completo y seguimiento de pacientes
- 💉 **Catálogo de Servicios**: Amplia gama de tratamientos dentales
- 🏥 **Consultorios**: Gestión de espacios y disponibilidad
- 💳 **Sistema de Pagos**: Registro de pagos con múltiples métodos
- 📊 **Dashboard Interactivo**: Visualización de estadísticas y métricas
- 📱 **Responsive Design**: Totalmente adaptable a dispositivos móviles

## 🚀 Tecnologías Utilizadas

### Backend
- **Django 4.2.7**: Framework web de Python
- **Django REST Framework**: API REST robusta
- **SQL Server**: Base de datos empresarial
- **mssql-django**: Conector para SQL Server
- **CORS Headers**: Manejo de peticiones entre dominios

### Frontend
- **React 18**: Biblioteca de UI moderna
- **Vite**: Build tool ultrarrápido
- **React Router DOM**: Navegación SPA
- **Framer Motion**: Animaciones fluidas
- **Axios**: Cliente HTTP
- **Lucide React**: Iconos modernos
- **React Toastify**: Notificaciones elegantes
- **Date-fns**: Manejo de fechas

## 📁 Estructura del Proyecto

```
dental/
├── backend/                    # Django Backend
│   ├── dental_clinic/         # Configuración del proyecto
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── clinic/                # App principal
│   │   ├── models.py          # Modelos de BD
│   │   ├── serializers.py     # Serializers DRF
│   │   ├── views.py           # ViewSets de API
│   │   ├── urls.py            # Rutas de API
│   │   └── admin.py           # Panel de administración
│   ├── manage.py
│   └── requirements.txt
│
└── frontend/                   # React Frontend
    ├── src/
    │   ├── components/        # Componentes reutilizables
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   └── ShinyText.jsx
    │   ├── pages/             # Páginas principales
    │   │   ├── Home.jsx
    │   │   ├── Services.jsx
    │   │   ├── Appointments.jsx
    │   │   └── Patients.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   ├── index.css
    │   └── App.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## 🗄️ Modelo de Base de Datos

### Tablas Principales

1. **Pacientes**
   - Datos personales (nombre, apellido, DNI)
   - Información de contacto (email, teléfono)
   - Dirección y fecha de nacimiento
   - Fecha de registro

2. **Consultorios**
   - Número y nombre del consultorio
   - Piso y descripción
   - Estado de disponibilidad

3. **Tratamientos**
   - Nombre y descripción del servicio
   - Duración estimada
   - Precio
   - Ícono representativo

4. **Citas**
   - Relación con paciente y consultorio
   - Fecha y hora
   - Estado (pendiente, confirmada, completada, cancelada)
   - Motivo y observaciones

5. **CitasTratamiento**
   - Relación muchos a muchos entre Citas y Tratamientos
   - Cantidad y notas adicionales

6. **Pagos**
   - Relación con cita
   - Monto y método de pago
   - Estado del pago
   - Comprobante

## 🛠️ Instalación y Configuración

### Requisitos Previos

- Python 3.8+
- Node.js 16+
- SQL Server 2019+ (o SQL Server Express)
- ODBC Driver 17 para SQL Server

### Backend Setup

1. **Navegar al directorio backend**
```bash
cd backend
```

2. **Crear entorno virtual**
```bash
python -m venv venv
source venv/bin/activate  # En Linux/Mac
# o
venv\Scripts\activate  # En Windows
```

3. **Instalar dependencias**
```bash
pip install -r requirements.txt
```

4. **Configurar variables de entorno**
```bash
cp .env.example .env
```

Editar `.env` con tus credenciales de SQL Server:
```
DB_NAME=dental_clinic
DB_USER=sa
DB_PASSWORD=TuPassword123
DB_HOST=localhost
DB_PORT=1433
SECRET_KEY=tu-clave-secreta-aqui
```

5. **Configurar SQL Server**

Crear la base de datos:
```sql
CREATE DATABASE dental_clinic;
```

6. **Ejecutar migraciones**
```bash
python manage.py makemigrations
python manage.py migrate
```

7. **Crear superusuario (opcional)**
```bash
python manage.py createsuperuser
```

8. **Cargar datos iniciales (opcional)**
```bash
python manage.py loaddata initial_data.json
```

9. **Iniciar servidor de desarrollo**
```bash
python manage.py runserver
```

El backend estará disponible en `http://localhost:8000`

### Frontend Setup

1. **Navegar al directorio frontend**
```bash
cd frontend
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

El frontend estará disponible en `http://localhost:3000`

## 🎯 Uso de la Aplicación

### Para Pacientes

1. **Ver Servicios**: Navega a la sección de servicios para conocer todos los tratamientos disponibles
2. **Agendar Cita**: 
   - Completa tus datos personales
   - Selecciona los tratamientos deseados
   - Elige fecha, hora y consultorio
   - Confirma tu cita
3. **Consultar Estado**: Revisa el estado de tus citas agendadas

### Panel de Administración

Accede a `http://localhost:8000/admin` con tu cuenta de superusuario para:

- Gestionar pacientes
- Administrar citas y su estado
- Configurar consultorios
- Añadir/editar tratamientos
- Registrar pagos
- Ver estadísticas

## 🎨 Características de UI/UX

### Animaciones
- **Framer Motion**: Transiciones suaves y animaciones de entrada
- **ShinyText**: Efecto de brillo en títulos principales
- **Hover Effects**: Efectos de elevación y escala en tarjetas
- **Loading States**: Spinners y estados de carga elegantes

### Diseño
- **Glassmorphism**: Efectos de vidrio esmerilado
- **Gradientes**: Colores vibrantes y modernos
- **Sombras Dinámicas**: Profundidad y jerarquía visual
- **Typography**: Fuentes Inter y Playfair Display
- **Icons**: Lucide React para iconografía consistente

### Responsive
- Mobile-first approach
- Breakpoints optimizados
- Menú hamburguesa en móviles
- Grids adaptables

## 🔌 Endpoints de API

### Pacientes
- `GET /api/pacientes/` - Listar todos los pacientes
- `POST /api/pacientes/` - Crear nuevo paciente
- `GET /api/pacientes/{id}/` - Obtener paciente específico
- `PUT /api/pacientes/{id}/` - Actualizar paciente
- `DELETE /api/pacientes/{id}/` - Eliminar paciente

### Tratamientos
- `GET /api/tratamientos/` - Listar tratamientos
- `POST /api/tratamientos/` - Crear tratamiento
- `GET /api/tratamientos/{id}/` - Obtener tratamiento

### Consultorios
- `GET /api/consultorios/` - Listar consultorios
- `GET /api/consultorios/?disponible=true` - Consultorios disponibles

### Citas
- `GET /api/citas/` - Listar citas
- `POST /api/citas/` - Crear cita
- `GET /api/citas/{id}/` - Obtener cita
- `PUT /api/citas/{id}/` - Actualizar cita
- `GET /api/citas/disponibles/?fecha=YYYY-MM-DD&consultorio=ID` - Horarios disponibles

### Pagos
- `GET /api/pagos/` - Listar pagos
- `POST /api/pagos/` - Registrar pago
- `GET /api/pagos/?estado=completado` - Filtrar por estado

## 🧪 Testing

### Backend
```bash
cd backend
python manage.py test
```

### Frontend
```bash
cd frontend
npm run test
```

## 📦 Build para Producción

### Frontend
```bash
cd frontend
npm run build
```

Los archivos optimizados se generarán en `frontend/dist/`

### Backend
Configurar para producción:
1. Cambiar `DEBUG = False` en `settings.py`
2. Configurar `ALLOWED_HOSTS`
3. Configurar servidor WSGI (Gunicorn, uWSGI)
4. Configurar servidor web (Nginx, Apache)

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.

## 👨‍💻 Autor

Desarrollado por Huaritex con ❤️ para brindar la mejor experiencia en gestión de clínicas dentales.

## 🆘 Soporte

Si encuentras algún problema o tienes preguntas:

1. Revisa la documentación
2. Busca en issues existentes
3. Crea un nuevo issue con detalles del problema

## 🎓 Recursos Adicionales

- [Documentación de Django](https://docs.djangoproject.com/)
- [Documentación de React](https://react.dev/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [Framer Motion](https://www.framer.com/motion/)
- [Vite](https://vitejs.dev/)

---

⭐ Si te gusta este proyecto, dale una estrella en GitHub!
