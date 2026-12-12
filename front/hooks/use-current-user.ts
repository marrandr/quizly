"use client";

import { useCallback, useEffect, useState } from "react";

import { getSession } from "@/lib/auth";
import type { CurrentUser } from "@/lib/types";

export function useCurrentUser() {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const data = await getSession();
      setUser(data);
      setError(null);
      return data;
    } catch {
      setUser(null);
      setError("Session expirée ou introuvable.");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    getSession()
      .then((data) => {
        if (!active) return;
        setUser(data);
        setError(null);
      })
      .catch(() => {
        if (!active) return;
        setUser(null);
        setError("Session expirée ou introuvable.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { user, loading, error, refresh };
}
