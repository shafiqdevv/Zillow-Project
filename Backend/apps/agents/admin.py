from django.contrib import admin
from .models import AgentProfile


@admin.register(AgentProfile)
class AgentProfileAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "user",
        "phone",
        "location",
        "work_type",
        "brokerage",
        "years_experience",
        "status",
        "created_at",
    )

    list_filter = (
        "status",
        "work_type",
        "brokerage",
    )

    search_fields = (
        "user__username",
        "user__email",
        "phone",
        "license_number",
        "brokerage",
        "location",
    )

    list_editable = ("status",)