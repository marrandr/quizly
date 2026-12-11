from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView


class PublicTokenObtainPairView(TokenObtainPairView):
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        response = super().post(request, *args, **kwargs)
        tokens = response.data
        access = tokens["access"]
        refresh = tokens["refresh"]

        try:
            res = Response({"success": True})

            res.set_cookie(key="access_token", value=access, httponly=True, secure=True)
            res.set_cookie(
                key="refresh_token", value=refresh, httponly=True, secure=True
            )
            return res
        except:
            return Response({"success": False})


class PublicTokenRefreshView(TokenRefreshView):
    permission_classes = [AllowAny]
