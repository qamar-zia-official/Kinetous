import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@repo/ui/badge";
import { Button } from "@repo/ui/button";
import StructuredData from "@repo/ui/seo/StructuredData";
import BackButton from "../../../components/back-button";
import { getProject, projects } from "@/content/projects";
import { SCHEMA_IDS, SITE_URL, absoluteUrl } from "@/lib/seo-config";

export function generateStaticParams() {
    return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const project = getProject(slug);
    if (!project) return {};

    const url = absoluteUrl(`/projects/${project.slug}`);

    return {
        title: project.title,
        description: project.summary,
        alternates: { canonical: url },
        openGraph: {
            title: project.title,
            description: project.summary,
            url,
            type: "article",
        },
        twitter: {
            card: "summary_large_image",
            title: project.title,
            description: project.summary,
        },
    };
}

export default async function ProjectDetail({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const project = getProject(slug);
    if (!project) notFound();

    const url = absoluteUrl(`/projects/${project.slug}`);

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": `${url}#article`,
        headline: project.title,
        description: project.summary,
        url,
        author: {
            "@type": "Person",
            "@id": SCHEMA_IDS.person,
            name: "Qamar Zia",
        },
        isPartOf: {
            "@type": "WebSite",
            "@id": SCHEMA_IDS.website,
            url: SITE_URL,
        },
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            {
                "@type": "ListItem",
                position: 2,
                name: "Projects",
                item: `${SITE_URL}/projects`,
            },
            {
                "@type": "ListItem",
                position: 3,
                name: project.title,
                item: url,
            },
        ],
    };

    const others = projects.filter((p) => p.slug !== project.slug);

    return (
        <>
            <StructuredData data={articleSchema} id="ld-article" />
            <StructuredData data={breadcrumbSchema} id="ld-breadcrumb" />

            <main className="mx-auto max-w-4xl px-6 pb-24 pt-32">
                <BackButton />

                <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    <span>{project.year}</span>
                    <span>·</span>
                    <span>{project.role}</span>
                    <Badge variant="secondary" className="rounded-full capitalize">
                        {project.status}
                    </Badge>
                </div>

                <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                    {project.title}
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    {project.summary}
                </p>

                {project.links.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-3">
                        {project.links.map((link) => (
                            <Button
                                key={link.href}
                                size="sm"
                                variant="secondary"
                                render={
                                    <a
                                        href={link.href}
                                        target="_blank"
                                        rel="noreferrer"
                                    />
                                }
                            >
                                {link.label} ↗
                            </Button>
                        ))}
                    </div>
                )}

                <div className="mt-10 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                        <span
                            key={tech}
                            className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                <section className="mt-14">
                    <h2 className="text-xl font-semibold tracking-tight">
                        Highlights
                    </h2>
                    <ul className="mt-4 space-y-3">
                        {project.highlights.map((highlight) => (
                            <li
                                key={highlight}
                                className="flex gap-3 text-muted-foreground"
                            >
                                <span
                                    aria-hidden
                                    className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground"
                                />
                                {highlight}
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="mt-14">
                    <h2 className="text-xl font-semibold tracking-tight">
                        What it does
                    </h2>
                    <div className="mt-4 grid gap-4">
                        {project.features.map((feature) => (
                            <div
                                key={feature.title}
                                className="rounded-2xl border border-border bg-muted/20 p-5"
                            >
                                <h3 className="font-medium">
                                    {feature.title}
                                </h3>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mt-14">
                    <h2 className="text-xl font-semibold tracking-tight">
                        Architecture
                    </h2>
                    <ul className="mt-4 space-y-3">
                        {project.architecture.map((line) => (
                            <li
                                key={line}
                                className="flex gap-3 text-muted-foreground"
                            >
                                <span
                                    aria-hidden
                                    className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground"
                                />
                                {line}
                            </li>
                        ))}
                    </ul>
                </section>

                {others.length > 0 && (
                    <section className="mt-20">
                        <h2 className="text-xl font-semibold tracking-tight">
                            Other projects
                        </h2>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            {others.slice(0, 2).map((other) => (
                                <Link
                                    key={other.slug}
                                    href={`/projects/${other.slug}`}
                                    className="rounded-2xl border border-border p-5 transition-colors hover:border-foreground/20"
                                >
                                    <h3 className="font-medium">
                                        {other.title}
                                    </h3>
                                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                                        {other.summary}
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </main>
        </>
    );
}
