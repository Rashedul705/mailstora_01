import type { Metadata } from "next";
import { headers } from "next/headers";

// Reads per-page SEO set in Admin › SEO › Pages and merges it over a page's built-in metadata.

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

export const OG_IMAGE = {
    url: "https://mailstora.com/images/og/mailstora-og.jpg",
    width: 1200,
    height: 630,
    alt: "MailStora: Klaviyo flows, campaigns and ecommerce email revenue",
};

export type SeoEntry = {
    path: string;
    title?: string;
    description?: string;
    focusKeyword?: string;
    keywords?: string;
    canonical?: string;
    noindex?: boolean;
    nofollow?: boolean;
    noarchive?: boolean;
    nosnippet?: boolean;
    noimageindex?: boolean;
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: string;
    twitterTitle?: string;
    twitterDescription?: string;
    schema?: string;
};

export type SeoSettings = {
    webmaster?: Record<string, string>;
    analytics?: Record<string, string>;
    defaultOgImage?: string;
    twitterHandle?: string;
    organization?: Record<string, string | string[]>;
};

/** Current request path, set by src/proxy.ts. */
export async function currentPath(): Promise<string> {
    try {
        const h = await headers();
        return h.get("x-pathname") || "/";
    } catch {
        return "/";
    }
}

export async function getSeoEntry(path: string): Promise<SeoEntry | null> {
    try {
        const res = await fetch(`${API}/api/seo/entry?path=${encodeURIComponent(path)}`, { next: { revalidate: 3600 } });
        return res.ok ? await res.json() : null;
    } catch {
        return null;
    }
}

export async function getSeoSettings(): Promise<SeoSettings> {
    try {
        const res = await fetch(`${API}/api/seo/settings`, { next: { revalidate: 3600 } });
        return res.ok ? await res.json() : {};
    } catch {
        return {};
    }
}

function pathFromCanonical(base: Metadata): string | undefined {
    const canonical = base.alternates?.canonical;
    if (typeof canonical !== "string") return undefined;
    try {
        return new URL(canonical).pathname || "/";
    } catch {
        return undefined;
    }
}

const REAL_OG = /\/images\/og\/mailstora-og\.jpg$|\/opengraph-image(?:\.jpg)?$|\/portfolio\/concept\/[^/]+\/og\.jpg$/;

function absoluteUrl(src: string) {
    return src.startsWith("http") ? src : `https://mailstora.com${src.startsWith("/") ? src : `/${src}`}`;
}

/** Only files that are actually 1200×630 may advertise that size. Anything else uses the site share image. */
function ogImages(img: unknown): typeof OG_IMAGE[] {
    if (!img) return [OG_IMAGE];
    if (typeof img === "string") {
        const url = absoluteUrl(img);
        return REAL_OG.test(url) ? [{ ...OG_IMAGE, url }] : [OG_IMAGE];
    }
    if (Array.isArray(img)) {
        const sized = img.flatMap((item) => {
            if (!item) return [];
            if (typeof item === "string") return ogImages(item);
            if (typeof item === "object" && item && "url" in item) {
                const url = absoluteUrl(String((item as { url: string }).url));
                const width = Number((item as { width?: number }).width);
                const height = Number((item as { height?: number }).height);
                if (REAL_OG.test(url) || (width === 1200 && height === 630 && /\/og\.(jpg|png|webp)$/.test(url))) {
                    return [{ ...OG_IMAGE, url, alt: (item as { alt?: string }).alt || OG_IMAGE.alt }];
                }
            }
            return [];
        });
        return sized.length ? sized : [OG_IMAGE];
    }
    return [OG_IMAGE];
}

/** Merge admin overrides over a page's built-in metadata. Empty admin fields keep the built-in value. */
export async function withSeo(base: Metadata, path?: string): Promise<Metadata> {
    // Prefer an explicit path or the page canonical. Reading request headers here forces every page to be dynamic.
    const p = path || pathFromCanonical(base) || "/";
    const [e, s] = await Promise.all([getSeoEntry(p), getSeoSettings()]);
    const baseOg = (base.openGraph || {}) as Record<string, unknown>;
    // Prefer a verified 1200×630 share image. Admin defaults that point at square crops are ignored.
    const ogImage = ogImages(e?.ogImage || (baseOg.images as unknown) || OG_IMAGE);

    const title = e?.title || base.title;
    const description = e?.description || base.description;
    const hasRobots = e && (e.noindex || e.nofollow || e.noarchive || e.nosnippet || e.noimageindex);

    return {
        ...base,
        title,
        description,
        ...(e?.keywords ? { keywords: e.keywords.split(",").map((k) => k.trim()).filter(Boolean) } : {}),
        alternates: { ...(base.alternates || {}), canonical: e?.canonical || base.alternates?.canonical || `https://mailstora.com${p}` },
        ...(hasRobots
            ? {
                  robots: {
                      index: !e!.noindex,
                      follow: !e!.nofollow,
                      noarchive: e!.noarchive || undefined,
                      nosnippet: e!.nosnippet || undefined,
                      noimageindex: e!.noimageindex || undefined,
                  },
              }
            : {}),
        openGraph: {
            ...baseOg,
            type: (baseOg.type as "website" | "article") || "website",
            siteName: "MailStora",
            locale: "en_US",
            url: `https://mailstora.com${p}`,
            title: e?.ogTitle || (baseOg.title as string) || (title as string),
            description: e?.ogDescription || (baseOg.description as string) || (description as string),
            images: ogImage,
        },
        twitter: {
            card: "summary_large_image",
            title: e?.twitterTitle || e?.ogTitle || (title as string),
            description: e?.twitterDescription || e?.ogDescription || (description as string),
            ...(s.twitterHandle ? { site: s.twitterHandle } : {}),
            images: ogImage.map((image) => image.url),
        },
    };
}
