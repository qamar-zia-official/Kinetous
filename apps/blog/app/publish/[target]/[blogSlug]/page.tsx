import { notFound } from "next/navigation";
import BlogEditor from "@repo/blog-editor/blog-editor";
import { getCurrentUser } from "@repo/auth/guard";
import { blogTargets, isBlogTargetId } from "@/lib/blog-targets";

/**
 * The shared publish editor, mounted per destination.
 *
 * `/publish/[target]/[blogSlug]` — the target segment picks the module that
 * owns the database for this session (see lib/blog-targets.ts): `web` loads
 * the user-backed Kinetous blog module, `portfolio` the user-less portfolio
 * module. The editor itself (`@repo/blog-editor`) is shared; it receives every
 * target's bound server actions so the destination toggle can switch which
 * database the article is stored in without a reload.
 */

export default async function PublishPage({
  params,
}: {
  params: Promise<{ target: string; blogSlug: string }>;
}) {
  const { target, blogSlug } = await params;
  if (!isBlogTargetId(target)) notFound();

  const mod = blogTargets[target];
  const user = mod.requiresUser ? await getCurrentUser() : null;

  return (
    <BlogEditor
      blogSlug={blogSlug}
      target={target}
      targets={Object.values(blogTargets).map(({ id, label, description }) => ({
        id,
        label,
        description,
      }))}
      blogApis={Object.fromEntries(
        Object.entries(blogTargets).map(([id, t]) => [id, t.api]),
      )}
      viewerId={user?.id ?? null}
      ownershipGate={mod.requiresUser}
    />
  );
}
