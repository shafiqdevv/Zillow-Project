
from rest_framework import generics
from .models import Property
from .serializers import PropertySerializer



class PropertyListCreateView(generics.ListCreateAPIView):
    serializer_class = PropertySerializer

    def get_queryset(self):
        queryset = Property.objects.all()

        # Status filter
        status = self.request.query_params.get("status")
        if status:
            queryset = queryset.filter(status=status)

        # Property type filter
        property_type = self.request.query_params.get("property_type")
        if property_type:
            queryset = queryset.filter(property_type=property_type)

        # Minimum price
        min_price = self.request.query_params.get("min_price")
        if min_price:
            queryset = queryset.filter(price__gte=min_price)

        # Maximum price
        max_price = self.request.query_params.get("max_price")
        if max_price:
            queryset = queryset.filter(price__lte=max_price)

        # Bedrooms
        bedrooms = self.request.query_params.get("bedrooms")
        if bedrooms:
            queryset = queryset.filter(bedrooms__gte=bedrooms)

        # Bathrooms
        bathrooms = self.request.query_params.get("bathrooms")
        if bathrooms:
            queryset = queryset.filter(bathrooms__gte=bathrooms)

        return queryset



class PropertyDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Property.objects.all()
    serializer_class = PropertySerializer


