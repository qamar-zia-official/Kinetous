import type { Metadata } from "next";
import { getPublishedPosts, getAllTags } from "@repo/portfolio-db/blog/queries";
import { BlogCard } from "@repo/ui/blog/blog-card";
import { TagFilter } from "@repo/ui/blog/tag-filter";
import { BlogPagination } from "@repo/ui/blog/blog-pagination";
import StructuredData from "@repo/ui/seo/StructuredData";
import {
    BLOG_URL,
    COMPANY_NAME,
    COMPANY_URL,
    DEFAULT_DESCRIPTION,
    PERSON_NAME,
    SCHEMA_IDS,
    SITE_NAME,
    SITE_URL,
} from "@/lib/seo-config";
import BackButton from "../../components/back-button";

type BlogIndexSearchParams = { page?: string; tag?: string };

// Filtered/paginated views get a descriptive title, a canonical pointing back
// at the clean /blog URL, and noindex,follow so they're crawlable (links to
// individual posts still get followed) without competing with /blog in search
// results.
export async function generateMetadata({
    searchParams,
}: {
    searchParams: Promise<BlogIndexSearchParams>;
}): Promise<Metadata> {
    const { page: pageParam, tag } = await searchParams;
    const page = Number(pageParam ?? 1) || 1;
    const isFiltered = Boolean(tag) || page > 1;

    const titleParts = ["Blog"];
    if (tag) titleParts.push(`"${tag}" posts`);
    if (page > 1) titleParts.push(`Page ${page}`);

    return {
        title: isFiltered ? titleParts.join(" — ") : "Blog",
        description: DEFAULT_DESCRIPTION,
        alternates: {
            // The portfolio blog is canonically hosted on this app.
            canonical: `${SITE_URL}/blog`,
        },
        robots: isFiltered
            ? { index: false, follow: true }
            : { index: true, follow: true },
    };
}

export default async function BlogIndex({
    searchParams,
}: {
    searchParams: Promise<BlogIndexSearchParams>;
}) {
    const { page: pageParam, tag } = await searchParams;
    const page = Number(pageParam ?? 1) || 1;
    const [{ posts, totalPages }, tags] = await Promise.all([
        getPublishedPosts({ page, tag }),
        getAllTags(),
    ]);

    // @id/url values come from the shared seo-config so they line up exactly
    // with the ones in app/layout.tsx — Google stitches JSON-LD blocks across
    // pages together by matching these strings.
    const blogSchema = {
        "@context": "https://schema.org",
        "@type": "Blog",
        "@id": SCHEMA_IDS.blog,
        name: `${SITE_NAME} — Blog`,
        description: DEFAULT_DESCRIPTION,
        url: SITE_URL,
        publisher: {
            "@type": "Person",
            "@id": SCHEMA_IDS.person,
            name: PERSON_NAME,
            url: SITE_URL,
        },
        inLanguage: "en",
        isPartOf: {
            "@type": "WebSite",
            "@id": SCHEMA_IDS.website,
            name: SITE_NAME,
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
                name: "Blog",
                item: `${SITE_URL}/blog`,
            },
        ],
    };

    return (
        <section className="mx-auto max-w-6xl px-6 py-24">
            <StructuredData data={blogSchema} id="ld-blog" />
            <StructuredData data={breadcrumbSchema} id="ld-breadcrumb" />
            <header className="mb-12 space-y-4">
                <BackButton />
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                    Blog
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                    Field notes on building AI-powered products and the systems
                    behind them.
                </p>
                <TagFilter tags={tags} />
            </header>

            {posts.length === 0 ? (
                <p className="text-muted-foreground">
                    {tag
                        ? `Nothing tagged "${tag}" yet.`
                        : "Nothing published yet."}
                </p>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post) => (
                        <BlogCard key={post.id} post={post} linkBase="/blog" />
                    ))}
                </div>
            )}

            <div className="mt-12 flex justify-center">
                <BlogPagination page={page} totalPages={totalPages} />
            </div>
        </section>
    );
}
