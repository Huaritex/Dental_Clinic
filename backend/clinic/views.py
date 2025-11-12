from rest_framework import viewsets, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from .models import Paciente, Consultorio, Tratamiento, Cita, CitaTratamiento, Pago
from .serializers import (
    PacienteSerializer, ConsultorioSerializer, TratamientoSerializer,
    CitaSerializer, CitaTratamientoSerializer, PagoSerializer
)


class PacienteViewSet(viewsets.ModelViewSet):
    queryset = Paciente.objects.all()
    serializer_class = PacienteSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['nombre', 'apellido', 'email', 'dni']
    ordering_fields = ['fecha_registro', 'nombre']


class ConsultorioViewSet(viewsets.ModelViewSet):
    queryset = Consultorio.objects.all()
    serializer_class = ConsultorioSerializer
    filter_backends = [filters.SearchFilter, DjangoFilterBackend]
    filterset_fields = ['disponible', 'piso']
    search_fields = ['numero', 'nombre']


class TratamientoViewSet(viewsets.ModelViewSet):
    queryset = Tratamiento.objects.all()
    serializer_class = TratamientoSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['nombre', 'descripcion']
    ordering_fields = ['precio', 'nombre']


class CitaViewSet(viewsets.ModelViewSet):
    queryset = Cita.objects.select_related('paciente', 'consultorio').prefetch_related('tratamientos')
    serializer_class = CitaSerializer
    filter_backends = [filters.SearchFilter, DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ['estado', 'paciente', 'consultorio']
    search_fields = ['paciente__nombre', 'paciente__apellido', 'motivo']
    ordering_fields = ['fecha_hora']
    
    @action(detail=False, methods=['get'])
    def disponibles(self, request):
        """Obtener horarios disponibles"""
        fecha = request.query_params.get('fecha')
        consultorio_id = request.query_params.get('consultorio')
        
        citas_ocupadas = Cita.objects.filter(
            fecha_hora__date=fecha,
            consultorio_id=consultorio_id,
            estado__in=['pendiente', 'confirmada']
        )
        
        return Response({
            'citas_ocupadas': CitaSerializer(citas_ocupadas, many=True).data
        })


class CitaTratamientoViewSet(viewsets.ModelViewSet):
    queryset = CitaTratamiento.objects.all()
    serializer_class = CitaTratamientoSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['cita', 'tratamiento']


class PagoViewSet(viewsets.ModelViewSet):
    queryset = Pago.objects.select_related('cita', 'cita__paciente')
    serializer_class = PagoSerializer
    filter_backends = [filters.SearchFilter, DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ['estado', 'metodo_pago', 'cita']
    search_fields = ['cita__paciente__nombre', 'comprobante']
    ordering_fields = ['fecha_pago', 'monto']
