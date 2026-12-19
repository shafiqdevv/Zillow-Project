
from rest_framework import generics

from .models import Property
from .serializers import PropertySerializer
from .permissions import IsAdminOrReadOnly


class PropertyListCreateView(generics.ListCreateAPIView):
    serializer_class = PropertySerializer
    permission_classes = [IsAdminOrReadOnly]

    def get_queryset(self):
        queryset = Property.objects.all()

        status = self.request.query_params.get("status")
        if status:
            queryset = queryset.filter(status=status)

        property_type = self.request.query_params.get("property_type")
        if property_type:
            property_types = property_type.split(",")
            queryset = queryset.filter(property_type__in=property_types)

        min_price = self.request.query_params.get("min_price")
        if min_price:
            queryset = queryset.filter(price__gte=min_price)

        max_price = self.request.query_params.get("max_price")
        if max_price:
            queryset = queryset.filter(price__lte=max_price)

        exact_match = (
            self.request.query_params.get("exact_match") == "true"
        )

        bedrooms = self.request.query_params.get("bedrooms")
        if bedrooms:
            if exact_match:
                queryset = queryset.filter(bedrooms=bedrooms)
            else:
                queryset = queryset.filter(bedrooms__gte=bedrooms)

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
