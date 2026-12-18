import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@repo/ui/badge";
import StructuredData from "@repo/ui/seo/StructuredData";
import { SectionHeading } from "../components/section-heading";
import { projects } from "@/content/projects";
import { SCHEMA_IDS, SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
    title: "Projects",
    description:
        "Products and systems I've designed, built and ship — storefront platforms, publishing infrastructure, audit tooling and applied-AI systems.",
    alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
    const itemListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "@id": `${SITE_URL}/projects#list`,
        itemListElement: projects.map((project, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: project.title,
            url: `${SITE_URL}/projects/${project.slug}`,
        })),
    };

    return (
        <>
            <StructuredData data={itemListSchema} id="ld-projects" />
            <main className="mx-auto max-w-6xl px-6 pb-24 pt-32">
                <SectionHeading
                    eyebrow="Work"
                    title="Projects"
                    description="Case files for the products and systems I build — personal work, internal platforms and applied-AI systems shipped under Kinetous. No client claims, no invented metrics."
                />

                <div className="mt-10 grid gap-5">
                    {projects.map((project) => (
                        <Link
                            key={project.slug}
                            href={`/projects/${project.slug}`}
                            className="group rounded-3xl border border-border bg-muted/20 p-6 transition-colors hover:border-foreground/20 sm:p-8"
                        >
                            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                                <span>{project.year}</span>
                                <span>·</span>
                                <span>{project.role}</span>
                                <Badge
                                    variant="secondary"
                                    className="rounded-full capitalize"
                                >
                                    {project.status}
                                </Badge>
                            </div>
                            <h2 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                                {project.title}
                            </h2>
                            <p className="mt-2 max-w-3xl text-muted-foreground">
                                {project.summary}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {project.stack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </Link>
                    ))}
                </div>
            </main>
        </>
    );
}
