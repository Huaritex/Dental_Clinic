"""
Script para crear datos de ejemplo en la base de datos.
Ejecutar con: python manage.py shell < create_sample_data.py
"""

from clinic.models import Paciente, Consultorio, Tratamiento, Cita, CitaTratamiento, Pago
from datetime import datetime, timedelta
from decimal import Decimal

print("Creando datos de ejemplo...")

# Limpiar datos existentes (opcional)
# Paciente.objects.all().delete()
# Consultorio.objects.all().delete()
# Tratamiento.objects.all().delete()

# Crear Consultorios
consultorios_data = [
    {
        'numero': '101',
        'nombre': 'Consultorio Principal',
        'descripcion': 'Consultorio equipado con tecnología de punta',
        'piso': 1,
        'disponible': True
    },
    {
        'numero': '102',
        'nombre': 'Consultorio de Ortodoncia',
        'descripcion': 'Especializado en tratamientos de ortodoncia',
        'piso': 1,
        'disponible': True
    },
    {
        'numero': '201',
        'nombre': 'Consultorio de Cirugía',
        'descripcion': 'Equipado para procedimientos quirúrgicos',
        'piso': 2,
        'disponible': True
    },
    {
        'numero': '202',
        'nombre': 'Consultorio de Endodoncia',
        'descripcion': 'Especializado en tratamientos de conducto',
        'piso': 2,
        'disponible': True
    }
]

for data in consultorios_data:
    consultorio, created = Consultorio.objects.get_or_create(
        numero=data['numero'],
        defaults=data
    )
    if created:
        print(f"✓ Consultorio {consultorio.numero} creado")

# Crear Tratamientos
tratamientos_data = [
    {
        'nombre': 'Limpieza Dental Profunda',
        'descripcion': 'Profilaxis completa con ultrasonido y pulido dental',
        'duracion_estimada': 60,
        'precio': Decimal('80.00'),
        'icono': '🦷'
    },
    {
        'nombre': 'Ortodoncia con Brackets',
        'descripcion': 'Tratamiento completo con brackets metálicos o estéticos',
        'duracion_estimada': 90,
        'precio': Decimal('1500.00'),
        'icono': '😁'
    },
    {
        'nombre': 'Blanqueamiento Dental',
        'descripcion': 'Blanqueamiento profesional con luz LED',
        'duracion_estimada': 90,
        'precio': Decimal('400.00'),
        'icono': '✨'
    },
    {
        'nombre': 'Implantes Dentales',
        'descripcion': 'Implante de titanio de alta calidad con corona',
        'duracion_estimada': 120,
        'precio': Decimal('2500.00'),
        'icono': '🔧'
    },
    {
        'nombre': 'Endodoncia',
        'descripcion': 'Tratamiento de conductos con tecnología rotativa',
        'duracion_estimada': 90,
        'precio': Decimal('350.00'),
        'icono': '💉'
    },
    {
        'nombre': 'Periodoncia',
        'descripcion': 'Tratamiento especializado de encías y tejidos',
        'duracion_estimada': 75,
        'precio': Decimal('200.00'),
        'icono': '🌟'
    },
    {
        'nombre': 'Carillas de Porcelana',
        'descripcion': 'Carillas estéticas de porcelana para mejor apariencia',
        'duracion_estimada': 120,
        'precio': Decimal('800.00'),
        'icono': '💎'
    },
    {
        'nombre': 'Extracción de Muelas',
        'descripcion': 'Extracción simple o quirúrgica de piezas dentales',
        'duracion_estimada': 45,
        'precio': Decimal('150.00'),
        'icono': '🦴'
    },
    {
        'nombre': 'Restauración con Resina',
        'descripcion': 'Rellenos estéticos con resina del color del diente',
        'duracion_estimada': 60,
        'precio': Decimal('120.00'),
        'icono': '🎨'
    }
]

for data in tratamientos_data:
    tratamiento, created = Tratamiento.objects.get_or_create(
        nombre=data['nombre'],
        defaults=data
    )
    if created:
        print(f"✓ Tratamiento '{tratamiento.nombre}' creado")

# Crear Pacientes de ejemplo
pacientes_data = [
    {
        'nombre': 'Juan',
        'apellido': 'Pérez García',
        'email': 'juan.perez@email.com',
        'telefono': '+51 987 654 321',
        'dni': '12345678',
        'fecha_nacimiento': '1990-05-15',
        'direccion': 'Av. Principal 123, Lima'
    },
    {
        'nombre': 'María',
        'apellido': 'González López',
        'email': 'maria.gonzalez@email.com',
        'telefono': '+51 987 654 322',
        'dni': '23456789',
        'fecha_nacimiento': '1985-08-20',
        'direccion': 'Jr. Los Olivos 456, Lima'
    },
    {
        'nombre': 'Carlos',
        'apellido': 'Rodríguez Sánchez',
        'email': 'carlos.rodriguez@email.com',
        'telefono': '+51 987 654 323',
        'dni': '34567890',
        'fecha_nacimiento': '1992-03-10',
        'direccion': 'Calle Las Flores 789, Lima'
    }
]

for data in pacientes_data:
    paciente, created = Paciente.objects.get_or_create(
        email=data['email'],
        defaults=data
    )
    if created:
        print(f"✓ Paciente '{paciente.nombre} {paciente.apellido}' creado")

print("\n✅ Datos de ejemplo creados exitosamente!")
print(f"📊 Total Consultorios: {Consultorio.objects.count()}")
print(f"📊 Total Tratamientos: {Tratamiento.objects.count()}")
print(f"📊 Total Pacientes: {Paciente.objects.count()}")
