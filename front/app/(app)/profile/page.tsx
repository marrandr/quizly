"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarDays, Pencil, Zap } from "lucide-react";

import { ProfileForm } from "@/components/profile/profile-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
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

      <Card className="relative gap-0 overflow-hidden border border-white/10 bg-card/50 pt-0 backdrop-blur-xl">
        {/* Bannière HUD */}
        <div
          className="flex h-28 items-start justify-between border-b border-white/10 p-4"
          style={{
            background:
              "linear-gradient(120deg, color-mix(in oklab, var(--primary) 55%, transparent), color-mix(in oklab, var(--accent) 35%, transparent))",
          }}
        >
          <div>
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.3em] text-white/70">
              Niveau
            </p>
            <p className="text-4xl font-bold leading-none tabular-nums">
              {user.level}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-background/25 px-2 py-1 text-[0.6rem] font-bold uppercase tracking-[0.18em]">
              <span
                className={
                  user.is_online
                    ? "size-1.5 rounded-full bg-chart-2"
                    : "size-1.5 rounded-full bg-white/50"
                }
              />
              {user.is_online ? "En ligne" : "Hors ligne"}
            </span>
            {!editing ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="text-foreground hover:bg-white/10 hover:text-foreground"
                aria-label="Modifier le profil"
                onClick={() => setEditing(true)}
              >
                <Pencil className="size-4" />
              </Button>
            ) : null}
          </div>
        </div>

        <CardContent className="-mt-12 flex flex-col items-center text-center">
          <Image
            src={user.avatar_url}
            alt={`Avatar de ${user.username}`}
            width={96}
            height={96}
            className="size-24 rounded-full border-4 border-card bg-card object-cover"
          />

          <p className="mt-3 text-[0.6rem] font-bold uppercase tracking-[0.35em] text-accent">
            Joueur
          </p>
          <h1 className="truncate text-2xl font-bold uppercase tracking-[0.12em]">
            {user.username}
          </h1>
          {fullName ? (
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em]">
              {fullName}
            </p>
          ) : null}
          {!user.is_online ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Dernière activité : {formatLastSeen(user.last_seen_at)}
            </p>
          ) : null}

          {editing ? (
            <div className="mt-5 w-full text-left">
              <ProfileForm
                user={user}
                onSaved={handleSaved}
                onCancel={() => setEditing(false)}
              />
            </div>
          ) : (
            <>
              <p className="mt-4 max-w-md text-sm leading-relaxed tracking-wide">
                {user.bio || "Aucune bio pour le moment."}
              </p>

              <Separator className="my-4" />

              <dl className="grid w-full grid-cols-2 gap-3 text-left">
                <div className="rounded-lg border border-white/10 bg-background/30 px-4 py-3">
                  <dt className="flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-[0.22em] text-muted-foreground">
                    <Zap className="size-3.5 text-accent" />
                    XP total
                  </dt>
                  <dd className="text-2xl font-bold tabular-nums">
                    {user.xp}
                  </dd>
                </div>
                <div className="rounded-lg border border-white/10 bg-background/30 px-4 py-3">
                  <dt className="flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-[0.22em] text-muted-foreground">
                    <CalendarDays className="size-3.5 text-accent" />
                    Membre
                  </dt>
                  <dd className="text-lg font-bold uppercase tracking-[0.08em]">
                    {formatMonthYear(user.date_joined)}
                  </dd>
                </div>
              </dl>
            </>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
