from django.db import models
from apps.properties.models import Property


class Tag(models.Model):
    name = models.CharField(max_length=100, unique=True)
    def __str__(self):
        return self.name


class TaggedItem(models.Model):
    tag = models.ForeignKey(Tag, on_delete=models.CASCADE, related_name="tagged_items")
    property = models.ForeignKey(Property, on_delete=models.CASCADE, related_name="tagged_items")
    class Meta:
        unique_together = ("tag", "property")
    def __str__(self):
        return f"{self.property.address} - {self.tag.name}"