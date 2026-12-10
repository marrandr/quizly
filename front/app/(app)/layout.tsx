import Image from "next/image";
import logo from "@/public/logo.png";

export function BrandLogo() {
  return (
    <Image
      src={logo}
      alt="Acme logo"
      loading="eager"
      className="w-17.5 h-auto"
    />
  );
}

export default function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr_auto] bg-[url('/game/assets/background.svg')] bg-no-repeat bg-cover bg-center">
      <header className=" p-4">
        <BrandLogo />
      </header>
      <main className="p-6">{children}</main>
      <footer className=" p-4"></footer>
    </div>
  );
}
