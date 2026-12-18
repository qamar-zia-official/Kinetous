import Link from "next/link";
import { footerGroups, site } from "@/content/site";

export default function Footer() {
    return (
        <footer className="border-t border-border">
            <div className="mx-auto max-w-6xl px-6 py-14">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2.5">
                            <span className="grid size-8 place-items-center rounded-lg border border-border bg-foreground text-background text-sm font-bold">
                                QZ
                            </span>
                            <span className="font-semibold tracking-tight">
                                {site.name}
                            </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            {site.tagline}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {site.location}
                        </p>
                    </div>

                    {footerGroups.map((group) => (
                        <div key={group.title} className="space-y-3">
                            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                {group.title}
                            </p>
                            <ul className="space-y-2 text-sm">
                                {group.items.map((item) => {
                                    const external = item.href.startsWith(
                                        "http",
                                    );
                                    return (
                                        <li key={`${group.title}-${item.label}`}>
                                            {external ? (
                                                <a
                                                    href={item.href}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                                >
                                                    {item.label}
                                                </a>
                                            ) : (
                                                <Link
                                                    href={item.href}
                                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                                >
                                                    {item.label}
                                                </Link>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {new Date().getFullYear()} {site.name}. All rights
                        reserved.
                    </p>
                    <p>
                        Founder of{" "}
                        <a
                            href={site.company.url}
                            target="_blank"
                            rel="noreferrer"
                            className="underline underline-offset-4 hover:text-foreground"
                        >
                            {site.company.name}
                        </a>{" "}
                        · Building automation for e-commerce operations
                    </p>
                </div>
            </div>
        </footer>
    );
}
