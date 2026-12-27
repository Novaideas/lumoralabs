import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Digital Experiences & Customer Acquisition Systems`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Digital Experiences & Customer Acquisition Systems`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/agency/hero-composition.jpg",
        width: 1200,
        height: 675,
        alt: "LumoraLabs digital agency studio composition showing web interfaces and dashboards",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Digital Experiences & Customer Acquisition Systems`,
    description: siteConfig.description,
    images: ["/images/agency/hero-composition.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${fraunces.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-lumora-cream text-lumora-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
