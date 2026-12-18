import { experience } from "@/content/experience";
import { SectionHeading } from "./section-heading";

export function ExperienceSection() {
    return (
        <section className="mx-auto max-w-6xl px-6 py-24" id="experience">
            <SectionHeading
                eyebrow="Track record"
                title="Experience"
            />

            <ol className="mt-10 space-y-8">
                {experience.map((item) => (
                    <li
                        key={`${item.period}-${item.title}`}
                        className="relative grid gap-2 border-l border-border pl-6 sm:grid-cols-[180px_1fr] sm:gap-6"
                    >
                        <span
                            aria-hidden
                            className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-foreground"
                        />
                        <div>
                            <p className="text-sm text-muted-foreground">
                                {item.period}
                            </p>
                            <p className="mt-1 text-sm font-semibold">
                                {item.org}
                            </p>
                        </div>
                        <div>
                            <h3 className="font-semibold tracking-tight">
                                {item.title}
                            </h3>
                            <p className="mt-1 text-muted-foreground">
                                {item.description}
                            </p>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}
