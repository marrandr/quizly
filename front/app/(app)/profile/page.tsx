"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { Pencil, Star, Zap } from "lucide-react";

import { AvatarEditor } from "@/components/profile/avatar-editor";
import { ProfileForm } from "@/components/profile/profile-form";
import { DEFAULT_AVATAR_URL } from "@/lib/avatar";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/hooks/use-current-user";

function formatMonthYear(value: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

function formatLastSeen(value: string | null) {
  if (!value) return "Jamais connecté";

  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

// Rectangle dont deux coins (haut gauche, bas droite) sont coupés en biseau.
function chamfer(size: number) {
  return `polygon(${size}px 0, 100% 0, 100% calc(100% - ${size}px), calc(100% - ${size}px) 100%, 0 100%, 0 ${size}px)`;
}

// Le cadre est fait de deux couches : un dégradé (le "trait") et, par-dessus,
// le fond de la carte, un peu plus petit. Un vrai `border` serait coupé par le
// clip-path, d'où cette astuce.
const FRAME_STYLE: CSSProperties = {
  clipPath: chamfer(24),
  background: "linear-gradient(135deg, var(--accent), var(--chart-4))",
  padding: "1.5px",
};

const PANEL_STYLE: CSSProperties = {
  clipPath: chamfer(23),
  backgroundImage:
    "linear-gradient(color-mix(in oklab, var(--accent) 7%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in oklab, var(--accent) 7%, transparent) 1px, transparent 1px)",
  backgroundSize: "32px 32px",
};

const AVATAR_RING_STYLE: CSSProperties = {
  background:
    "conic-gradient(from 200deg, var(--accent), var(--chart-4), var(--accent))",
};

const LABEL = "text-[0.65rem] font-bold uppercase tracking-[0.3em]";

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading, error, refresh } = useCurrentUser();
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  async function handleSaved() {
    await refresh();
    setEditing(false);
  }

  if (loading) {
    return <p className="text-muted-foreground">Chargement du profil...</p>;
  }

  if (!user) {
    return (
      <p className="text-muted-foreground">
        {error ?? "Redirection vers la connexion..."}
      </p>
    );
  }

  const fullName = [user.first_name, user.last_name]
    .filter(Boolean)
    .join(" ");

  // L'URL d'un avatar uploadé ne change pas quand le fichier est remplacé.
  // On ajoute `updated_at` en paramètre pour contourner le cache navigateur
  // et celui de l'optimiseur d'images de Next.
  const avatarSrc =
    user.avatar_url === DEFAULT_AVATAR_URL
      ? user.avatar_url
      : `${user.avatar_url}?v=${encodeURIComponent(user.updated_at)}`;

  return (
    <section className="relative mx-auto w-full max-w-xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at top, color-mix(in oklab, var(--accent) 14%, transparent), transparent 65%)",
        }}
      />

      <div style={FRAME_STYLE}>
        <div
          style={PANEL_STYLE}
          className="flex flex-col gap-6 bg-card/85 p-6 backdrop-blur-xl sm:p-8"
        >
          {/* En-tête : titre de section + statut */}
          <div className="flex items-center justify-between gap-3">
            <span className={`${LABEL} text-accent`}>{"// Profil joueur"}</span>
            <span
              className={`inline-flex items-center gap-2 border px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] ${
                user.is_online
                  ? "border-chart-2 text-chart-2"
                  : "border-border text-muted-foreground"
              }`}
            >
              <span
                className={`size-2 rounded-full ${
                  user.is_online ? "bg-chart-2" : "bg-muted-foreground"
                }`}
              />
              {user.is_online ? "En ligne" : "Hors ligne"}
            </span>
          </div>

          {/* Identité : avatar + niveau + pseudo */}
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
            <div className="relative shrink-0">
              <div
                className="rounded-full p-1.5 shadow-[0_0_28px_color-mix(in_oklab,var(--accent)_35%,transparent)]"
                style={AVATAR_RING_STYLE}
              >
                <Image
                  src={avatarSrc}
                  alt={`Avatar de ${user.username}`}
                  width={96}
                  height={96}
                  className="size-24 rounded-full border-4 border-card bg-card object-cover"
                />
              </div>
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-accent px-3 py-0.5 text-xs font-bold uppercase tracking-[0.14em] text-background">
                Niv {user.level}
              </span>
            </div>

            <div className="flex min-w-0 flex-col gap-1">
              <span className={`${LABEL} text-muted-foreground`}>Joueur</span>
              <h1 className="truncate text-3xl font-bold uppercase leading-tight tracking-[0.08em]">
                {user.username}
              </h1>
              {fullName ? (
                <p className="text-sm font-semibold text-muted-foreground">
                  {fullName}
                </p>
              ) : null}
              <p className="text-xs text-muted-foreground">
                Membre depuis {formatMonthYear(user.date_joined)}
              </p>
              {!user.is_online ? (
                <p className="text-xs text-muted-foreground">
                  Dernière activité : {formatLastSeen(user.last_seen_at)}
                </p>
              ) : null}
            </div>
          </div>

          {editing ? (
            <div className="flex flex-col gap-6">
              <AvatarEditor
                user={user}
                onChanged={async () => {
                  await refresh();
                }}
              />
              <div className="border border-accent/25 bg-accent/5 p-4">
                <ProfileForm
                  user={user}
                  onSaved={handleSaved}
                  onCancel={() => setEditing(false)}
                />
              </div>
            </div>
          ) : (
            <>
              {/* Stats. La barre de progression vers le niveau suivant
                  viendra avec E3 (xp_to_next_level). */}
              <dl className="grid grid-cols-2 gap-3">
                <div className="border border-accent/25 bg-accent/5 px-4 py-3">
                  <dt
                    className={`${LABEL} flex items-center gap-2 text-muted-foreground`}
                  >
                    <Star className="size-3.5 text-accent" aria-hidden="true" />
                    Niveau
                  </dt>
                  <dd className="text-2xl font-bold tabular-nums">
                    {user.level}
                  </dd>
                </div>
                <div className="border border-accent/25 bg-accent/5 px-4 py-3">
                  <dt
                    className={`${LABEL} flex items-center gap-2 text-muted-foreground`}
                  >
                    <Zap className="size-3.5 text-accent" aria-hidden="true" />
                    XP total
                  </dt>
                  <dd className="text-2xl font-bold tabular-nums">{user.xp}</dd>
                </div>
              </dl>

              <div className="flex flex-col gap-2 border border-accent/25 bg-accent/5 p-4">
                <span className={`${LABEL} text-accent`}>Bio</span>
                <p className="text-sm leading-relaxed">
                  {user.bio || "Aucune bio pour le moment."}
                </p>
              </div>

              <Button
                type="button"
                variant="outline"
                className="h-11 self-start border-accent px-5 font-bold uppercase tracking-[0.2em] text-accent hover:bg-accent/10 hover:text-accent"
                onClick={() => setEditing(true)}
              >
                <Pencil className="size-4" aria-hidden="true" />
                Modifier le profil
              </Button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}