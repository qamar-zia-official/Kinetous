"use server";

import { createBlogQueries } from "@repo/blog-core/queries";
import { db } from "../index";
import { blogTable } from "../schemas/schema";

const queries = createBlogQueries({ db, blogTable });

export async function getBlogs(
    page: number,
    limit: number,
): Promise<
    Awaited<ReturnType<typeof queries.getBlogs>>
> {
    return queries.getBlogs(page, limit);
}
