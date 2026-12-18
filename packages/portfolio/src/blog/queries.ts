"use server";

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
