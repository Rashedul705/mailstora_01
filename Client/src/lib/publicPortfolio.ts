import { CONCEPT_PROJECTS } from "@/lib/conceptPortfolio";
import { CLIENT_PROJECTS, type ClientProject } from "@/lib/clientPortfolio";
import { KLAVIYO_PROJECTS, withKlaviyoPortfolio } from "@/lib/klaviyoPortfolio";

const CONCEPT_SLUGS = new Set(CONCEPT_PROJECTS.map((p) => p.slug));

type PortfolioLike = {
    slug?: string;
    clientName?: string;
    concept?: boolean;
    tags?: string[];
};

/** Studio concepts and items labelled Concept Design stay in admin, not on public pages. */
export function isHiddenConceptItem(item?: PortfolioLike | null) {
    if (!item) return false;
    if (item.concept) return true;
    if (item.slug && CONCEPT_SLUGS.has(item.slug)) return true;
    if (/^concept design$/i.test(String(item.clientName || "").trim())) return true;
    return (item.tags || []).some((tag) => /concept design/i.test(String(tag)));
}

export function publicPortfolioItems<T extends PortfolioLike>(items: T[] = []) {
    return items.filter((item) => Boolean(item.slug) && !isHiddenConceptItem(item));
}

export const PUBLIC_CLIENT_PROJECTS: ClientProject[] = [
    ...(KLAVIYO_PROJECTS as unknown as ClientProject[]),
    ...CLIENT_PROJECTS.filter((item) => !isHiddenConceptItem(item)),
];

export { withKlaviyoPortfolio };
