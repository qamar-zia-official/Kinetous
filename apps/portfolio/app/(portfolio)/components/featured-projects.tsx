import Link from "next/link";
import { Badge } from "@repo/ui/badge";
import { featuredProjects } from "@/content/projects";
import { SectionHeading } from "./section-heading";

export function FeaturedProjects() {
    return (
        <section className="mx-auto max-w-6xl px-6 py-24" id="projects">
            <SectionHeading
                eyebrow="Selected work"
                title="Featured projects"
                description="Products and systems I designed, built and ship — storefront platforms, publishing infrastructure, audit tooling and applied-AI systems."
            />

            <div className="mt-10 grid gap-5">
                {featuredProjects.map((project) => (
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
                        <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                            {project.title}
                        </h3>
                        <p className="mt-2 max-w-3xl text-muted-foreground">
                            {project.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                            {project.stack.slice(0, 6).map((tech) => (
                                <span
                                    key={tech}
                                    className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                        <p className="mt-4 text-sm font-medium text-primary opacity-80 transition-opacity group-hover:opacity-100">
                            Read the case →
                        </p>
                    </Link>
                ))}
            </div>

            <div className="mt-8">
                <Link
                    href="/projects"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                    All projects →
                </Link>
            </div>
        </section>
    );
}
