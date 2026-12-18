import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // bun installs into a single hoisted store at the repo root, and Turbopack
    // resolves workspace packages through it. Pin the root so the production
    // build can find `next` and the `@repo/*` symlinks above the app dir.
    turbopack: {
        root: "../../",
    },
    async redirects() {
        return [
            // The publish editor lives at /publish/[target]/[blogSlug] so one
            // app can serve both blog databases. Old /publish/<slug> links keep
            // working and land on the Kinetous (web) blog, which is where they
            // were written before the second destination existed.
            {
                source: "/publish/:slug",
                destination: "/publish/web/:slug",
                permanent: false,
            },
        ];
    },
    async headers() {
        return [
            {
                source: "/(.*)",
                headers: [
                    {
                        key: "X-Content-Type-Options",
                        value: "nosniff",
                    },
                    {
                        key: "X-Frame-Options",
                        value: "SAMEORIGIN",
                    },
                    {
                        key: "Referrer-Policy",
                        value: "strict-origin-when-cross-origin",
                    },
                ],
            },
        ];
    },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "images.unsplash.com",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "images.pexels.com",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "*.googleusercontent.com",
                port: "",
                pathname: "/**",
            },
        ],
    },
    transpilePackages: [
        "@repo/ui",
        "@repo/db",
        "@repo/auth",
        "@repo/hooks",
    ],
    pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
};

export default nextConfig;
