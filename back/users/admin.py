from django.contrib import admin

from .models import User


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = (
        "username",
        "email",
        "xp",
        "level",
        "is_staff",
        "is_active",
        "is_online",
    )
    list_filter = ("is_staff", "is_superuser", "is_active", "is_online", "level")
    search_fields = ("username", "email", "first_name", "last_name")
    ordering = ("-date_joined",)
    readonly_fields = ("last_login", "date_joined", "updated_at")
    filter_horizontal = ("groups", "user_permissions")

    fieldsets = (
        (
            "Compte",
            {
                "fields": (
                    "email",
                    "username",
                    "first_name",
                    "last_name",
                    "is_active",
                    "is_staff",
                    "is_superuser",
                )
            },
        ),
        ("Profil", {"fields": ("avatar", "bio")}),
        ("Gamification", {"fields": ("xp", "level")}),
        ("Présence", {"fields": ("is_online", "last_seen_at")}),
        ("Permissions", {"fields": ("groups", "user_permissions")}),
        ("Dates", {"fields": ("last_login", "date_joined", "updated_at", "deleted_at")}),
    )

    def save_model(self, request, obj, form, change):
        if not change and not obj.has_usable_password():
            obj.set_unusable_password()
        super().save_model(request, obj, form, change)
