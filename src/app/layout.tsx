import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Cairo, Geist, Geist_Mono } from "next/font/google";
import { cookies } from "next/headers";
import { NextIntlClientProvider } from "next-intl";
import Script from "next/script";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Geist has no Arabic glyphs, so Cairo covers Arabic text.
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic"],
});

export const metadata: Metadata = {
  title: {
    default: "Saha | ساحة",
    template: "%s · Saha",
  },
  description: "Book football pitches in Aleppo.",
};

// Matches --background in globals.css so the browser chrome (address bar,
// pull-to-refresh background on mobile) never flashes the wrong theme.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#021331" },
  ],
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();

  const theme = cookieStore.get("theme")?.value ?? "light";
  const locale = cookieStore.get("locale")?.value ?? "en";
  const direction = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={direction}
      className={theme === "dark" ? "dark" : ""}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className={`${geistSans.variable} ${geistMono.variable} ${cairo.variable}`}>
        <Script
          src="https://accounts.google.com/gsi/client"
          strategy="afterInteractive"
        />
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}