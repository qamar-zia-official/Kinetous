import { notFound } from "next/navigation";
import BlogCardImage from "@repo/ui/blog/blog-card-image";
import type { Metadata } from "next";
import { getBlog } from "@repo/portfolio-db/blog/get-blog";
import { BlogBody } from "@repo/ui/blog/blog-body";
import { Badge } from "@repo/ui/badge";
import StructuredData from "@repo/ui/seo/StructuredData";
import {
    PERSON_NAME,
    SCHEMA_IDS,
    SITE_NAME,
    SITE_URL,
    absoluteUrl,
    cloudinaryOgImageUrl,
} from "@/lib/seo-config";
import BackButton from "../../../components/back-button";

type BlogContent = Parameters<typeof BlogBody>[0]["content"];

function parseBody(body: string | null | undefined): BlogContent {
    if (!body) return { type: "doc", content: [] };
    try {
        return JSON.parse(body) as BlogContent;
    } catch {
        return { type: "doc", content: [] };
    }
}

function coverPublicId(coverImage: string | null | undefined): string | null {
    if (!coverImage) return null;
    try {
        return JSON.parse(coverImage).public_id ?? null;
    } catch {
        return null;
    }
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const result = await getBlog(slug);
    if (!result.success || !result.data) return {};

    const post = result.data;
    const title = post.metaTitle || post.title;
    const description = post.metaDescription || post.excerpt;
    const canonical = post.canonicalUrls?.[0] || absoluteUrl(`/blog/${post.slug}`);

    const publicId = coverPublicId(post.coverImage);
    const ogImageUrl = publicId ? cloudinaryOgImageUrl(publicId) : null;

    // Unpublished/invisible posts are still reachable at their direct URL
    // (the page component below renders notFound() for the *user-facing*
    // 404, but generateMetadata runs first) — make sure search engines never
    // index a draft that leaked out via a shared link.
    if (!post.visible) {
        return { title, robots: { index: false, follow: false } };
    }

    return {
        title,
        description,
        alternates: { canonical },
        authors: [{ name: PERSON_NAME }],
        openGraph: {
            title,
            description,
            url: canonical,
            siteName: SITE_NAME,
            type: "article",
            publishedTime: post.publishedAt
                ? new Date(post.publishedAt).toISOString()
                : undefined,
            modifiedTime: post.updatedAt
                ? new Date(post.updatedAt).toISOString()
                : undefined,
            tags: post.tags ?? undefined,
            images: ogImageUrl
                ? [{ url: ogImageUrl, width: 1200, height: 630, alt: post.title }]
                : undefined,
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: ogImageUrl ? [ogImageUrl] : undefined,
        },
    };
}

export default async function BlogPost({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const result = await getBlog(slug);
    if (!result.success || !result.data || !result.data.visible) notFound();

    const post = result.data;
    const publicId = coverPublicId(post.coverImage);
    const postUrl =
        post.canonicalUrls?.[0] || absoluteUrl(`/blog/${post.slug}`);
    const ogImageUrl = publicId ? cloudinaryOgImageUrl(publicId) : null;

    // BlogPosting structured data — lets Google show author/date info and
    // article rich results.
    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
        headline: post.title,
        description: post.metaDescription || post.excerpt,
        image: ogImageUrl ? [ogImageUrl] : undefined,
        datePublished: post.publishedAt
            ? new Date(post.publishedAt).toISOString()
            : undefined,
        dateModified: post.updatedAt
            ? new Date(post.updatedAt).toISOString()
            : undefined,
        keywords: post.tags?.length ? post.tags.join(", ") : undefined,
        author: {
            "@type": "Person",
            "@id": SCHEMA_IDS.person,
            name: PERSON_NAME,
        },
        publisher: {
            "@type": "Person",
            "@id": SCHEMA_IDS.person,
            name: PERSON_NAME,
        },
        isPartOf: {
            "@type": "Blog",
            "@id": SCHEMA_IDS.blog,
            name: `${SITE_NAME} — Blog`,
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
            { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
        ],
    };

    return (
        <article className="mx-auto w-full max-w-6xl px-6 py-24">
            <StructuredData data={articleSchema} id="ld-article" />
            <StructuredData data={breadcrumbSchema} id="ld-breadcrumb" />
            <header className="mx-auto max-w-3xl space-y-6 text-center">
                <div className="w-full flex">
                    <BackButton />
                </div>
                <div className="flex justify-center gap-3 text-sm text-muted-foreground">
                    {post.publishedAt && (
                        <time
                            dateTime={new Date(post.publishedAt).toISOString()}
                        >
                            {new Date(post.publishedAt).toLocaleDateString(
                                "en-US",
                                {
                                    month: "long",
                                    day: "numeric",
                                    year: "numeric",
                                },
                            )}
                        </time>
                    )}
                    <span>·</span>
                    <span>{PERSON_NAME}</span>
                </div>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                    {post.title}
                </h1>
                <p className="text-lg text-muted-foreground">{post.excerpt}</p>
                <div className="flex flex-wrap justify-center gap-2">
                    {post.tags?.map((tag) => (
                        <Badge
                            key={tag}
                            variant="secondary"
                            className="rounded-full text-neutral-400"
                        >
                            {tag}
                        </Badge>
                    ))}
                </div>
            </header>

            {publicId && (
                <div className="relative mx-auto mt-10 aspect-video max-w-5xl overflow-hidden rounded-3xl border border-border">
                    <BlogCardImage publicId={publicId} postTitle={post.title} />
                </div>
            )}

            <div className="mx-auto mt-16 max-w-5xl w-full gap-12">
                <BlogBody content={parseBody(post.body)} />
            </div>
        </article>
    );
}
