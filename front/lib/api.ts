import { ofetch } from "ofetch";

// Empty base URL: requests stay on the Next origin and are forwarded to
// Django by the /api rewrite in next.config.ts.
const BASE_URL = "";
const UNSAFE_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${encodeURIComponent(name)}=`));
  return match ? decodeURIComponent(match.split("=").slice(1).join("=")) : null;
}

export const api = ofetch.create({
  baseURL: BASE_URL,
  credentials: "include",

  onRequest({ options }) {
    const method = (options.method ?? "GET").toUpperCase();
    if (!UNSAFE_METHODS.has(method)) return;

    const csrfToken = getCookie("csrftoken");
    if (!csrfToken) return;

    const headers = new Headers(options.headers);
    if (!headers.has("X-CSRFToken")) {
      headers.set("X-CSRFToken", csrfToken);
    }
    options.headers = headers;
  },
});
