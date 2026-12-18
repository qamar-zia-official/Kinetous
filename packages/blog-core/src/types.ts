import type { ActionResult } from "./result";

/**
 * Canonical blog post types.
 *
 * Both database packages (`@repo/db` for the Kinetous blog, `@repo/portfolio-db`
 * for the personal portfolio) define a `blogs` table with exactly these columns,
 * except that the web one adds `authorId` (a FK to the better-auth `user`
 * table). Everything here treats `authorId` as optional, so a row from either
 * table is structurally assignable to `BlogPost`.
 */
export type BlogStatus = "draft" | "published" | "scheduled" | "archived";

export type BlogPostInput = {
    title: string;
    visible?: boolean;
    featured?: boolean;
    metaTitle: string;
    metaDescription: string;
    canonicalUrls?: string[] | null;
    slug: string;
    excerpt: string;
    coverImage: string;
    tags?: string[] | null;
    /** Present only on the user-backed (web) blog; forced server-side. */
    authorId?: string;
    status?: BlogStatus;
    createdAt?: Date;
    publishedAt?: Date | null;
    updatedAt?: Date;
    body?: string | null;
};

export type BlogPost = BlogPostInput & {
    id: string;
};

/**
 * A minimal structural view of a drizzle client. Expressing drizzle's chainable
 * builder generics faithfully is not practical across dialects, so the
 * factories treat the client as this narrow call surface and the row shapes are
 * normalised to `BlogPost` at the return boundary. Justified escape hatch per
 * repo conventions: contained here, never exported to app code.
 */
export type BlogDb = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    select: (...args: any[]) => any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    insert: (into?: any) => any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    update: (table?: any) => any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    delete: (from?: any) => any;
};

/**
 * Auth hooks for the user-backed (Kinetous) blog, in result form so the shared
 * actions don't need to know the host's error classes. The portfolio blog
 * passes no guard at all.
 */
export type BlogGuard = {
    requireUser: () => Promise<
        | { ok: true; user: { id: string; name: string; email: string } }
        | { ok: false; error: string }
    >;
    requireOwner: (
        authorId: string,
    ) => Promise<
        | { ok: true; user: { id: string; name: string; email: string } }
        | { ok: false; error: string }
    >;
};

/**
 * The surface the shared publish editor talks to. Every method is a server
 * action reference supplied by the host app, bound to a specific database.
 */
export type BlogApi = {
    getBlog: (slug: string) => Promise<ActionResult<BlogPost | null>>;
    addBlog: (input: BlogPostInput) => Promise<ActionResult<BlogPost>>;
    updateBlog: (
        input: BlogPostInput & { id: string },
    ) => Promise<ActionResult<BlogPost>>;
};
