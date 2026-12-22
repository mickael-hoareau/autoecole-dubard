// app/layout.tsx
import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { CookieBanner } from "@/components/CookieBanner";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { RevealObserver } from "@/components/RevealObserver";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  axes: ["opsz", "wdth"],
});

export const metadata: Metadata = {
  title: "Auto-école Dubard – Permis B, Code & Conduite accompagnée",
  description:
    "Auto-école Dubard : parcours structuré, stage code intensif, simulateur de conduite et accompagnement personnalisé à La Réunion.",

  icons: {
    icon: [
      { url: "/icon.png", sizes: "32x32", type: "image/png" }
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={bricolage.variable}>
      <body>
        <a href="#main" className="skip-link">Aller au contenu</a>
        {children}
        <Analytics />
        <GoogleAnalytics />
        <CookieBanner />
        <RevealObserver />
      </body>
    </html>
  );
}
