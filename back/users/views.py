from django.shortcuts import render
from django.contrib.auth import get_user_model
from rest_framework import generics, permissions, status
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.response import Response
from rest_framework.views import APIView

from .serializers import (
    AvatarSerializer,
    ProfileUpdateSerializer,
    UserPrivateSerializer,
    UserPublicSerializer,
)

User = get_user_model()

class MeView(generics.RetrieveUpdateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    http_method_names = ("get", "patch", "head", "options")

    def get_object(self):
        return self.request.user

    def get_serializer_class(self):
        if self.request.method == "PATCH":
            return ProfileUpdateSerializer
        return UserPrivateSerializer


class AvatarView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = (MultiPartParser, FormParser)

    def post(self, request):
        serializer = AvatarSerializer(request.user, data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            UserPrivateSerializer(request.user).data,
            status=status.HTTP_200_OK,
        )

    def delete(self, request):
        request.user.avatar.delete(save=False)
        request.user.avatar = ""
        request.user.save(update_fields=("avatar", "updated_at"))
        return Response(
            UserPrivateSerializer(request.user).data,
            status=status.HTTP_200_OK,
        )

class PublicProfileView(generics.RetrieveAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = UserPublicSerializer
    lookup_field = "username"
    queryset = User.objects.filter(is_active=True, deleted_at__isnull=True)
