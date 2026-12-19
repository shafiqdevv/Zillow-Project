from rest_framework import serializers
from .models import AgentProfile


class AgentProfileSerializer(serializers.ModelSerializer):

    username = serializers.CharField(
        source="user.username",
        read_only=True,
    )

    email = serializers.EmailField(
        source="user.email",
        read_only=True,
    )

    full_name = serializers.CharField(
        source="user.get_full_name",
        read_only=True,
    )

    class Meta:
        model = AgentProfile

        fields = [
            "id",
            "user",
            "username",
            "email",
            "full_name",
            "phone",
            "profile_image",
            "location",
            "work_type",
            "team_name",
            "years_experience",
            "bio",
            "license_number",
            "brokerage",
            "status",
            "created_at",
        ]

        read_only_fields = [
            "id",
            "user",
            "status",
            "created_at",
        ]