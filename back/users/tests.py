import shutil
import tempfile
from io import BytesIO
from pathlib import Path
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import override_settings
from django.urls import reverse
from django.utils import timezone
from PIL import Image
from rest_framework import status
from rest_framework.test import APITestCase

User = get_user_model()

DEFAULT_AVATAR = "/static/img/default-avatar.png"


def build_image(name: str = "avatar.png", fmt: str = "PNG") -> SimpleUploadedFile:
    """Fabrique une vraie image en mémoire, validée par Pillow."""
    buffer = BytesIO()
    Image.new("RGB", (8, 8), "red").save(buffer, format=fmt)
    return SimpleUploadedFile(
        name,
        buffer.getvalue(),
        content_type=f"image/{fmt.lower()}",
    )


class ProfileApiTests(APITestCase):
    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.media_root = tempfile.mkdtemp()
        cls.media_override = override_settings(MEDIA_ROOT=cls.media_root)
        cls.media_override.enable()

    @classmethod
    def tearDownClass(cls):
        cls.media_override.disable()
        shutil.rmtree(cls.media_root, ignore_errors=True)
        super().tearDownClass()

    def setUp(self):
        self.user = User.objects.create_user(
            username="alice",
            email="alice@example.com",
            password="Passw0rd!",
            first_name="Alice",
            last_name="Martin",
            bio="bio initiale",
        )
        self.other = User.objects.create_user(
            username="bob",
            email="bob@example.com",
            password="Passw0rd!",
        )

    # --- /api/users/me/ ---------------------------------------------------

    def test_me_requires_authentication(self):
        response = self.client.get(reverse("me"))

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_me_returns_private_profile(self):
        self.client.force_authenticate(self.user)

        response = self.client.get(reverse("me"))

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        data = response.json()
        self.assertEqual(data["username"], "alice")
        self.assertEqual(data["email"], "alice@example.com")
        self.assertEqual(data["xp"], 0)
        self.assertEqual(data["level"], 1)
        self.assertNotIn("password", data)

    def test_me_patch_updates_only_profile_fields(self):
        self.client.force_authenticate(self.user)

        response = self.client.patch(
            reverse("me"),
            {"first_name": "Alicia", "last_name": "Durand", "bio": "nouvelle bio"},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.user.refresh_from_db()
        self.assertEqual(self.user.first_name, "Alicia")
        self.assertEqual(self.user.last_name, "Durand")
        self.assertEqual(self.user.bio, "nouvelle bio")

    def test_me_patch_ignores_protected_fields(self):
        self.client.force_authenticate(self.user)

        response = self.client.patch(
            reverse("me"),
            {
                "xp": 9999,
                "level": 42,
                "is_staff": True,
                "email": "pirate@example.com",
            },
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.user.refresh_from_db()
        self.assertEqual(self.user.xp, 0)
        self.assertEqual(self.user.level, 1)
        self.assertFalse(self.user.is_staff)
        self.assertEqual(self.user.email, "alice@example.com")

    # --- /api/users/me/avatar/ --------------------------------------------

    def test_avatar_upload_sets_media_url(self):
        self.client.force_authenticate(self.user)

        response = self.client.post(
            reverse("avatar"),
            {"avatar": build_image()},
            format="multipart",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.user.refresh_from_db()
        self.assertTrue(self.user.avatar)
        self.assertTrue(response.json()["avatar_url"].startswith("/media/"))

    def test_avatar_rejects_oversized_file(self):
        self.client.force_authenticate(self.user)

        with patch("users.serializers.MAX_AVATAR_SIZE", 10):
            response = self.client.post(
                reverse("avatar"),
                {"avatar": build_image()},
                format="multipart",
            )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("avatar", response.json())

    def test_avatar_rejects_fake_image(self):
        self.client.force_authenticate(self.user)
        fake = SimpleUploadedFile(
            "fake.png",
            b"this is not a png",
            content_type="image/png",
        )

        response = self.client.post(
            reverse("avatar"),
            {"avatar": fake},
            format="multipart",
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("avatar", response.json())

    def test_avatar_replacement_removes_old_file(self):
        self.client.force_authenticate(self.user)
        self.client.post(
            reverse("avatar"),
            {"avatar": build_image("first.png")},
            format="multipart",
        )
        self.user.refresh_from_db()
        first_path = Path(self.user.avatar.path)
        self.assertTrue(first_path.exists())

        response = self.client.post(
            reverse("avatar"),
            {"avatar": build_image("second.png")},
            format="multipart",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.user.refresh_from_db()
        self.assertFalse(first_path.exists())
        self.assertTrue(Path(self.user.avatar.path).exists())

    def test_avatar_delete_restores_default(self):
        self.client.force_authenticate(self.user)
        self.client.post(
            reverse("avatar"),
            {"avatar": build_image()},
            format="multipart",
        )
        self.user.refresh_from_db()
        avatar_path = Path(self.user.avatar.path)
        self.assertTrue(avatar_path.exists())

        response = self.client.delete(reverse("avatar"))

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.user.refresh_from_db()
        self.assertEqual(self.user.avatar, "")
        self.assertEqual(response.json()["avatar_url"], DEFAULT_AVATAR)
        self.assertFalse(avatar_path.exists())

    # --- /api/users/<username>/ -------------------------------------------

    def test_public_profile_hides_private_fields(self):
        response = self.client.get(
            reverse("public-profile", kwargs={"username": "alice"})
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        data = response.json()
        self.assertEqual(data["username"], "alice")
        self.assertEqual(data["avatar_url"], DEFAULT_AVATAR)
        self.assertNotIn("email", data)
        self.assertNotIn("password", data)
        self.assertNotIn("first_name", data)

    def test_public_profile_hides_inactive_and_deleted_users(self):
        url = reverse("public-profile", kwargs={"username": "alice"})

        self.user.is_active = False
        self.user.save(update_fields=["is_active"])
        self.assertEqual(
            self.client.get(url).status_code,
            status.HTTP_404_NOT_FOUND,
        )

        self.user.is_active = True
        self.user.deleted_at = timezone.now()
        self.user.save(update_fields=["is_active", "deleted_at"])
        self.assertEqual(
            self.client.get(url).status_code,
            status.HTTP_404_NOT_FOUND,
        )

