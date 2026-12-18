import type { Metadata } from "next";
import { Button } from "@repo/ui/button";
import StructuredData from "@repo/ui/seo/StructuredData";
import { SectionHeading } from "../components/section-heading";
import { site } from "@/content/site";
import { CONTACT_EMAIL, SCHEMA_IDS, SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Get in touch about product engineering work, applied-AI systems, or a collaboration.",
    alternates: { canonical: "/contact" },
};

export default function ContactPage() {
    const contactSchema = {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "@id": `${SITE_URL}/contact#page`,
        mainEntity: {
            "@type": "Person",
            "@id": SCHEMA_IDS.person,
            name: site.name,
            email: `mailto:${CONTACT_EMAIL}`,
            url: SITE_URL,
        },
    };

    const channels = [
        {
            title: "Email",
            value: CONTACT_EMAIL,
            href: `mailto:${CONTACT_EMAIL}`,
            note: "Best for project enquiries — I reply within a couple of days.",
        },
        {
            title: "LinkedIn",
            value: "Qamar Zia",
            href: site.social.linkedin,
            note: "For professional connections and updates.",
        },
        {
            title: "Kinetous",
            value: site.company.name,
            href: site.company.url,
            note: "If your enquiry is about e-commerce fulfillment automation, start here.",
        },
    ];

    return (
        <>
            <StructuredData data={contactSchema} id="ld-contact" />
            <main className="mx-auto max-w-4xl px-6 pb-24 pt-32">
                <SectionHeading
                    eyebrow="Contact"
                    title="Let's build something"
                    description="I take on a small number of engagements where I can own a product end to end. Tell me what you're trying to ship and where it's stuck."
                />

                <div className="mt-10 grid gap-4">
                    {channels.map((channel) => (
                        <a
                            key={channel.title}
                            href={channel.href}
                            target={
                                channel.href.startsWith("http")
                                    ? "_blank"
                                    : undefined
                            }
                            rel={
                                channel.href.startsWith("http")
                                    ? "noreferrer"
                                    : undefined
                            }
                            className="group rounded-2xl border border-border bg-muted/20 p-6 transition-colors hover:border-foreground/20"
                        >
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                        {channel.title}
                                    </p>
                                    <p className="mt-1 font-medium">
                                        {channel.value}
                                    </p>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        {channel.note}
                                    </p>
                                </div>
                                <span className="text-muted-foreground transition-transform group-hover:translate-x-1">
                                    →
                                </span>
                            </div>
                        </a>
                    ))}
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-3">
                    <Button size="lg" render={<a href={`mailto:${CONTACT_EMAIL}`} />}>
                        Email me
                    </Button>
                    <Button
                        size="lg"
                        variant="secondary"
                        render={
                            <a
                                href={site.social.linkedin}
                                target="_blank"
                                rel="noreferrer"
                            />
                        }
                    >
                        Connect on LinkedIn
                    </Button>
                </div>
            </main>
        </>
    );
}
