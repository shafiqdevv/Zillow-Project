from django.conf import settings
from django.db import models


class AgentProfile(models.Model):

    STATUS_CHOICES = [
        ("pending", "Pending"),
        ("approved", "Approved"),
        ("rejected", "Rejected"),
    ]

    WORK_TYPE_CHOICES = [
        ("individual", "Individual"),
        ("team", "Team"),
    ]

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="agent_profile",
    )

    # Personal information
    phone = models.CharField(max_length=20, blank=True)
    profile_image = models.ImageField(
        upload_to="agents/",
        blank=True,
        null=True,
    )

    # Professional information
    location = models.CharField(max_length=255, blank=True, default="")
    work_type = models.CharField(
        max_length=20,
        choices=WORK_TYPE_CHOICES,
        default="individual",
    )
    team_name = models.CharField(max_length=255, blank=True)
    years_experience = models.PositiveIntegerField(default=0)
    bio = models.TextField(blank=True)
    license_number = models.CharField(max_length=100, blank=True)
    brokerage = models.CharField(max_length=255, blank=True)

    # Admin approval
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="pending",
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.user.get_full_name() or self.user.username