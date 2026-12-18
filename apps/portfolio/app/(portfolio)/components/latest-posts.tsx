import Link from "next/link";
import { getPublishedPosts } from "@repo/portfolio-db/blog/queries";
import { BlogCard } from "@repo/ui/blog/blog-card";
import { SectionHeading } from "./section-heading";

// Server component: pulls the latest published posts straight from the
// portfolio database. Kept to three cards so the section stays a teaser.
export default async function LatestPosts() {
    const { posts } = await getPublishedPosts({ page: 1 });
    const latest = posts.slice(0, 3);

    if (latest.length === 0) return null;

    return (
        <section className="mx-auto max-w-6xl px-6 py-24">
            <SectionHeading
                eyebrow="Writing"
                title="Latest from the blog"
                description="Field notes on building AI-powered products and the systems behind them."
            />

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {latest.map((post) => (
                    <BlogCard key={post.id} post={post} linkBase="/blog" />
                ))}
            </div>

            <div className="mt-8">
                <Link
                    href="/blog"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                    All posts →
                </Link>
            </div>
        </section>
    );
}
