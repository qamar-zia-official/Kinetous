import type { Metadata } from "next";
import { DEFAULT_DESCRIPTION } from "@/lib/seo-config";

export const metadata: Metadata = {
    title: "Blog",
    description: DEFAULT_DESCRIPTION,
    alternates: { canonical: "/blog" },
};

export default function Layout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <main className="max-w-300 m-auto">
            <div className="m-auto flex flex-col justify-center items-center">
                {children}
            </div>
        </main>
    );
}
