"use server";

import { revalidatePath } from "next/cache";
import { db } from "@repo/db/index";
import { blogTable } from "@repo/db/schemas/schema";
import { createBlogActions } from "@repo/blog-core/actions";
import type { BlogGuard, BlogPost, BlogPostInput } from "@repo/blog-core/types";
import type { ActionResult } from "@repo/blog-core/result";
import { requireUser, requireOwner, AuthError } from "@repo/auth/guard";

type CurrentUser = { id: string; name: string; email: string };

function toGuardResult(
    run: () => Promise<CurrentUser>,
    onAuthError: (message: string) => { ok: false; error: string },
): Promise<{ ok: true; user: CurrentUser } | { ok: false; error: string }> {
    return run().then(
        (user) => ({ ok: true, user }) as const,
        (e) => {
            if (e instanceof AuthError) return onAuthError(e.message);
            throw e;
        },
    );
}

const guard: BlogGuard = {
    requireUser: () =>
        toGuardResult(requireUser, (message) => ({ ok: false, error: message })),
    requireOwner: (authorId: string) =>
        toGuardResult(
            () => requireOwner(authorId),
            (message) => ({ ok: false, error: message }),
        ),
};

const actions = createBlogActions({
    db,
    blogTable,
    withAuthor: true,
    guard,
});

export async function addBlog(
    input: BlogPostInput,
): Promise<ActionResult<BlogPost>> {
    const result = await actions.addBlog(input);
    if (result.success) revalidatePath("/blog");
    return result;
}

export async function updateBlog(
    input: BlogPostInput & { id: string },
): Promise<ActionResult<BlogPost>> {
    const result = await actions.updateBlog(input);
    if (result.success) revalidatePath("/blog");
    return result;
}

export async function removeBlog(
    blogId: string,
): Promise<ActionResult<{ id: string }>> {
    const result = await actions.removeBlog(blogId);
    if (result.success) revalidatePath("/blog");
    return result;
}
