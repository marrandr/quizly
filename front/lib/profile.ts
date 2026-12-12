import { api } from "./api";
import type { ProfileUpdate, PublicUser } from "./types";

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
