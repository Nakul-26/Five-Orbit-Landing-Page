import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fiveorbit.tech"),
  title: {
    default: "FiveOrbit | Software Development & AI Solutions",
    template: "%s | FiveOrbit",
  },
  description: "FiveOrbit builds custom web applications, ERP systems, AI-powered software, automation tools, and scalable digital solutions for businesses.",
  keywords: [
    "software development",
    "ERP systems",
    "CRM development",
    "AI integration",
    "web applications",
    "automation",
    "custom software India",
    "B2B SaaS",
  ],
  authors: [{ name: "FiveOrbit", url: "https://fiveorbit.tech" }],
  creator: "FiveOrbit",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://fiveorbit.tech",
    siteName: "FiveOrbit",
    title: "FiveOrbit | Software Development & AI Solutions",
    description: "FiveOrbit builds custom web applications, ERP systems, AI-powered software, automation tools, and scalable digital solutions for businesses.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FiveOrbit — Software Development & AI Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FiveOrbit | Software Development & AI Solutions",
    description: "Custom web apps, ERP, CRM, AI integrations, and automation for modern businesses.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured JSON-LD Data for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "FiveOrbit",
    "url": "https://fiveorbit.tech",
    "description": "Software development company specializing in web applications, ERP, CRM, AI integrations, and automation.",
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "hello@fiveorbit.tech",
      "contactType": "customer service",
    },
    "sameAs": [
      "https://linkedin.com/company/fiveorbit",
      "https://github.com/fiveorbit",
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen bg-background text-white flex flex-col justify-between">
        <SmoothScroll />
        <Navbar />
        <div className="flex-grow">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
