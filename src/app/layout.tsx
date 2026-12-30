import { profile } from "@/lib/profile";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieConsent } from "@/components/CookieConsent";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: {
    default: profile.title,
    template: "%s / Andy Sparks",
  },
  description: profile.description,
  metadataBase: new URL("https://andysparks.co"),
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <noscript>
          <style>{`form:is(.newsletter-form, .site-footer-signup-form, .contact-form) { display: none; }`}</style>
        </noscript>
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        {process.env.VERCEL_ENV === "production" && <CookieConsent />}
      </body>
    </html>
  );
}
