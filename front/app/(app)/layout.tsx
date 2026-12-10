import BrandLogo from "@/components/brand_logo";

export default function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr_auto]">
      <header className="p-2 z-10">
        <BrandLogo />
      </header>
      <main className="p-6">{children}</main>
      <footer className=" p-4"></footer>
    </div>
  );
}
