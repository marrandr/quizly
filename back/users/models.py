from django.contrib.auth.models import AbstractUser
from django.db import models
from django.db.models import UniqueConstraint
from django.db.models.functions import Lower

DEFAULT_AVATAR_URL = "/static/img/default-avatar.png"


class User(AbstractUser):
    email = models.EmailField("adresse e-mail", unique=True)
    avatar = models.ImageField("avatar", upload_to="avatars/", blank=True)
    bio = models.TextField("biographie", blank=True, max_length=500)
    xp = models.PositiveIntegerField("XP total", default=0)
    level = models.PositiveIntegerField("niveau", default=1)
    is_online = models.BooleanField("en ligne", default=False)
    last_seen_at = models.DateTimeField("dernière activité", null=True, blank=True)
    updated_at = models.DateTimeField("mis à jour le", auto_now=True)
    deleted_at = models.DateTimeField("supprimé le", null=True, blank=True)

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["username"]

    class Meta:
        verbose_name = "utilisateur"
        verbose_name_plural = "utilisateurs"
        constraints = [
            UniqueConstraint(
                Lower("username"),
                name="unique_lower_username",
            )
        ]

    def __str__(self) -> str:
        return self.username

    @property
    def avatar_url(self) -> str:
        if self.avatar:
            return self.avatar.url
        return DEFAULT_AVATAR_URL
