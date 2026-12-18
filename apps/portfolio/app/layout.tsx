import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./custom.css";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { ViewTransition } from "react";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import StructuredData from "@repo/ui/seo/StructuredData";
import ChatWidget from "./components/bot/bot";
import Nav from "./components/nav";
import Footer from "./components/footer";
import { site } from "@/content/site";
import {
    DEFAULT_DESCRIPTION,
    DEFAULT_TITLE,
    LOGO_PATH,
    SCHEMA_IDS,
    SITE_URL,
    TITLE_TEMPLATE,
} from "@/lib/seo-config";

// Load Satoshi Locally
const clashgrotestSans = localFont({
    src: "../public/fonts/ClashGrotesk-Variable.woff2",
    variable: "--font-clashgrotesk",
    weight: "100 900",
});

const inter = Inter({
    subsets: ["latin", "cyrillic", "latin-ext", "greek"],
    variable: "--font-inter",
    weight: "variable",
});

export const viewport: Viewport = {
    themeColor: "#070A12",
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
};

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    icons: LOGO_PATH,
    title: {
        default: DEFAULT_TITLE,
        template: TITLE_TEMPLATE,
    },
    description: DEFAULT_DESCRIPTION,
    keywords: [
        "Qamar Zia",
        "fullstack product engineer",
        "applied AI engineer",
        "Next.js developer",
        "e-commerce automation engineer",
    ],
    authors: [{ name: site.name, url: site.social.linkedin }],
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        url: SITE_URL,
        siteName: site.name,
        locale: site.locale,
        type: "website",
        images: [
            {
                url: site.ogImage,
                width: 1200,
                height: 630,
                alt: `${site.name} — ${site.role}`,
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        images: [site.ogImage],
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    // Person + WebSite entity data for the personal site.
    const personSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Person",
                "@id": SCHEMA_IDS.person,
                name: site.name,
                jobTitle: site.role,
                description: DEFAULT_DESCRIPTION,
                url: SITE_URL,
                email: `mailto:${site.email}`,
                sameAs: [site.social.linkedin, site.company.url],
                worksFor: {
                    "@type": "Organization",
                    name: site.company.name,
                    url: site.company.url,
                },
                homeLocation: {
                    "@type": "Place",
                    address: {
                        "@type": "PostalAddress",
                        addressLocality: "Lahore",
                        addressCountry: "PK",
                    },
                },
            },
            {
                "@type": "WebSite",
                "@id": SCHEMA_IDS.website,
                name: site.name,
                url: SITE_URL,
                publisher: { "@id": SCHEMA_IDS.person },
            },
        ],
    };

    return (
        <html lang="en" style={{ scrollBehavior: "smooth" }}>
            <head>
                <StructuredData data={personSchema} />
            </head>
            <body
                className={`${clashgrotestSans.variable} ${inter.className} font-mono [font-variant-ligatures:contextual] m-auto antialiased scrollbar scrollbar-thumb-blue-500 scrollbar-track-slate-100`}
            >
                <ReactLenis root options={{ lerp: 0.1, duration: 1.2 }}>
                    <ViewTransition>
                        <Nav />
                        {children}
                        <Footer />
                    </ViewTransition>
                    <ChatWidget />
                </ReactLenis>
            </body>
        </html>
    );
}
