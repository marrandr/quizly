from django.contrib.auth import authenticate
from rest_framework import serializers


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField(required=True)
    password = serializers.CharField(required=True, write_only=True)

    def validate(self, attrs):
        request = self.context.get("request")
        user = authenticate(
            request, username=attrs["email"], password=attrs["password"]
        )
        if not user:
            raise serializers.ValidationError(
                "Invalid credential", code="authorization"
            )
        attrs["user"] = user
        return attrs
