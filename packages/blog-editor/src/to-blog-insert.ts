import type { BlogPostInput } from "@repo/blog-core/types";
import type { BlogMetaValues } from "@repo/blog-core/schemas";

/**
 * Merges the article-meta form values with the editor body into the canonical
 * input both blog databases accept. The destination database decides the
 * author (the user-backed one forces it server-side; the portfolio one has
 * none), so it is deliberately absent here.
 */
export function toBlogPayload(
    meta: BlogMetaValues,
    body: string,
    status: BlogMetaValues["status"],
): BlogPostInput {
    const now = new Date();

    return {
        ...meta,
        status,
        body,
        updatedAt: now,
        ...(status === "published" ? { publishedAt: now } : {}),
    };
}
