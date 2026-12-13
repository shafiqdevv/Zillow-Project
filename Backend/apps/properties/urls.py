from django.urls import path

from .views import (
    PropertyListCreateView,
    PropertyDetailView,
    CustomerListCreateView,
    CustomerDetailView,
    AddressListCreateView,
    AddressDetailView,
    RegisterView,
)

urlpatterns = [
    # Property
    path("properties/", PropertyListCreateView.as_view(), name="property-list-create"),
    path("properties/<int:pk>/", PropertyDetailView.as_view(), name="property-detail"),

    # Customer
    path("customers/", CustomerListCreateView.as_view(), name="customer-list-create"),
    path("customers/<int:pk>/", CustomerDetailView.as_view(), name="customer-detail"),
    path("register/", RegisterView.as_view(), name="register"),

    # Address
    path("addresses/", AddressListCreateView.as_view(), name="address-list-create"),
    path("addresses/<int:pk>/", AddressDetailView.as_view(), name="address-detail"),
]