
from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator


class Property(models.Model):

    PROPERTY_TYPES = [
        ("house", "House"),
        ("apartment", "Apartment"),
        ("condo", "Condo"),
        ("townhouse", "Townhouse"),
        ("land", "Land"),
    ]

    STATUS_CHOICES = [
        ("for_sale", "For Sale"),
        ("for_rent", "For Rent"),
        ("sold", "Sold"),
        ("rented", "Rented"),
    ]

    price = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        validators=[MinValueValidator(0)]
    )

    discount = models.PositiveIntegerField(
        default=0,
        validators=[MinValueValidator(0)]
    )

    address = models.CharField(max_length=255)
    zip_code = models.CharField(max_length=20)

    latitude = models.DecimalField(
        max_digits=50,
        decimal_places=30,
        validators=[
            MinValueValidator(-90),
            MaxValueValidator(90)
        ],
        null=True,
        blank=True
    )

    longitude = models.DecimalField(
        max_digits=50,
        decimal_places=30,
        validators=[
            MinValueValidator(-180),
            MaxValueValidator(180)
        ],
        null=True,
        blank=True
    )

    bedrooms = models.PositiveIntegerField(default=0)

    bathrooms = models.DecimalField(
        max_digits=4,
        decimal_places=1,
        default=0
    )

    area = models.PositiveIntegerField(
        validators=[MinValueValidator(1)],
        help_text="Area in square feet (minimum 1)"
    )

    garage_spaces = models.PositiveIntegerField(default=0)
    has_swimming_pool = models.BooleanField(default=False)

    property_type = models.CharField(
        max_length=20,
        choices=PROPERTY_TYPES
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="for_sale"
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.address


class PropertyImage(models.Model):

    property = models.ForeignKey(
        Property,
        on_delete=models.CASCADE,
        related_name="images"
    )

    image = models.URLField()

    def __str__(self):
        return f"Image for {self.property.address}"
