
from rest_framework_simplejwt.views import TokenObtainPairView

from .serializers import (
    AdminTokenObtainPairSerializer,
    CustomerTokenObtainPairSerializer,
)


class AdminTokenObtainPairView(TokenObtainPairView):
    serializer_class = AdminTokenObtainPairSerializer


class CustomerTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomerTokenObtainPairSerializer
