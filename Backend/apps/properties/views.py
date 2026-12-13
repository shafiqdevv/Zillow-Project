
from rest_framework import generics, permissions

from .models import Property, Customer, Address
from .serializers import (
    PropertySerializer,
    CustomerSerializer,
    AddressSerializer,
    RegisterSerializer,
    UserSerializer
)
from .permissions import IsAdminOrReadOnly
from rest_framework.response import Response
from django.contrib.auth.models import User


class PropertyListCreateView(generics.ListCreateAPIView):
    serializer_class = PropertySerializer
    permission_classes = [IsAdminOrReadOnly]

    def get_queryset(self):
        queryset = Property.objects.all()

        # Status filter
        status = self.request.query_params.get("status")
        if status:
            queryset = queryset.filter(status=status)

        # Property type filter
        property_type = self.request.query_params.get("property_type")
        if property_type:
            property_types = property_type.split(",")
            queryset = queryset.filter(property_type__in=property_types)

        # Minimum price
        min_price = self.request.query_params.get("min_price")
        if min_price:
            queryset = queryset.filter(price__gte=min_price)

        # Maximum price
        max_price = self.request.query_params.get("max_price")
        if max_price:
            queryset = queryset.filter(price__lte=max_price)

        # Exact match option
        exact_match = (
            self.request.query_params.get("exact_match") == "true"
        )

        # Bedrooms
        bedrooms = self.request.query_params.get("bedrooms")
        if bedrooms:
            if exact_match:
                queryset = queryset.filter(bedrooms=bedrooms)
            else:
                queryset = queryset.filter(bedrooms__gte=bedrooms)

        # Bathrooms
        bathrooms = self.request.query_params.get("bathrooms")
        if bathrooms:
            if exact_match:
                queryset = queryset.filter(bathrooms=bathrooms)
            else:
                queryset = queryset.filter(bathrooms__gte=bathrooms)

        return queryset


class PropertyDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Property.objects.all()
    serializer_class = PropertySerializer
    permission_classes = [IsAdminOrReadOnly]


# Customer Views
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


# Address Views (to be secured next)
class AddressListCreateView(generics.ListCreateAPIView):
    serializer_class = AddressSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Address.objects.filter(customer__user=self.request.user)

    def perform_create(self, serializer):
        customer, created = Customer.objects.get_or_create(
            user=self.request.user
        )
        serializer.save(customer=customer)


class AddressDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = AddressSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Address.objects.filter(customer__user=self.request.user)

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