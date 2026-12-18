"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import "highlight.js/styles/github-dark.css";
import { CldImage, CldUploadButton } from "next-cloudinary";
import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { EditIcon } from "lucide-react";

import type { BlogPostInput } from "@repo/blog-core/types";
import {
    articleMetaDefaults,
    type BlogMetaValues,
} from "./article-meta-schema";
import { toBlogPayload } from "./to-blog-insert";
import { EDITOR_DEFAULT_CONTENT } from "./constants";
import { useCommandPaletteShortcut } from "./use-command-palette-shortcut";
import { ArticleMetaForm } from "./article-meta-form";
import { EditorFooter } from "./editor-footer";
import Toolbar from "./components/toolbar";
import CommandPallete from "./components/command-pallete";

import {
    editorExtensions,
    editorProseClassName,
} from "@repo/ui/lib/editor-extensions";
import type { JSONContent } from "@tiptap/react";
import type { BlogEditorProps } from "./types";

function parseBody(body: string | null): JSONContent {
    if (!body) return { type: "doc", content: [] };
    try {
        return JSON.parse(body) as JSONContent;
    } catch {
        return { type: "doc", content: [] };
    }
}

type PostRef = { target: string; id: string } | null;

const FORM_FIELDS = [
    "title",
    "slug",
    "excerpt",
    "metaTitle",
    "metaDescription",
    "coverImage",
    "visible",
    "featured",
    "status",
    "tags",
    "canonicalUrls",
] as const;

function metaFromRow(row: Record<string, unknown>): BlogMetaValues {
    const values = { ...articleMetaDefaults };
    for (const field of FORM_FIELDS) {
        if (row[field] !== undefined && row[field] !== null) {
            (values as Record<string, unknown>)[field] = row[field];
        }
    }
    return values as BlogMetaValues;
}

export default function BlogEditor({
    blogSlug,
    target: initialTarget,
    targets,
    blogApis,
    viewerId = null,
    ownershipGate = false,
    basePath = "/publish",
}: BlogEditorProps) {
    const slugParam = blogSlug;

    const [cmdOpen, setCmdOpen] = useState(false);
    useCommandPaletteShortcut(setCmdOpen);

    const [activeTarget, setActiveTarget] = useState(initialTarget);
    const [targetNotice, setTargetNotice] = useState<string | null>(null);

    const [coverImageFile, setCoverImageFile] = useState<string | null>(null);
    const [meta, setMeta] = useState<BlogMetaValues>(articleMetaDefaults);
    const [body, setBody] = useState<JSONContent | null>(null);
    const [isValid, setIsValid] = useState<boolean>(false);

    const [postId, setPostId] = useState<PostRef>(null);
    const [loadedAuthorId, setLoadedAuthorId] = useState<string | null>(null);
    const [slug, setSlug] = useState<string | null>(null);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [saveError, setSaveError] = useState<string | null>(null);
    const [saveStatus, setSaveStatus] = useState<"idle" | "saved">("idle");
    const [isSaving, startSaving] = useTransition();

    // UI-level ownership gate. This is *not* the security boundary — that's
    // the requireOwner() check inside the user-backed actions, which runs
    // regardless of what this page does. This is purely so someone who opens
    // another author's post (e.g. by guessing/sharing a /publish/<slug> URL)
    // sees a clear "not yours" message and a disabled editor instead of
    // typing into a form that will silently reject on save.
    const isForeignPost =
        ownershipGate &&
        postId !== null &&
        (viewerId === null ||
            (loadedAuthorId !== null && loadedAuthorId !== viewerId));

    useEffect(() => {
        async function get() {
            if (!slugParam || slugParam === "new") return;
            const api = blogApis[initialTarget];
            if (!api) {
                setLoadError("Unknown destination");
                return;
            }
            const result = await api.getBlog(slugParam);
            if (!result.success || !result.data) {
                setLoadError(
                    result.success ? "Blog not found" : result.error,
                );
                return;
            }

            const row = result.data as unknown as Record<string, unknown>;
            setMeta(metaFromRow(row));
            setIsValid(true);
            setCoverImageFile(String(row.coverImage ?? ""));
            setBody(parseBody((row.body as string) ?? null));
            setSlug(String(row.slug ?? slugParam));
            setPostId({ target: initialTarget, id: String(row.id) });
            setLoadedAuthorId(
                row.authorId ? String(row.authorId) : null,
            );
        }
        get();
        // The API object is stable per route; only the slug decides the load.
    }, [slugParam, initialTarget]);

    const editor = useEditor({
        immediatelyRender: true,
        onUpdate: ({ editor: current }) => {
            setBody(current.getJSON());
        },
        content: body ?? EDITOR_DEFAULT_CONTENT,
        extensions: editorExtensions,
        editorProps: {
            attributes: {
                spellcheck: "true",
                autocorrect: "on",
                autocapitalize: "sentences",
                autocomplete: "on",
                class: editorProseClassName,
            },
        },
    });

    // useEditor's `content` option only applies on first mount — it won't pick
    // up the fetched content once it arrives asynchronously from getBlog().
    // This pushes the fetched content into the editor once it's available.
    useEffect(() => {
        if (editor && body) {
            editor.commands.setContent(body);
        }
        // Only re-run when the loaded post id changes, not on every keystroke.
    }, [editor, postId?.id]);

    const router = useRouter();

    const currentApi = blogApis[activeTarget];
    const currentTarget = targets.find((t) => t.id === activeTarget);

    // Switching destination swaps the database the article is written to.
    // Content stays in the editor; if it was loaded from (or already saved to)
    // another database, saving now creates a copy there instead of updating.
    function switchTarget(next: string) {
        if (next === activeTarget) return;
        setActiveTarget(next);
        const from = targets.find((t) => t.id === activeTarget);
        const to = targets.find((t) => t.id === next);
        if (postId && postId.target === activeTarget) {
            setTargetNotice(
                `This article lives in the ${from?.label ?? from} database — saving to ${to?.label ?? to} will create a new article there.`,
            );
        } else {
            setTargetNotice(null);
        }
    }

    const save = (status: "publish" | "draft") => {
        if (!currentApi) return;
        setSaveError(null);
        setSaveStatus("idle");

        const payload: BlogPostInput = toBlogPayload(
            meta,
            JSON.stringify(editor?.getJSON() ?? body ?? { type: "doc" }),
            status === "publish" ? "published" : "draft",
        );
        payload.coverImage = coverImageFile ?? "";

        startSaving(async () => {
            const isUpdate = postId !== null && postId.target === activeTarget;
            const result = isUpdate
                ? await currentApi.updateBlog({ ...payload, id: postId.id })
                : await currentApi.addBlog(payload);

            if (!result.success) {
                setSaveError(result.error);
                return;
            }

            if (!slug) setSlug(result.data.slug);
            setPostId({ target: activeTarget, id: result.data.id });
            setSaveStatus("saved");
            setTargetNotice(null);
            router.push(`${basePath}/${activeTarget}/${result.data.slug}`);
        });
    };

    const canSave = isValid && !isSaving && !isForeignPost;

    if (!editor) return null;

    return (
        <section className="flex flex-col  pt-24 overflow-hidden rounded-3xl border border-border bg-background shadow-2xl w-full">
            <CommandPallete
                editor={editor}
                open={cmdOpen}
                setOpen={setCmdOpen}
                save={save}
                canSave={canSave}
                isSaving={isSaving}
                slug={slug}
            />

            <header className="flex  z-50 h-14 fixed top-16 items-center justify-center px-6 left-0 right-0 bg-none">
                <Toolbar
                    save={save}
                    editor={editor}
                    canSave={canSave}
                    isSaving={isSaving}
                />
            </header>

            {(isSaving || saveStatus === "saved" || saveError || loadError || targetNotice) && (
                <div className="mx-auto max-w-6xl w-full px-6 pt-4 text-sm">
                    {isSaving && (
                        <span className="text-muted-foreground">Saving…</span>
                    )}
                    {!isSaving && loadError && (
                        <span className="text-destructive">
                            Failed to load: {loadError}
                        </span>
                    )}
                    {!isSaving && saveError && (
                        <span className="text-destructive">
                            Failed to save: {saveError}
                        </span>
                    )}
                    {!isSaving && !saveError && saveStatus === "saved" && (
                        <span className="text-emerald-500">
                            Saved to {currentTarget?.label ?? activeTarget}
                            {slug ? ` (slug: ${slug})` : ""}
                        </span>
                    )}
                    {!isSaving && !saveError && targetNotice && (
                        <span className="text-muted-foreground">
                            {targetNotice}
                        </span>
                    )}
                </div>
            )}

            {isForeignPost && (
                <div className="mx-auto max-w-6xl w-full px-6 pt-4">
                    <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                        {viewerId === null
                            ? "This post belongs to a signed-in author — sign in with the right account to edit or save changes to it."
                            : "This post was written by someone else — you can read it here but can't edit or save changes to it."}
                    </div>
                </div>
            )}

            <div className="mx-auto max-w-6xl w-full px-6">
                {/* Destination toggle: which database the article is stored in. */}
                <div className="flex flex-wrap items-center gap-3 pt-4">
                    <span className="text-xs uppercase tracking-wide text-muted-foreground">
                        Destination
                    </span>
                    <div
                        role="radiogroup"
                        aria-label="Article destination database"
                        className="flex rounded-full border border-border bg-muted/40 p-1"
                    >
                        {targets.map((t) => (
                            <button
                                key={t.id}
                                type="button"
                                role="radio"
                                aria-checked={t.id === activeTarget}
                                onClick={() => switchTarget(t.id)}
                                className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                                    t.id === activeTarget
                                        ? "bg-primary text-primary-foreground"
                                        : "text-muted-foreground hover:text-foreground"
                                }`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div
                className="border-ll
      b border-border bg-muted/20"
            >
                <div className="mx-auto max-w-6xl p-6">
                    {coverImageFile ? (
                        <div className="flex relative justify-center items-center w-fit mx-auto">
                            <CldUploadButton
                                className="mx-auto my-2 bg-primary text-primary-foreground hover:bg-primary/80 p-2 px-4 rounded-2xl absolute top-0 right-4 flex justify-center items-center gap-2"
                                uploadPreset={
                                    process.env
                                        .NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET!
                                }
                                options={{
                                    cloudName:
                                        process.env
                                            .NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME!,
                                    publicId:
                                        JSON.parse(coverImageFile).public_id,
                                }}
                                onSuccess={(result) => {
                                    if (
                                        result.info &&
                                        typeof result.info !== "string"
                                    ) {
                                        setCoverImageFile(
                                            JSON.stringify(result.info),
                                        );
                                        setMeta((prev) => ({
                                            ...prev,
                                            coverImage: JSON.stringify(
                                                result.info,
                                            ),
                                        }));
                                    }
                                }}
                                onQueuesEnd={(result, { widget }) => {
                                    widget.close();
                                }}
                            >
                                <EditIcon /> Change Image
                            </CldUploadButton>
                            <CldImage
                                src={JSON.parse(coverImageFile).public_id}
                                alt={meta.title}
                                width={1200}
                                height={630}
                                className="aspect-video rounded-2xl border border-zinc-800 object-cover object-top max-w-6xl"
                            />
                        </div>
                    ) : (
                        <div className="w-full flex justify-center items-center">
                            <CldUploadButton
                                className="mx-auto my-2 bg-primary text-primary-foreground hover:bg-primary/80 p-2 px-4 rounded-2xl"
                                uploadPreset={
                                    process.env
                                        .NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET!
                                }
                                options={{
                                    cloudName:
                                        process.env
                                            .NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME!,
                                    theme: "minimal",
                                }}
                                onSuccess={(result) => {
                                    if (
                                        result.info &&
                                        typeof result.info !== "string"
                                    ) {
                                        setCoverImageFile(
                                            JSON.stringify(result.info),
                                        );
                                    }
                                }}
                                onQueuesEnd={(result, { widget }) => {
                                    widget.close();
                                }}
                            >
                                Upload Image
                            </CldUploadButton>
                        </div>
                    )}
                    <ArticleMetaForm
                        key={`${activeTarget}:${slug ?? "new"}`}
                        defaultValues={meta}
                        onChange={(values, valid) => {
                            setMeta(values);
                            setIsValid(valid);
                        }}
                    />
                </div>
            </div>

            <div className="flex-1">
                <div className="mx-auto w-full min-h-screen max-w-195 px-4 py-10 sm:px-8 sm:py-16 lg:px-12">
                    <EditorContent editor={editor} />
                </div>
            </div>

            <EditorFooter editor={editor} />
        </section>
    );
}
