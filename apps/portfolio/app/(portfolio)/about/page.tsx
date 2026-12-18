import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@repo/ui/button";
import { Badge } from "@repo/ui/badge";
import StructuredData from "@repo/ui/seo/StructuredData";
import { SectionHeading } from "../components/section-heading";
import { ExperienceSection } from "../components/experience-section";
import { Skills } from "../components/skills";
import { site } from "@/content/site";
import {
    PERSON_NAME,
    PERSON_ROLE,
    SCHEMA_IDS,
    SITE_URL,
} from "@/lib/seo-config";

export const metadata: Metadata = {
    title: "About",
    description:
        "Who I am, how I work, and what I build — fullstack product engineering with an applied-AI edge.",
    alternates: { canonical: "/about" },
};

export default function AboutPage() {
    const aboutSchema = {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#page`,
        mainEntity: {
            "@type": "Person",
            "@id": SCHEMA_IDS.person,
            name: PERSON_NAME,
            jobTitle: PERSON_ROLE,
            url: SITE_URL,
        },
    };

    return (
        <>
            <StructuredData data={aboutSchema} id="ld-about" />
            <main className="mx-auto max-w-4xl px-6 pb-24 pt-32">
                <SectionHeading
                    eyebrow="About"
                    title={`${PERSON_NAME} — ${PERSON_ROLE}`}
                />

                <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
                    <p>
                        I&apos;m {PERSON_NAME}, a fullstack product engineer
                        based in {site.location}, and the founder of{" "}
                        <a
                            href={site.company.url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-foreground underline underline-offset-4"
                        >
                            {site.company.name}
                        </a>
                        . I build AI-powered products and the systems behind
                        them — storefront platforms, automation pipelines,
                        publishing infrastructure and the internal tooling that
                        keeps all of it running.
                    </p>
                    <p>
                        My work sits at the intersection of three things I keep
                        coming back to: solid data models, boring-reliable
                        backend architecture, and interfaces that make complex
                        systems feel simple. The AI part is never the point on
                        its own — it&apos;s a lever I reach for when it makes a
                        product meaningfully better.
                    </p>
                    <p>
                        Most of what I ship is end to end. That means I own the
                        schema, the APIs, the deploy pipeline, the UI, and the
                        content — and I write about how the pieces fit together
                        on the blog.
                    </p>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-3">
                    <Button size="lg" render={<Link href="/contact" />}>
                        Get in touch
                    </Button>
                    <Button
                        size="lg"
                        variant="secondary"
                        render={<Link href="/resume" />}
                    >
                        View resume
                    </Button>
                    <div className="flex gap-2">
                        <Badge variant="secondary" className="rounded-full">
                            <a href={site.social.linkedin} target="_blank" rel="noreferrer">
                                LinkedIn
                            </a>
                        </Badge>
                        <Badge variant="secondary" className="rounded-full">
                            <a href={site.social.github} target="_blank" rel="noreferrer">
                                GitHub
                            </a>
                        </Badge>
                    </div>
                </div>

                <div className="mt-20 space-y-16">
                    <Skills />
                    <ExperienceSection />
                </div>
            </main>
        </>
    );
}
