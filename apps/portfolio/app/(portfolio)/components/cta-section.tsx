import Link from "next/link";
import { Button } from "@repo/ui/button";
import { site } from "@/content/site";

export default function CtaSection() {
    return (
        <section className="mx-auto max-w-6xl px-6 py-24">
            <div className="rounded-3xl border border-border bg-muted/20 p-8 text-center sm:p-14">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Have something that needs building?
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
                    I take on a small number of engagements where I can own the
                    product end to end — from the data model to the UI and the
                    automation around it.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <Button size="lg" render={<Link href="/contact" />}>
                        Get in touch
                    </Button>
                    <a
                        href={`mailto:${site.email}`}
                        className="text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
                    >
                        {site.email}
                    </a>
                </div>
            </div>
        </section>
    );
}
