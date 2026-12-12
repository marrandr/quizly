// Mêmes règles que le backend (users/serializers.py : AvatarSerializer).
// Les vérifier avant l'envoi évite un aller-retour inutile ; le backend
// reste de toute façon la référence.

export const DEFAULT_AVATAR_URL = "/static/img/default-avatar.png";

export const AVATAR_MAX_BYTES = 2 * 1024 * 1024;

export const AVATAR_ACCEPT = "image/jpeg,image/png,image/webp";

const ALLOWED_TYPES = new Set(AVATAR_ACCEPT.split(","));

// Renvoie un message d'erreur, ou null si le fichier est acceptable.
export function validateAvatarFile(file: {
  type: string;
  size: number;
}): string | null {
  if (!ALLOWED_TYPES.has(file.type)) {
    return "Format non accepté. Utilise JPEG, PNG ou WebP.";
  }
  if (file.size > AVATAR_MAX_BYTES) {
    return "Image trop lourde (2 Mo maximum).";
  }
  return null;
}

export function hasCustomAvatar(avatarUrl: string): boolean {
  return avatarUrl !== DEFAULT_AVATAR_URL;
}
