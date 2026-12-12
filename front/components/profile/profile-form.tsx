"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { updateProfile } from "@/lib/profile";
import type { CurrentUser } from "@/lib/types";

type ProfileFormProps = {
  user: CurrentUser;
  onSaved: () => Promise<unknown>;
  onCancel: () => void;
};

// Mêmes limites que le backend (AbstractUser : 150 caractères, bio : 500).
const NAME_MAX = 150;
const BIO_MAX = 500;

type FieldName = "first_name" | "last_name" | "bio";
type FieldErrors = Partial<Record<FieldName, string>>;

const FIELD_NAMES: FieldName[] = ["first_name", "last_name", "bio"];

// Django REST renvoie les erreurs de validation sous la forme
// { "bio": ["Message."] }, et les autres erreurs sous { "detail": "Message." }.
// On les range : une erreur par champ, plus un message général.
function parseErrors(error: unknown): {
  fields: FieldErrors;
  general: string | null;
} {
  const { status, data } = error as { status?: number; data?: unknown };

  // 403 : session absente ou jeton CSRF invalide.
  if (status === 403) {
    return {
      fields: {},
      general: "Session expirée ou invalide. Reconnecte-toi puis réessaie.",
    };
  }

  if (!data || typeof data !== "object") {
    return { fields: {}, general: "Enregistrement impossible. Réessaie." };
  }

  const fields: FieldErrors = {};
  let general: string | null = null;

  for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
    const message =
      typeof value === "string"
        ? value
        : Array.isArray(value) && typeof value[0] === "string"
          ? value[0]
          : null;
    if (!message) continue;

    if (FIELD_NAMES.includes(key as FieldName)) {
      fields[key as FieldName] = message;
    } else if (general === null) {
      general = message;
    }
  }

  if (Object.keys(fields).length === 0 && general === null) {
    general = "Enregistrement impossible. Vérifie les champs.";
  }
  return { fields, general };
}

const LABEL =
  "text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted-foreground";
const CONTROL =
  "rounded-none border-accent/30 bg-background/40 focus-visible:border-accent focus-visible:ring-accent/30";

export function ProfileForm({ user, onSaved, onCancel }: ProfileFormProps) {
  const [firstName, setFirstName] = useState(user.first_name);
  const [lastName, setLastName] = useState(user.last_name);
  const [bio, setBio] = useState(user.bio);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const unchanged =
    firstName === user.first_name &&
    lastName === user.last_name &&
    bio === user.bio;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setGeneralError(null);
    setLoading(true);

    try {
      await updateProfile({
        first_name: firstName,
        last_name: lastName,
        bio,
      });
      await onSaved();
    } catch (err) {
      const { fields, general } = parseErrors(err);
      setFieldErrors(fields);
      setGeneralError(general);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <FieldGroup>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field data-invalid={fieldErrors.first_name ? true : undefined}>
            <FieldLabel htmlFor="first_name" className={LABEL}>
              Prénom
            </FieldLabel>
            <Input
              id="first_name"
              name="first_name"
              autoComplete="given-name"
              maxLength={NAME_MAX}
              className={`h-11 ${CONTROL}`}
              aria-invalid={fieldErrors.first_name ? true : undefined}
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
            />
            {fieldErrors.first_name ? (
              <FieldError>{fieldErrors.first_name}</FieldError>
            ) : null}
          </Field>

          <Field data-invalid={fieldErrors.last_name ? true : undefined}>
            <FieldLabel htmlFor="last_name" className={LABEL}>
              Nom
            </FieldLabel>
            <Input
              id="last_name"
              name="last_name"
              autoComplete="family-name"
              maxLength={NAME_MAX}
              className={`h-11 ${CONTROL}`}
              aria-invalid={fieldErrors.last_name ? true : undefined}
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
            />
            {fieldErrors.last_name ? (
              <FieldError>{fieldErrors.last_name}</FieldError>
            ) : null}
          </Field>
        </div>

        <Field data-invalid={fieldErrors.bio ? true : undefined}>
          <FieldLabel htmlFor="bio" className={LABEL}>
            Bio
          </FieldLabel>
          <Textarea
            id="bio"
            name="bio"
            rows={4}
            maxLength={BIO_MAX}
            className={`min-h-24 ${CONTROL}`}
            aria-invalid={fieldErrors.bio ? true : undefined}
            value={bio}
            onChange={(event) => setBio(event.target.value)}
            placeholder="Quelques mots sur toi..."
          />
          <p className="text-right text-xs tabular-nums text-muted-foreground">
            {bio.length}/{BIO_MAX}
          </p>
          {fieldErrors.bio ? <FieldError>{fieldErrors.bio}</FieldError> : null}
        </Field>

        {generalError ? <FieldError>{generalError}</FieldError> : null}

        <div className="flex items-center gap-2">
          <Button
            type="submit"
            className="h-11 bg-accent px-5 font-bold uppercase tracking-[0.16em] text-background hover:bg-accent/90"
            disabled={loading || unchanged}
          >
            {loading ? "Enregistrement..." : "Enregistrer"}
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="h-11 uppercase tracking-[0.16em]"
            onClick={onCancel}
            disabled={loading}
          >
            Annuler
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
}