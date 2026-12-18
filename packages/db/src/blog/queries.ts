"use server";

import { desc, eq } from "drizzle-orm";
import { createBlogQueries } from "@repo/blog-core/queries";
import { db } from "../index";
import { blogTable } from "../schemas/schema";

const queries = createBlogQueries({ db, blogTable });

export async function getPublishedPosts({
    page = 1,
    tag,
}: {
    page?: number;
    tag?: string | null;
}) {
    return queries.getPublishedPosts({ page, tag });
}

export async function getAllTags(): Promise<string[]> {
    return queries.getAllTags();
}

export async function getAllPublishedPosts() {
    return queries.getAllPublishedPosts();
}

// Author-specific listing only exists on the user-backed (web) blog.
export async function getPostsByAuthor(authorId: string) {
    return db
        .select()
        .from(blogTable)
        .where(eq(blogTable.authorId, authorId))
        .orderBy(desc(blogTable.updatedAt));
}
