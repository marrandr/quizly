import BrandLogo from "@/components/brand_logo";

export default function InGameLayout({
  children,
}: LayoutProps<"/game/in_game">) {
  return (
    <div className="relative h-dvh w-full overflow-hidden bg-background">
      {children}
      <div className="pointer-events-none absolute top-4 right-4 z-20">
        <BrandLogo />
      </div>
    </div>
  );
}