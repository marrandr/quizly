import re

from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.core.validators import (
    EmailValidator,
    MaxLengthValidator,
    MinLengthValidator,
    RegexValidator,
)
from rest_framework import serializers


def validate_password(value):
    if re.search(r"\s", value):
        raise ValidationError(
            "Password cannot contain spaces.", code="password_no_spaces"
        )
    if not re.search(r"[a-z]", value):
        raise ValidationError(
            "Password must include a lowercase letter.", code="password_no_lower"
        )
    if not re.search(r"[A-Z]", value):
        raise ValidationError(
            "Password must include an uppercase letter.", code="password_no_upper"
        )
    if not re.search(r"\d", value):
        raise ValidationError(
            "Password must include a digit.", code="password_no_digit"
        )
    if not re.search(r"[^A-Za-z0-9\s]", value):
        raise ValidationError(
            "Password must include a special character.", code="password_no_special"
        )


email_validator = EmailValidator(
    message="Enter a valid email address.", code="invalid_email"
)

username_validator = RegexValidator(
    regex=r"^[a-zA-Z0-9]+$",
    message="Only letters and numbers are allowed.",
    code="invalid_username",
)


class RegistrationSerializer(serializers.Serializer):
    username = serializers.CharField(
        max_length=20,
        validators=[
            username_validator,
            MinLengthValidator(5),
            MaxLengthValidator(20),
        ],
    )
    email = serializers.EmailField(
        max_length=50,
        validators=[
            email_validator,
            MinLengthValidator(3),
            MaxLengthValidator(50),
        ],
    )
    password = serializers.CharField(
        max_length=20,
        write_only=True,
        validators=[validate_password, MinLengthValidator(8)],
    )

    def validate_email(self, value: str):
        User = get_user_model()
        normalized_email = value.strip().lower()
        if User.objects.filter(email__iexact=normalized_email).exists():
            raise serializers.ValidationError("This email is taken.")
        return normalized_email

    def validate_username(self, value: str):
        User = get_user_model()
        normalized_username = value.strip().lower()
        if User.objects.filter(username__iexact=normalized_username).exists():
            raise serializers.ValidationError("This username is taken")
        return normalized_username

    def create(self, validated_data):
        user = get_user_model()
        return user.objects.create_user(**validated_data)
