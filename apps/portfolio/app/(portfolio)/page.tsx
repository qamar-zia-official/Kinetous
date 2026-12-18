import type { Metadata } from "next";
import Copy from "./components/copy";
import CTA from "./components/cta";
import WebThreads from "./components/bg";
import { FeaturedProjects } from "./components/featured-projects";
import { Skills } from "./components/skills";
import { ExperienceSection } from "./components/experience-section";
import LatestPosts from "./components/latest-posts";
import CtaSection from "./components/cta-section";
import StructuredData from "@repo/ui/seo/StructuredData";
import {
    DEFAULT_DESCRIPTION,
    HOME_OG_DESCRIPTION,
    HOME_OG_TITLE,
    PERSON_NAME,
    PERSON_ROLE,
    SCHEMA_IDS,
    SITE_NAME,
    SITE_URL,
} from "@/lib/seo-config";

export const metadata: Metadata = {
    alternates: { canonical: "/" },
    openGraph: {
        title: HOME_OG_TITLE,
        description: HOME_OG_DESCRIPTION,
        url: SITE_URL,
        siteName: SITE_NAME,
        type: "profile",
    },
    twitter: {
        card: "summary_large_image",
        title: HOME_OG_TITLE,
        description: HOME_OG_DESCRIPTION,
    },
};

export default function Home() {
    const profileSchema = {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "@id": SCHEMA_IDS.profile,
        mainEntity: {
            "@type": "Person",
            "@id": SCHEMA_IDS.person,
            name: PERSON_NAME,
            jobTitle: PERSON_ROLE,
            description: DEFAULT_DESCRIPTION,
            url: SITE_URL,
            sameAs: [
                "https://www.linkedin.com/in/qamar-zia-32389537b/",
                "https://kinetous.com",
            ],
            knowsAbout: [
                "Fullstack web engineering",
                "Applied AI systems",
                "E-commerce automation",
                "Next.js",
                "PostgreSQL",
            ],
        },
    };

    const websiteSchema = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": SCHEMA_IDS.website,
        name: SITE_NAME,
        url: SITE_URL,
    };

    return (
        <>
            <StructuredData data={profileSchema} id="ld-profile" />
            <StructuredData data={websiteSchema} id="ld-website" />

            <header className="relative flex min-h-screen items-center justify-center pt-16">
                <div className="grid w-full max-w-300 gap-2 px-6">
                    <div className="flex flex-col gap-4">
                        <Copy />
                        <div>
                            <CTA />
                        </div>
                        <p className="text-sm text-gray-700 italic">
                            Founder of Kinetous.com · Building automation for
                            e-commerce operations
                        </p>
                    </div>
                </div>
                <WebThreads
                    colors={["#0f0c2e", "#ffffff"]}
                    coreColor="#FFFFFF"
                    threadCount={12}
                    spread={0.18}
                    speed={0.07}
                    frequency={3.9}
                    taper={0.05}
                    position={0.2}
                    angle={45}
                    falloff={0.52}
                    pulses={0.1}
                    mouseStrength={0.62}
                    lightMode={true}
                />
            </header>

            <FeaturedProjects />
            <Skills />
            <ExperienceSection />
            <LatestPosts />
            <CtaSection />
        </>
    );
}
