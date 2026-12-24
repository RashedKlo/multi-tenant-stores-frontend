import { redirect } from "next/navigation";
import { getLocale } from "next-intl/server";
import { getAccessToken, getGuestToken } from "@/shared/lib/http/token-storage";
import { Topbar } from "@/features/layout/components/Topbar";
import { Navbar } from "@/features/layout/components/Navbar";

export default async function MainLayout({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  const [token, guestToken, locale] = await Promise.all([
    getAccessToken(),
    getGuestToken(),
    getLocale(),
  ]);

  if (!token && !guestToken) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Topbar title={locale === "ar" ? "ساحة" : "Saha"} />
      <Navbar isAuthenticated={Boolean(token)} />
      <div className="mx-auto flex max-w-7xl px-4 pb-[calc(var(--bottom-nav-height)+env(safe-area-inset-bottom))] sm:px-6 md:pb-0 lg:px-8">
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}