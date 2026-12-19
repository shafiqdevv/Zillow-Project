
from rest_framework import serializers

from .models import Property, PropertyImage
from apps.tags.models import Tag, TaggedItem


class PropertyImageSerializer(serializers.ModelSerializer):

    class Meta:
        model = PropertyImage
        fields = ["id", "image"]


class PropertyTagSerializer(serializers.ModelSerializer):

    id = serializers.IntegerField(source="tag.id")
    name = serializers.CharField(source="tag.name")

    class Meta:
        model = TaggedItem
        fields = ["id", "name"]


class PropertySerializer(serializers.ModelSerializer):

    images = PropertyImageSerializer(many=True, required=False)

    tags = serializers.PrimaryKeyRelatedField(
        many=True,
        queryset=Tag.objects.all(),
        required=False,
        write_only=True
    )

    tag_details = PropertyTagSerializer(
        source="tagged_items",
        many=True,
        read_only=True
    )

    class Meta:
        model = Property
        fields = "__all__"

    def create(self, validated_data):

        images_data = validated_data.pop("images", [])
        tags_data = validated_data.pop("tags", [])

        property = Property.objects.create(**validated_data)

        for tag in tags_data:
            TaggedItem.objects.create(property=property, tag=tag)

        for image_data in images_data:
            PropertyImage.objects.create(
                property=property,
                **image_data
            )

        return property

    def update(self, instance, validated_data):

        images_data = validated_data.pop("images", None)
        tags_data = validated_data.pop("tags", None)

        for attr, value in validated_data.items():
            setattr(instance, attr, value)

        instance.save()

        if tags_data is not None:
            instance.tagged_items.all().delete()

            for tag in tags_data:
                TaggedItem.objects.create(
                    property=instance,
                    tag=tag
                )

        if images_data is not None:
            instance.images.all().delete()

            for image_data in images_data:
                PropertyImage.objects.create(
                    property=instance,
                    **image_data
                )

        return instance
