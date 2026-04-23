import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Noto_Sans_Bengali } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { siteConfig } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-noto-bengali",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wevnix.com"),
  title: {
    default: "Wevnix — Building Digital Excellence | Software Services Bangladesh",
    template: "%s | Wevnix",
  },
  description: siteConfig.description,
  keywords: ["software company Bangladesh", "web development Dhaka", "app development", "AI automation", "custom software", "e-commerce development", "digital solutions Bangladesh"],
  authors: [{ name: "Wevnix", url: "https://wevnix.com" }],
  creator: "Wevnix",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "bn_BD",
    url: "https://wevnix.com",
    title: "Wevnix — Building Digital Excellence",
    description: siteConfig.description,
    siteName: "Wevnix",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Wevnix — Building Digital Excellence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wevnix — Building Digital Excellence",
    description: siteConfig.description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  alternates: {
    canonical: "https://wevnix.com",
    languages: {
      en: "https://wevnix.com",
      bn: "https://wevnix.com/bn",
    },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Wevnix",
    url: "https://wevnix.com",
    logo: "https://wevnix.com/logo.png",
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dhaka",
      addressCountry: "BD",
    },
    telephone: ["+8801791453443", "+8801761007535"],
    sameAs: [],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${notoBengali.variable} font-sans bg-white dark:bg-surface-950 text-surface-900 dark:text-surface-100 antialiased transition-colors duration-300`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
