import Image from "next/image";
import Link from "next/link";

import logo from "@/public/logo.png";

import { LogoutButton } from "@/components/logout-button";

export function BrandLogo() {
  return (
    <Image
      src={logo}
      alt="Quizly logo"
      loading="eager"
      className="h-auto w-17.5"
    />
  );
}

export default function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr_auto]">
      <header className="flex items-center justify-between p-4">
        <Link href="/" aria-label="Accueil Quizly">
          <BrandLogo />
        </Link>
        <nav className="flex items-center gap-4">
          <Link
            href="/profile"
            className="text-sm font-medium hover:underline"
          >
            Profil
          </Link>
          <LogoutButton />
        </nav>
      </header>
      <main className="p-6">{children}</main>
      <footer className="p-4"></footer>
    </div>
  );
}
