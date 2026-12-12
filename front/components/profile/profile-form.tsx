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

function getErrorMessage(error: unknown): string {
  const data = (error as { data?: Record<string, unknown> })?.data;
  if (!data) return "Enregistrement impossible. Réessaie.";

  for (const value of Object.values(data)) {
    if (typeof value === "string") return value;
    if (Array.isArray(value) && typeof value[0] === "string") return value[0];
  }

  return "Enregistrement impossible. Vérifie les champs.";
}

export function ProfileForm({ user, onSaved, onCancel }: ProfileFormProps) {
  const [firstName, setFirstName] = useState(user.first_name);
  const [lastName, setLastName] = useState(user.last_name);
  const [bio, setBio] = useState(user.bio);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await updateProfile({
        first_name: firstName,
        last_name: lastName,
        bio,
      });
      await onSaved();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <FieldGroup>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field>
            <FieldLabel
              htmlFor="first_name"
              className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted-foreground"
            >
              Prénom
            </FieldLabel>
            <Input
              id="first_name"
              name="first_name"
              autoComplete="given-name"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel
              htmlFor="last_name"
              className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted-foreground"
            >
              Nom
            </FieldLabel>
            <Input
              id="last_name"
              name="last_name"
              autoComplete="family-name"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
            />
          </Field>
        </div>
        <Field>
          <FieldLabel
            htmlFor="bio"
            className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted-foreground"
          >
            Bio
          </FieldLabel>
          <Textarea
            id="bio"
            name="bio"
            value={bio}
            onChange={(event) => setBio(event.target.value)}
            placeholder="Quelques mots sur toi..."
          />
        </Field>
        {error ? <FieldError>{error}</FieldError> : null}
        <div className="flex items-center gap-2">
          <Button
            type="submit"
            className="font-bold uppercase tracking-[0.16em]"
            disabled={loading}
          >
            {loading ? "Enregistrement..." : "Enregistrer"}
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="uppercase tracking-[0.16em]"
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
