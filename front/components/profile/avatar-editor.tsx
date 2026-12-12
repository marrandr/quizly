"use client";

import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { ImagePlus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  AVATAR_ACCEPT,
  hasCustomAvatar,
  validateAvatarFile,
} from "@/lib/avatar";
import { deleteAvatar, uploadAvatar } from "@/lib/profile";
import type { CurrentUser } from "@/lib/types";

type AvatarEditorProps = {
  user: CurrentUser;
  onChanged: () => Promise<unknown>;
};

type Busy = "upload" | "delete" | null;
type Notice = { kind: "success" | "error"; text: string } | null;

function getErrorMessage(error: unknown): string {
  if (!error || typeof error !== "object") {
    return "Opération impossible. Réessaie.";
  }

  const { status, data } = error as { status?: number; data?: unknown };

  if (status === 403) {
    return "Session expirée ou invalide. Reconnecte-toi puis réessaie.";
  }

  // Erreur Django REST : { "avatar": ["Message."] } ou { "detail": "Message." }
  if (data && typeof data === "object") {
    for (const value of Object.values(data as Record<string, unknown>)) {
      if (typeof value === "string") return value;
      if (Array.isArray(value) && typeof value[0] === "string") return value[0];
    }
  }
  return "Opération impossible. Réessaie.";
}

export function AvatarEditor({ user, onChanged }: AvatarEditorProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState<Busy>(null);
  const [notice, setNotice] = useState<Notice>(null);

  async function run(kind: Exclude<Busy, null>, action: () => Promise<unknown>) {
    setNotice(null);
    setBusy(kind);
    try {
      await action();
      await onChanged();
      setNotice({
        kind: "success",
        text: kind === "upload" ? "Avatar mis à jour." : "Avatar supprimé.",
      });
    } catch (error) {
      setNotice({ kind: "error", text: getErrorMessage(error) });
    } finally {
      setBusy(null);
    }
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    // On vide le champ pour pouvoir choisir deux fois le même fichier de suite.
    event.target.value = "";
    if (!file) return;

    const problem = validateAvatarFile(file);
    if (problem) {
      setNotice({ kind: "error", text: problem });
      return;
    }
    void run("upload", () => uploadAvatar(file));
  }

  const disabled = busy !== null;

  return (
    <div className="flex flex-col gap-3 border border-accent/25 bg-accent/5 p-4">
      <span className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-accent">
        Avatar
      </span>

      {/* Le vrai champ fichier est masqué : le bouton ci-dessous l'ouvre. */}
      <input
        ref={inputRef}
        type="file"
        accept={AVATAR_ACCEPT}
        className="sr-only"
        disabled={disabled}
        tabIndex={-1}
        aria-label="Choisir une image d'avatar"
        onChange={handleFileChange}
      />

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          className="h-11 border-accent font-bold uppercase tracking-[0.16em] text-accent hover:bg-accent/10 hover:text-accent"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
        >
          <ImagePlus className="size-4" aria-hidden="true" />
          {busy === "upload" ? "Envoi..." : "Changer l'avatar"}
        </Button>

        {hasCustomAvatar(user.avatar_url) ? (
          <Button
            type="button"
            variant="ghost"
            className="h-11 uppercase tracking-[0.16em]"
            disabled={disabled}
            onClick={() => void run("delete", deleteAvatar)}
          >
            <Trash2 className="size-4" aria-hidden="true" />
            {busy === "delete" ? "Suppression..." : "Supprimer"}
          </Button>
        ) : null}
      </div>

      <p className="text-xs text-muted-foreground">
        JPEG, PNG ou WebP, 2 Mo maximum.
      </p>

      {notice ? (
        <p
          role={notice.kind === "error" ? "alert" : "status"}
          className={
            notice.kind === "error"
              ? "text-sm text-red-300"
              : "text-sm text-chart-2"
          }
        >
          {notice.text}
        </p>
      ) : null}
    </div>
  );
}
