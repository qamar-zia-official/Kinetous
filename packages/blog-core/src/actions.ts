import { eq } from "drizzle-orm";
import { createBlogSchemas } from "./schemas";
import { blogReferenceTable } from "./table";
import { slugify } from "./slug";
import { ok, fail, type ActionResult } from "./result";
import type { BlogDb, BlogGuard, BlogPost, BlogPostInput } from "./types";

/**
 * Write layer (add/update/remove) for a `blogs` table.
 *
 * The same logic serves both databases:
 * - the Kinetous blog is user-backed: pass `withAuthor: true` plus a `guard`
 *   and every mutation is authenticated and ownership-checked, with `authorId`
 *   always forced server-side to the signed-in user (never trusted from the
 *   client);
 * - the portfolio blog has no users: omit both and writes are open.
 *
 * This module is intentionally NOT a "use server" file — it returns plain
 * closures. The host app wraps them in exported async functions from a
 * "use server" file (and adds revalidatePath there), which is what makes them
 * callable as server actions from the shared editor.
 */
export function createBlogActions({
    db,
    blogTable,
    withAuthor = false,
    guard,
}: {
    db: BlogDb;
    blogTable: unknown;
    withAuthor?: boolean;
    guard?: BlogGuard;
}) {
    const table = blogTable as unknown as typeof blogReferenceTable;
    const { insertBlogSchema, updateBlogSchema } = createBlogSchemas(table);

    if (withAuthor && !guard) {
        throw new Error(
            "createBlogActions: withAuthor requires a guard (requireUser/requireOwner)",
        );
    }

    async function addBlog(
        input: BlogPostInput,
    ): Promise<ActionResult<BlogPost>> {
        let payload: BlogPostInput = input;

        if (withAuthor && guard) {
            const auth = await guard.requireUser();
            if (!auth.ok) return fail(new Error(auth.error));
            // authorId is forced to the authenticated user's id here,
            // overriding whatever the client sent.
            payload = { ...payload, authorId: auth.user.id };
        }

        const parsed = insertBlogSchema.safeParse({
            ...payload,
            slug: payload.slug || slugify(payload.title),
        });

        if (!parsed.success) {
            return fail(
                new Error(
                    parsed.error.issues[0]?.message ?? "Invalid blog data",
                ),
            );
        }

        try {
            const [row] = await db
                .insert(table)
                .values(parsed.data)
                .returning();
            if (!row) return fail(new Error("Failed to create blog"));
            return ok(row as BlogPost);
        } catch (e) {
            return fail(e);
        }
    }

    async function updateBlog(
        input: BlogPostInput & { id: string },
    ): Promise<ActionResult<BlogPost>> {
        const [existing] = await db
            .select()
            .from(table)
            .where(eq(table.id, input.id))
            .limit(1);

        if (!existing) return fail(new Error("Blog not found"));
        const current = existing as BlogPost;

        if (withAuthor && guard) {
            // Ownership check first: nobody may edit a post they didn't write.
            const owner = await guard.requireOwner(current.authorId ?? "");
            if (!owner.ok) return fail(new Error(owner.error));
            // Keep attribution pinned to the owner even if the client sends
            // a different authorId.
            input = { ...input, authorId: owner.user.id };
        }

        const parsed = updateBlogSchema.safeParse(input);

        if (!parsed.success) {
            return fail(
                new Error(
                    parsed.error.issues[0]?.message ?? "Invalid blog data",
                ),
            );
        }

        const { id, ...values } = parsed.data;

        try {
            const [row] = await db
                .update(table)
                .set(values)
                .where(eq(table.id, id))
                .returning();

            if (!row) return fail(new Error("Blog not found"));

            return ok(row as BlogPost);
        } catch (e) {
            return fail(e);
        }
    }

    async function removeBlog(
        blogId: string,
    ): Promise<ActionResult<{ id: string }>> {
        const [existing] = await db
            .select()
            .from(table)
            .where(eq(table.id, blogId))
            .limit(1);

        if (!existing) return fail(new Error("Blog not found"));
        const current = existing as BlogPost;

        if (withAuthor && guard) {
            const owner = await guard.requireOwner(current.authorId ?? "");
            if (!owner.ok) return fail(new Error(owner.error));
        }

        try {
            const [row] = await db
                .delete(table)
                .where(eq(table.id, blogId))
                .returning({ id: table.id });

            if (!row) return fail(new Error("Blog not found"));

            return ok(row as { id: string });
        } catch (e) {
            return fail(e);
        }
    }

    return { addBlog, updateBlog, removeBlog };
}
