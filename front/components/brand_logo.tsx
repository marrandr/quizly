import Image from "next/image";
import logo from "@/public/logo.png";

export default function BrandLogo() {
  return (
    <Image
      src={logo}
      alt="Logo de la marque"
      loading="eager"
      className="h-auto w-17.5"
    />
  );
}
