from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    PacienteViewSet, ConsultorioViewSet, TratamientoViewSet,
    CitaViewSet, CitaTratamientoViewSet, PagoViewSet
)

router = DefaultRouter()
router.register(r'pacientes', PacienteViewSet)
router.register(r'consultorios', ConsultorioViewSet)
router.register(r'tratamientos', TratamientoViewSet)
router.register(r'citas', CitaViewSet)
router.register(r'citas-tratamientos', CitaTratamientoViewSet)
router.register(r'pagos', PagoViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
