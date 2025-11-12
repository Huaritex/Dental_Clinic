from django.contrib import admin
from .models import Paciente, Consultorio, Tratamiento, Cita, CitaTratamiento, Pago

@admin.register(Paciente)
class PacienteAdmin(admin.ModelAdmin):
    list_display = ['nombre', 'apellido', 'email', 'telefono', 'dni', 'fecha_registro']
    search_fields = ['nombre', 'apellido', 'email', 'dni']
    list_filter = ['fecha_registro']

@admin.register(Consultorio)
class ConsultorioAdmin(admin.ModelAdmin):
    list_display = ['numero', 'nombre', 'piso', 'disponible']
    list_filter = ['disponible', 'piso']
    search_fields = ['numero', 'nombre']

@admin.register(Tratamiento)
class TratamientoAdmin(admin.ModelAdmin):
    list_display = ['nombre', 'duracion_estimada', 'precio']
    search_fields = ['nombre']

@admin.register(Cita)
class CitaAdmin(admin.ModelAdmin):
    list_display = ['id', 'paciente', 'consultorio', 'fecha_hora', 'estado']
    list_filter = ['estado', 'fecha_hora']
    search_fields = ['paciente__nombre', 'paciente__apellido']
    date_hierarchy = 'fecha_hora'

@admin.register(CitaTratamiento)
class CitaTratamientoAdmin(admin.ModelAdmin):
    list_display = ['cita', 'tratamiento', 'cantidad']
    list_filter = ['tratamiento']

@admin.register(Pago)
class PagoAdmin(admin.ModelAdmin):
    list_display = ['id', 'cita', 'monto', 'metodo_pago', 'estado', 'fecha_pago']
    list_filter = ['estado', 'metodo_pago', 'fecha_pago']
    search_fields = ['cita__paciente__nombre', 'comprobante']
