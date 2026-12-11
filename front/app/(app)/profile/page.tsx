"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCurrentUser } from "@/hooks/use-current-user";

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading, error } = useCurrentUser();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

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

  return (
    <section className="mx-auto w-full max-w-2xl">
      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <Image
            src={user.avatar_url}
            alt={`Avatar de ${user.username}`}
            width={80}
            height={80}
            className="size-20 rounded-full border object-cover"
          />
          <div className="min-w-0">
            <CardTitle className="truncate">{user.username}</CardTitle>
            <p className="truncate text-sm text-muted-foreground">
              {user.email}
            </p>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-sm">
            {user.bio || "Aucune bio pour le moment."}
          </p>
          <Separator />
          <dl className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
            <div>
              <dt className="text-muted-foreground">Niveau</dt>
              <dd className="font-semibold">{user.level}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">XP</dt>
              <dd className="font-semibold">{user.xp}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Prénom</dt>
              <dd className="font-semibold">{user.first_name || "-"}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Nom</dt>
              <dd className="font-semibold">{user.last_name || "-"}</dd>
            </div>
          </dl>
        </CardContent>
      </Card>
    </section>
  );
}
