from rest_framework import serializers
from .models import Paciente, Consultorio, Tratamiento, Cita, CitaTratamiento, Pago


class PacienteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Paciente
        fields = '__all__'


class ConsultorioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Consultorio
        fields = '__all__'


class TratamientoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tratamiento
        fields = '__all__'


class CitaTratamientoSerializer(serializers.ModelSerializer):
    tratamiento_detalle = TratamientoSerializer(source='tratamiento', read_only=True)
    
    class Meta:
        model = CitaTratamiento
        fields = ['id', 'cita', 'tratamiento', 'tratamiento_detalle', 'cantidad', 'notas']


class CitaSerializer(serializers.ModelSerializer):
    paciente_detalle = PacienteSerializer(source='paciente', read_only=True)
    consultorio_detalle = ConsultorioSerializer(source='consultorio', read_only=True)
    tratamientos = CitaTratamientoSerializer(many=True, read_only=True)
    tratamientos_ids = serializers.ListField(
        child=serializers.IntegerField(),
        write_only=True,
        required=False
    )
    
    class Meta:
        model = Cita
        fields = [
            'id', 'paciente', 'paciente_detalle', 'consultorio', 
            'consultorio_detalle', 'fecha_hora', 'estado', 'motivo',
            'observaciones', 'fecha_creacion', 'fecha_actualizacion',
            'tratamientos', 'tratamientos_ids'
        ]
    
    def create(self, validated_data):
        tratamientos_ids = validated_data.pop('tratamientos_ids', [])
        cita = Cita.objects.create(**validated_data)
        
        for tratamiento_id in tratamientos_ids:
            CitaTratamiento.objects.create(
                cita=cita,
                tratamiento_id=tratamiento_id,
                cantidad=1
            )
        
        return cita


class PagoSerializer(serializers.ModelSerializer):
    cita_detalle = CitaSerializer(source='cita', read_only=True)
    
    class Meta:
        model = Pago
        fields = [
            'id', 'cita', 'cita_detalle', 'monto', 'metodo_pago',
            'estado', 'fecha_pago', 'comprobante', 'notas'
        ]
