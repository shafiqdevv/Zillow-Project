
from django.contrib.auth import get_user_model

from rest_framework import generics, permissions
from rest_framework.response import Response

from .models import Customer, Address
from .serializers import (
    CustomerSerializer,
    AddressSerializer,
    RegisterSerializer,
    UserSerializer
)

User = get_user_model()


class CustomerListCreateView(generics.ListCreateAPIView):
    serializer_class = CustomerSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Customer.objects.filter(user=self.request.user)

    def create(self, request, *args, **kwargs):
        customer, created = Customer.objects.get_or_create(
            user=request.user
        )

        serializer = self.get_serializer(customer)
        return Response(serializer.data)


class CustomerDetailView(generics.RetrieveUpdateAPIView):
    serializer_class = CustomerSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Customer.objects.filter(user=self.request.user)


class AddressListCreateView(generics.ListCreateAPIView):
    serializer_class = AddressSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Address.objects.filter(
            customer__user=self.request.user
        )

    def perform_create(self, serializer):
        customer, created = Customer.objects.get_or_create(
            user=self.request.user
        )
        serializer.save(customer=customer)


class AddressDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = AddressSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Address.objects.filter(
            customer__user=self.request.user
        )


class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]


class UserListView(generics.ListAPIView):
    queryset = User.objects.all().order_by("-date_joined")
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAdminUser]


class UserDeleteView(generics.DestroyAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAdminUser]
