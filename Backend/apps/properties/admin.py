from django.contrib import admin
from .models import Property


@admin.register(Property)
class PropertyAdmin(admin.ModelAdmin):
    list_display = ("title", "price", "city", "property_type", "status")
    list_filter = ("property_type", "status", "city")
    search_fields = ("title", "city", "address")