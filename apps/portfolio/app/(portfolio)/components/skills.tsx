import { skillGroups } from "@/content/skills";
import { SectionHeading } from "./section-heading";

export function Skills() {
    return (
        <section className="mx-auto max-w-6xl px-6 py-24" id="skills">
            <SectionHeading
                eyebrow="Capabilities"
                title="What I work with"
                description="A fullstack range with an applied-AI edge — from schema design to prompt engineering, and from storefront UX to fulfillment pipelines."
            />

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {skillGroups.map((group) => (
                    <div
                        key={group.title}
                        className="rounded-3xl border border-border bg-muted/20 p-6"
                    >
                        <h3 className="font-semibold tracking-tight">
                            {group.title}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {group.blurb}
                        </p>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {group.items.map((item) => (
                                <li
                                    key={item}
                                    className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}
