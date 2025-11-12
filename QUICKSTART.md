# 🚀 Guía de Inicio Rápido - Clínica Dental Premium

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- ✅ Python 3.8 o superior
- ✅ Node.js 16 o superior
- ✅ SQL Server 2019+ (o SQL Server Express)
- ✅ ODBC Driver 17 for SQL Server

## 📋 Pasos de Instalación

### 1️⃣ Configurar SQL Server

Abre SQL Server Management Studio (SSMS) y ejecuta:

```sql
CREATE DATABASE dental_clinic;
GO
```

### 2️⃣ Configurar Backend (Django)

```bash
# Navegar al directorio backend
cd backend

# Crear entorno virtual
python -m venv venv

# Activar entorno virtual
# En Linux/Mac:
source venv/bin/activate
# En Windows:
venv\Scripts\activate

# Instalar dependencias
pip install -r requirements.txt

# Copiar archivo de configuración
cp .env.example .env

# Editar .env con tus credenciales de SQL Server
# DB_PASSWORD=TuPasswordDeSQLServer

# Ejecutar migraciones
python manage.py makemigrations
python manage.py migrate

# Crear superusuario (opcional pero recomendado)
python manage.py createsuperuser

# Iniciar servidor
python manage.py runserver
```

✅ Backend corriendo en: http://localhost:8000

### 3️⃣ Configurar Frontend (React)

Abre una NUEVA terminal:

```bash
# Navegar al directorio frontend
cd frontend

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

✅ Frontend corriendo en: http://localhost:3000

## 🎉 ¡Listo!

Ahora puedes acceder a:

- **Aplicación Web**: http://localhost:3000
- **API Backend**: http://localhost:8000/api/
- **Panel Admin**: http://localhost:8000/admin/

## 🧪 Probar la Aplicación

1. **Ver Servicios**: Navega a la sección "Servicios"
2. **Agendar Cita**: Haz clic en "Agendar Cita" y completa el formulario
3. **Ver Pacientes**: Accede a la sección "Pacientes"
4. **Panel Admin**: Visita /admin para gestionar todos los datos

## ❓ Problemas Comunes

### Error de conexión a SQL Server

Si recibes un error de conexión:

1. Verifica que SQL Server esté corriendo
2. Confirma las credenciales en el archivo `.env`
3. Asegúrate de que el puerto 1433 esté abierto
4. Verifica que ODBC Driver 17 esté instalado

### Error "Module not found"

```bash
# Backend
cd backend
pip install -r requirements.txt

# Frontend
cd frontend
npm install
```

### Puerto en uso

Si el puerto está ocupado, puedes cambiar el puerto:

```bash
# Backend - usar puerto diferente
python manage.py runserver 8001

# Frontend - editar vite.config.js
server: {
  port: 3001
}
```

## 📚 Siguiente Paso

Lee el README.md principal para más información sobre la arquitectura, API endpoints y personalización.

---

💡 **Tip**: Mantén ambas terminales abiertas mientras desarrollas para ver los cambios en tiempo real.
