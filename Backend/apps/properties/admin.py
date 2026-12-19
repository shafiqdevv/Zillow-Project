from django.contrib import admin
from .models import Property, PropertyImage


@admin.register(Property)
class PropertyAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "price",
        "property_type",
        "status",
        "bedrooms",
        "bathrooms",
        "address",
    )

    list_filter = (
        "property_type",
        "status",
    )

    search_fields = (
        "address",
        "zip_code",
    )


admin.site.register(PropertyImage)