import { AEO_GUIDES, aeoGuideBySlug, type AeoGuide } from "./aeoGuides";
import { BOFU_GUIDES } from "./bofuGuides";
import { BUYER_GUIDES, buyerGuideBySlug } from "./buyerGuides";
import { isPublicBlogSlug, prepareBlogPost } from "./blogSeo";
import { faqFromHtml, type FaqItem } from "./blogFaq";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

export type BlogPost = {
    _id?: string;
    title: string;
    slug: string;
    excerpt?: string;
    content?: string;
    coverImage?: string;
    category?: string;
    tags?: string[];
    author?: { name?: string };
    publishedAt?: string;
    updatedAt?: string;
    metaTitle?: string;
    metaDescription?: string;
    canonical?: string;
    ogImage?: string;
    faqItems?: FaqItem[];
    relatedSlugs?: string[];
    readingTime?: number;
    views?: number;
};

/**
 * Built-in guides kept as a fallback for slugs that are not in the database yet.
 * After Import built-in guides has copied every slug into MongoDB, these files
 * (aeoGuides.ts, bofuGuides.ts, buyerGuides.ts) can be deleted.
 */
const LOCAL_GUIDES: AeoGuide[] = [...AEO_GUIDES, ...BOFU_GUIDES, ...BUYER_GUIDES];

function asPost(guide: AeoGuide): BlogPost {
    return {
        ...guide,
        canonical: `https://mailstora.com/blog/${guide.slug}/`,
        ogImage: guide.coverImage,
        faqItems: faqFromHtml(guide.content),
    };
}

function mergeGuides(posts: BlogPost[]): BlogPost[] {
    const seen = new Set(posts.map((p) => p.slug));
    const extra = LOCAL_GUIDES.filter((g) => !seen.has(g.slug)).map(asPost);
    // Database posts win. Hardcoded guides fill in only for slugs not yet imported.
    return [...posts, ...extra]
        .filter((p) => isPublicBlogSlug(p.slug))
        .map((p) => prepareBlogPost(p))
        .sort((a, b) => new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime());
}

async function getJSON(path: string) {
    try {
        const res = await fetch(`${API_BASE}${path}`, { next: { revalidate: 3600, tags: ["blog"] } });
        return res.ok ? await res.json() : null;
    } catch {
        return null;
    }
}

/** Every published post, paging through the API so older guides are not dropped. */
export async function fetchAllBlogPosts(): Promise<BlogPost[]> {
    const first = await getJSON("/api/blog?page=1&limit=100");
    const posts: BlogPost[] = Array.isArray(first?.posts) ? first.posts : [];
    const totalPages = Math.max(1, Number(first?.totalPages) || 1);
    for (let page = 2; page <= totalPages && page <= 20; page++) {
        const next = await getJSON(`/api/blog?page=${page}&limit=100`);
        if (Array.isArray(next?.posts)) posts.push(...next.posts);
    }
    const unique = new Map<string, BlogPost>();
    for (const post of posts) {
        if (post?.slug && !unique.has(post.slug)) unique.set(post.slug, post);
    }
    return mergeGuides([...unique.values()]);
}

export async function fetchBlogPost(slug: string): Promise<BlogPost | null> {
    if (!isPublicBlogSlug(slug)) return null;
    const live = await getJSON(`/api/blog/${slug}`);
    if (live?.slug) return prepareBlogPost(live as BlogPost);
    const local = aeoGuideBySlug(slug) || BOFU_GUIDES.find((g) => g.slug === slug) || buyerGuideBySlug(slug) || null;
    return local ? prepareBlogPost(asPost(local)) : null;
}

export function escapeXml(value: string) {
    return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

export const LOCAL_GUIDE_SLUGS = LOCAL_GUIDES.map((g) => g.slug);
export const LOCAL_GUIDES_FOR_IMPORT = LOCAL_GUIDES;
