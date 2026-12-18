"use server";

import { db } from "@repo/portfolio-db/index";
import { blogTable } from "@repo/portfolio-db/schemas/schema";
import { createBlogActions } from "@repo/blog-core/actions";
import type { BlogPost, BlogPostInput } from "@repo/blog-core/types";
import type { ActionResult } from "@repo/blog-core/result";

/**
 * Write actions for the portfolio blog database.
 *
 * The portfolio blog is not user-backed — there are no accounts on that
 * database, so no auth guard is passed and `authorId` doesn't exist there.
 * The shared core validates the same schema, generates the slug fallback and
 * returns the same result shape as the user-backed actions above.
 */
const actions = createBlogActions({ db, blogTable });

export async function addPortfolioBlog(
    input: BlogPostInput,
): Promise<ActionResult<BlogPost>> {
    return actions.addBlog(input);
}

export async function updatePortfolioBlog(
    input: BlogPostInput & { id: string },
): Promise<ActionResult<BlogPost>> {
    return actions.updateBlog(input);
}

export async function removePortfolioBlog(
    blogId: string,
): Promise<ActionResult<{ id: string }>> {
    return actions.removeBlog(blogId);
}
