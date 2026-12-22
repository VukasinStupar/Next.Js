import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import { SchoolNav } from "@/components/school/SchoolNav";
import "./globals.css";
import "./site-layout.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: { default: "Fakultet", template: "%s | Fakultet" },
  description: "Profesori, studenti, predmeti i ocene",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="sr-Latn" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <header className="site-header">
          <Link href="/" className="site-header__logo">
            Fakultet
          </Link>
          {/* Navigacija čita URL, koji za /students/[id] nije poznat tokom builda. */}
          <Suspense fallback={<nav className="school-nav" />}>
            <SchoolNav />
          </Suspense>
        </header>
        <main className="site-main">{children}</main>
      </body>
    </html>
  );
}
