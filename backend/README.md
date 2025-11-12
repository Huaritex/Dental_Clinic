# Backend - Django API

## Configuración Rápida

### 1. Instalar Dependencias
```bash
pip install -r requirements.txt
```

### 2. Configurar Base de Datos

Crear archivo `.env` en la raíz del backend:
```
SECRET_KEY=tu-clave-secreta-django
DB_NAME=dental_clinic
DB_USER=sa
DB_PASSWORD=TuPassword123
DB_HOST=localhost
DB_PORT=1433
```

### 3. Crear Base de Datos en SQL Server

Conectarse a SQL Server y ejecutar:
```sql
CREATE DATABASE dental_clinic;
GO
```

### 4. Ejecutar Migraciones

```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Crear Superusuario

```bash
python manage.py createsuperuser
```

### 6. Iniciar Servidor

```bash
python manage.py runserver
```

API disponible en: http://localhost:8000/api/

Panel admin: http://localhost:8000/admin/

## Endpoints Principales

- `/api/pacientes/` - CRUD de pacientes
- `/api/tratamientos/` - CRUD de tratamientos
- `/api/consultorios/` - CRUD de consultorios
- `/api/citas/` - CRUD de citas
- `/api/pagos/` - CRUD de pagos

## Datos de Prueba (Opcional)

Puedes crear datos de prueba desde el admin de Django o usando el shell:

```bash
python manage.py shell
```

```python
from clinic.models import Tratamiento, Consultorio

# Crear tratamientos
Tratamiento.objects.create(
    nombre="Limpieza Dental",
    descripcion="Profilaxis completa",
    duracion_estimada=60,
    precio=80.00
)

# Crear consultorios
Consultorio.objects.create(
    numero="101",
    nombre="Consultorio Principal",
    descripcion="Consultorio equipado",
    piso=1,
    disponible=True
)
```
