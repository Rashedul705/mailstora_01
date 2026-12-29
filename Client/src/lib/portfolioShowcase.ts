export type ShowcaseItem = {
    slug?: string;
    title?: string;
    type?: string;
    esp?: string;
    clientName?: string;
    coverImage?: string;
    tags?: string[];
};

export type ShowcaseGroup = "template" | "klaviyo" | "case" | "other";

const COVER_OVERRIDES: Record<string, string> = {
    "e-commerce-seasonal-promo": "/images/media/cropped/fashion-ecommerce-email-template.webp",
    "klaviyo-abandoned-cart-recovery-flow": "/portfolio/klaviyo/abandoned-cart-recovery-flow/desktop.webp",
    "klaviyo-welcome-series-automation": "/portfolio/klaviyo/welcome-series-automation/desktop.webp",
    "klaviyo-post-purchase-win-back-flow": "/portfolio/klaviyo/post-purchase-win-back-flow/desktop.webp",
    "klaviyo-seasonal-campaign-segmentation": "/portfolio/klaviyo/seasonal-campaign-segmentation/desktop.webp",
};

export function showcaseGroup(item: ShowcaseItem): ShowcaseGroup {
    const type = String(item.type || "").toLowerCase();
    const slug = String(item.slug || "");
    if (type.includes("case study") || slug === "saas-onboarding-sequence") return "case";
    if (type.includes("klaviyo") || slug.startsWith("klaviyo-") || /flow|campaign|segment/.test(slug)) return "klaviyo";
    if (type.includes("email template") || type.includes("template")) return "template";
    return "other";
}

function coverRank(item: ShowcaseItem) {
    const cover = String(item.coverImage || "");
    if (cover.includes("/images/media/portfolio/") || cover.includes("/images/portfolio/hosted/") || cover.includes("email-template")) return 0;
    if (cover.includes("/images/media/cropped/service-")) return 2;
    return 1;
}

export function showcaseCover(item: ShowcaseItem) {
    return (item.slug && COVER_OVERRIDES[item.slug]) || item.coverImage || "";
}

/** Public showcase order: email templates, then Klaviyo projects, then case studies. */
export function orderPortfolioShowcase<T extends ShowcaseItem>(items: T[]): T[] {
    const rank: Record<ShowcaseGroup, number> = { template: 0, other: 1, klaviyo: 2, case: 3 };
    return [...items]
        .map((item) => ({ ...item, coverImage: showcaseCover(item) || item.coverImage }))
        .sort((a, b) => rank[showcaseGroup(a)] - rank[showcaseGroup(b)] || coverRank(a) - coverRank(b) || String(a.title || "").localeCompare(String(b.title || "")));
}

export function showcaseCounts(items: ShowcaseItem[]) {
    return {
        total: items.length,
        emailTemplates: items.filter((item) => showcaseGroup(item) === "template").length,
        klaviyo: items.filter((item) => showcaseGroup(item) === "klaviyo").length,
        caseStudies: items.filter((item) => showcaseGroup(item) === "case").length,
    };
}
