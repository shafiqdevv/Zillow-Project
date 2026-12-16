
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth.models import User

from .models import Property, PropertyImage, Customer, Address
from apps.tags.models import Tag, TaggedItem


# ==============================
# Property Image Serializer
# ==============================

class PropertyImageSerializer(serializers.ModelSerializer):

    class Meta:
        model = PropertyImage
        fields = ["id", "image"]


# ==============================
# Property Tag Serializer
# ==============================

class PropertyTagSerializer(serializers.ModelSerializer):
    id = serializers.IntegerField(source="tag.id")
    name = serializers.CharField(source="tag.name")

    class Meta:
        model = TaggedItem
        fields = ["id", "name"]



# ==============================
# Property Serializer
# ==============================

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
            TaggedItem.objects.create(
                property=property,
                tag=tag
            )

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


# ==============================
# Admin Login Serializer
# ==============================

class AdminTokenObtainPairSerializer(TokenObtainPairSerializer):

    def validate(self, attrs):

        data = super().validate(attrs)

        if not self.user.is_staff:
            raise serializers.ValidationError(
                "You are not authorized to access the dashboard."
            )

        return data


# ==============================
# Customer Serializer
# ==============================

class CustomerSerializer(serializers.ModelSerializer):

    class Meta:
        model = Customer
        fields = "__all__"
        read_only_fields = ("user",)


# ==============================
# Address Serializer
# ==============================

class AddressSerializer(serializers.ModelSerializer):

    class Meta:
        model = Address
        fields = "__all__"
        read_only_fields = ("customer",)


# ==============================
# Register Serializer
# ==============================

class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    class Meta:
        model = User
        fields = ["id", "username", "email", "password"]

    def validate_email(self, value):

        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "An account with this email already exists."
            )

        return value

    def create(self, validated_data):

        return User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"],
        )


# ==============================
# Customer Login Serializer
# ==============================

class CustomerTokenObtainPairSerializer(TokenObtainPairSerializer):

    username = serializers.CharField(
        required=False,
        write_only=True
    )

    email = serializers.EmailField(write_only=True)

    def __init__(self, *args, **kwargs):

        super().__init__(*args, **kwargs)
        self.fields["username"].required = False

    def validate(self, attrs):

        email = attrs.get("email")
        password = attrs.get("password")

        user = User.objects.filter(
            email__iexact=email
        ).first()

        if not user or not user.check_password(password):
            raise serializers.ValidationError(
                "Email or password is incorrect."
            )

        attrs["username"] = user.username

        return super().validate(attrs)


# ==============================
# User Serializer
# ==============================

class UserSerializer(serializers.ModelSerializer):

    role = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "is_staff",
            "date_joined",
            "role",
        ]

    def get_role(self, obj):

        return "Admin" if obj.is_staff else "User"
