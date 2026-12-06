import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./custom.css";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import logo from "@/public/logo black circle.svg";
import { ViewTransition } from "react";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import StructuredData from "@repo/ui/seo/StructuredData";
import { Footer2 } from "@repo/ui/footer2";
import ChatWidget from "./components/bot/bot";
import { site } from "@/content/site";

// Load Satoshi Locally
const clashgrotestSans = localFont({
  src: "../public/fonts/ClashGrotesk-Variable.woff2",
  variable: "--font-clashgrotesk",
  weight: "100 900",
});

const LOGO_PATH = "/logo black circle.svg";

const inter = Inter({
  subsets: ["latin", "cyrillic", "latin-ext", "greek"],
  variable: "--font-inter",
  weight: "variable",
});

// 1. Viewport Config (Isolated to support Next.js 14/15 standards)
export const viewport: Viewport = {
  themeColor: "#070A12",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// 2. Global Metadata Configuration
export const metadata: Metadata = {
  metadataBase: new URL("https://kinetous.com"),
  icons: LOGO_PATH,
  title: {
    default: "E-Commerce Fulfillment & Logistics Automation | Kinetous",
    template: "%s | Kinetous",
  },
  description: site.description,
  keywords: [
    "e-commerce fulfillment automation",
    "ecommerce logistics automation",
    "3PL automation",
    "Shopify fulfillment automation",
    "Shopify 3PL integration",
    "order fulfillment automation",
    "order processing automation",
    "warehouse automation",
    "shipping automation",
    "returns automation",
    "reverse logistics automation",
    "inventory synchronization",
    "ecommerce operations automation",
    "multi-location inventory",
  ],
  authors: [
    {
      name: "Kinetous",
      url: "https://www.linkedin.com/company/Kinetous/",
    },
    {
      name: "Qamar Zia",
      url: "https://www.linkedin.com/in/qamar-zia-32389537b/",
    },
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "E-Commerce Fulfillment & Logistics Automation | Kinetous",
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: site.locale,
    type: "website",
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: "Kinetous — E-Commerce Fulfillment & Logistics Automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "E-Commerce Fulfillment & Logistics Automation | Kinetous",
    description: site.description,
    images: [site.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured Organization and LocalBusiness Entity data representation (Pakistan Local SEO Focus)
  const organizationSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://kinetous.com/#organization",
        name: site.name,
        url: site.url,
        description: site.positioning,
        logo: {
          "@type": "ImageObject",
          url: "https://kinetous.com/logo.png",
          caption: "Kinetous",
        },
        sameAs: [site.social.linkedin, site.social.linkedinProfile],
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://kinetous.com/#localbusiness",
        parentOrganization: {
          "@id": "https://kinetous.com/#organization",
        },
        name: "Kinetous",
        image: `${site.url}${site.ogImage}`,
        priceRange: "$$",
        telephone: site.contact.phoneDisplay,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lahore",
          addressRegion: "Punjab",
          addressCountry: "PK",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: "31.5204",
          longitude: "74.3587",
        },
      },
    ],
  };

  return (
    <html lang="en" style={{ scrollBehavior: "smooth" }}>
      <head>
        <StructuredData data={organizationSchema} />
      </head>
      <body
        className={`${clashgrotestSans.variable} ${inter.className} font-mono [font-variant-ligatures:contextual] m-auto antialiased scrollbar scrollbar-thumb-blue-500 scrollbar-track-slate-100`}
      >
        <ReactLenis root options={{ lerp: 0.1, duration: 1.2 }}>
          <ViewTransition>{children}</ViewTransition>
          <Footer2
            logo={{
              url: site.url,
              src: logo.src,
              alt: `${site.name} logo`,
              title: site.name,
            }}
            copyright={`© ${new Date().getFullYear()} ${site.legalName}. All rights reserved.`}
            description={site.footer.description}
            sections={site.footer.sections.map((section) => ({
              title: section.title,
              links: section.links.map((link) => ({
                name: link.label,
                href: link.href,
              })),
            }))}
            legalLinks={site.footer.legalLinks.map((link) => ({
              name: link.label,
              href: link.href,
            }))}
          ></Footer2>
          <ChatWidget />
        </ReactLenis>
      </body>
    </html>
  );
}
