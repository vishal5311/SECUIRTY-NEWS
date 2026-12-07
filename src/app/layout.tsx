import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Cinzel,
  Old_Standard_TT,
  Playfair_Display,
  Special_Elite,
} from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const oldStandard = Old_Standard_TT({
  variable: "--font-old-standard",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const specialElite = Special_Elite({
  variable: "--font-special-elite",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "India Security Intelligence — Broadsheet Edition",
    template: "%s | India Security Intelligence",
  },
  description:
    "Independent cybersecurity journalism and threat intelligence publication covering Indian cyber defense, BFSI, blockchain security, CERT-In advisories, and threat research.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${playfair.variable} ${oldStandard.variable} ${specialElite.variable} h-full`}
    >
      <body className="min-h-screen w-full bg-paper font-body text-stone-900 antialiased selection:bg-stone-300 selection:text-stone-900">
        {/* Full-bleed Vintage Broadsheet Paper */}
        <div className="flex min-h-screen w-full flex-col bg-paper">
          <Suspense
            fallback={
              <div className="h-44 border-b-4 border-double border-stone-800" />
            }
          >
            <SiteHeader />
          </Suspense>
          <main className="flex-1 w-full">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
