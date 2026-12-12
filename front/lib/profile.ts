import { api } from "./api";
import type { CurrentUser, ProfileUpdate, PublicUser } from "./types";

export async function updateProfile(
  data: ProfileUpdate,
): Promise<ProfileUpdate> {
  return api<ProfileUpdate>("/api/users/me/", {
    method: "PATCH",
    body: data,
  });
}

export async function getPublicProfile(
  username: string,
): Promise<PublicUser> {
  return api<PublicUser>(`/api/users/${encodeURIComponent(username)}/`);
}

// Le nom du champ ("avatar") est celui attendu par AvatarSerializer.
// Avec un FormData, ofetch laisse le navigateur fabriquer le Content-Type
// (multipart + boundary) : ne pas l'écrire à la main.
export async function uploadAvatar(file: File): Promise<CurrentUser> {
  const body = new FormData();
  body.append("avatar", file);
  return api<CurrentUser>("/api/users/me/avatar/", {
    method: "POST",
    body,
  });
}

export async function deleteAvatar(): Promise<CurrentUser> {
  return api<CurrentUser>("/api/users/me/avatar/", {
    method: "DELETE",
  });
}
