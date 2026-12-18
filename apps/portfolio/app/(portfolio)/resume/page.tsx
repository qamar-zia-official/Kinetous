import type { Metadata } from "next";
import { Button } from "@repo/ui/button";
import StructuredData from "@repo/ui/seo/StructuredData";
import { SectionHeading } from "../components/section-heading";
import { experience } from "@/content/experience";
import { skillGroups } from "@/content/skills";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import {
    PERSON_NAME,
    PERSON_ROLE,
    SCHEMA_IDS,
    SITE_URL,
} from "@/lib/seo-config";

export const metadata: Metadata = {
    title: "Resume",
    description: `${PERSON_NAME} — ${PERSON_ROLE}. Experience, skills and selected work.`,
    alternates: { canonical: "/resume" },
};

export default function ResumePage() {
    const resumeSchema = {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/resume#page`,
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
            <StructuredData data={resumeSchema} id="ld-resume" />
            <main className="mx-auto max-w-4xl px-6 pb-24 pt-32">
                <header className="flex flex-wrap items-end justify-between gap-6">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            {PERSON_NAME}
                        </h1>
                        <p className="mt-2 text-muted-foreground">
                            {PERSON_ROLE} · {site.location}
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">
                            <a
                                href={`mailto:${site.email}`}
                                className="underline underline-offset-4"
                            >
                                {site.email}
                            </a>
                            {" · "}
                            <a
                                href={site.social.linkedin}
                                target="_blank"
                                rel="noreferrer"
                                className="underline underline-offset-4"
                            >
                                LinkedIn
                            </a>
                            {" · "}
                            <a
                                href={site.social.github}
                                target="_blank"
                                rel="noreferrer"
                                className="underline underline-offset-4"
                            >
                                GitHub
                            </a>
                        </p>
                    </div>
                    <Button render={<a href="/contact" />}>Contact me</Button>
                </header>

                <section className="mt-12">
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                        Summary
                    </h2>
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                        {site.description}
                    </p>
                </section>

                <section className="mt-12">
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                        Experience
                    </h2>
                    <div className="mt-4 space-y-6">
                        {experience.map((item) => (
                            <div
                                key={`${item.period}-${item.title}`}
                                className="grid gap-1 border-l border-border pl-5 sm:grid-cols-[160px_1fr] sm:gap-4"
                            >
                                <p className="text-sm text-muted-foreground">
                                    {item.period}
                                </p>
                                <div>
                                    <p className="font-medium">
                                        {item.title} — {item.org}
                                    </p>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mt-12">
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                        Skills
                    </h2>
                    <div className="mt-4 space-y-4">
                        {skillGroups.map((group) => (
                            <div key={group.title}>
                                <p className="text-sm font-medium">
                                    {group.title}
                                </p>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    {group.items.join(" · ")}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mt-12">
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                        Selected work
                    </h2>
                    <ul className="mt-4 space-y-2">
                        {projects.map((project) => (
                            <li
                                key={project.slug}
                                className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-2"
                            >
                                <span className="font-medium">
                                    {project.title}
                                </span>
                                <span className="text-sm text-muted-foreground">
                                    {project.role} · {project.year}
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>

                <p className="mt-12 text-xs text-muted-foreground">
                    A designed PDF is on the way — this page is the printable
                    version for now.
                </p>
            </main>
        </>
    );
}
