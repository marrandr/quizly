from django.contrib.auth import get_user_model
from rest_framework import serializers

User = get_user_model()
ALLOWED_IMAGE_TYPES = {"image/jpeg", "image/png", "image/webp"}
MAX_AVATAR_SIZE = 2 * 1024 * 1024

class UserPublicSerializer(serializers.ModelSerializer):
    avatar_url = serializers.CharField(read_only=True)

    class Meta:
        model = User
        fields = (
            "id",
            "username",
            "avatar_url",
            "bio",
            "level",
            "xp",
            "is_online",
            "last_seen_at",
            "date_joined",
        )
        read_only_fields = fields

class UserPrivateSerializer(UserPublicSerializer):

    class Meta(UserPublicSerializer.Meta):
        fields = UserPublicSerializer.Meta.fields + (
            "email",
            "first_name",
            "last_name",
            "updated_at",
        )
        read_only_fields = fields
        
class ProfileUpdateSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = ("first_name", "last_name", "bio")

   
class AvatarSerializer(serializers.ModelSerializer):
    avatar = serializers.ImageField(required=True)

    class Meta:
        model = User
        fields = ("avatar",)

    def validate_avatar(self, value):
        if value.size > MAX_AVATAR_SIZE:
            raise serializers.ValidationError("2 Mo maximum.")
        if value.content_type not in ALLOWED_IMAGE_TYPES:
            raise serializers.ValidationError("Formats acceptés : JPEG, PNG, WebP.")
        return value