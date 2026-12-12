import { api } from "./api";
import type { CurrentUser, LoginResponse } from "./types";

export async function login(email: string, password: string) {
  return api<LoginResponse>("/api/login/", {
    method: "POST",
    body: { email, password },
  });
}

export async function logout() {
  await api("/api/logout/", {
    method: "POST",
  });
}

export async function getSession(): Promise<CurrentUser> {
  return api<CurrentUser>("/api/users/me/");
}
