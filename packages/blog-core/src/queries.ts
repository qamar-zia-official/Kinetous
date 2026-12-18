import { and, count, desc, eq, sql } from "drizzle-orm";
import { blogReferenceTable } from "./table";
import { ok, fail, type ActionResult } from "./result";
import type { BlogDb, BlogPost } from "./types";

const PAGE_SIZE = 9;

/**
 * Read/query layer for a `blogs` table.
 *
 * Parameterised by the host package's drizzle instance and table so the exact
 * same query functions serve the Kinetous blog DB and the portfolio blog DB.
 * `db` is kept loose on purpose: every drizzle client dialect has the same
 * chainable select API here, and the row shape is normalised to `BlogPost`
 * (the user-backed table's `authorId` is an optional field on that type).
 */
export function createBlogQueries({
    db,
    blogTable,
}: {
    db: BlogDb;
    blogTable: unknown;
}) {
    // Both host tables are structurally the reference table plus (optionally)
    // an authorId column; one cast here keeps the whole factory generic.
    const table = blogTable as unknown as typeof blogReferenceTable;

    async function getBlog(
        blogSlug: string,
    ): Promise<ActionResult<BlogPost | null>> {
        try {
            const [row] = await db
                .select()
                .from(table)
                .where(eq(table.slug, blogSlug))
                .limit(1);

            return ok((row as BlogPost) ?? null);
        } catch (e) {
            return fail(e);
        }
    }

    async function getBlogs(
        page: number,
        limit: number,
    ): Promise<ActionResult<{ blogs: BlogPost[]; total: number }>> {
        try {
            const [blogs, totalResult] = await Promise.all([
                db
                    .select()
                    .from(table)
                    .limit(limit)
                    .offset(limit * page)
                    .orderBy(table.updatedAt),
                db.select({ value: count() }).from(table),
            ]);

            return ok({
                blogs: blogs as BlogPost[],
                total: totalResult[0]?.value ?? 0,
            });
        } catch (e) {
            return fail(e);
        }
    }

    async function getPublishedPosts({
        page = 1,
        tag,
    }: {
        page?: number;
        tag?: string | null;
    }) {
        // NOTE: this assumes `tags` is a Postgres text[] column. If it's jsonb,
        // swap the containment check for
        // `sql`${blogTable.tags} @> ${JSON.stringify([tag])}::jsonb``.
        const where = tag
            ? and(
                  eq(table.visible, true),
                  sql`${table.tags} @> ARRAY[${tag}]::text[]`,
              )
            : eq(table.visible, true);

        const [posts, countRows] = await Promise.all([
            db
                .select()
                .from(table)
                .where(where)
                .orderBy(desc(table.publishedAt))
                .limit(PAGE_SIZE)
                .offset((page - 1) * PAGE_SIZE),
            db
                .select({ count: sql<number>`count(*)` })
                .from(table)
                .where(where),
        ]);

        const total = Number(countRows[0]?.count ?? 0);

        return {
            posts: posts as BlogPost[],
            totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
        };
    }

    async function getAllPublishedPosts({
        tag,
    }: {
        tag?: string | null;
    } = {}) {
        const where = tag
            ? and(
                  eq(table.visible, true),
                  sql`${table.tags} @> ARRAY[${tag}]::text[]`,
              )
            : eq(table.visible, true);

        const [posts, countRows] = await Promise.all([
            db.select().from(table).where(where).orderBy(desc(table.publishedAt)),
            db
                .select({ count: sql<number>`count(*)` })
                .from(table)
                .where(where),
        ]);

        const total = Number(countRows[0]?.count ?? 0);

        return {
            posts: posts as BlogPost[],
            totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
        };
    }

    async function getAllTags(): Promise<string[]> {
        const rows = (await db
            .select({ tags: table.tags })
            .from(table)
            .where(eq(table.visible, true))) as { tags: string[] | null }[];
        return Array.from(
            new Set(rows.flatMap((r) => r.tags ?? [])),
        ).sort();
    }

    return { getBlog, getBlogs, getPublishedPosts, getAllPublishedPosts, getAllTags };
}
