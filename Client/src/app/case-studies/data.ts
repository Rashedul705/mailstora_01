import { hostedSrc, rewriteHostedText } from "@/lib/hostedImages";
import { LOCAL_CASE_STUDIES } from "@/lib/localCaseStudies";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

export type CaseStudyItem = {
    _id: string;
    slug: string;
    title: string;
    clientName: string;
    type?: string;
    esp?: string;
    industry?: string;
    year?: string;
    coverImage?: string;
    shortDescription?: string;
    fullDescription?: string;
    whatWasIncluded?: string;
    compatibility?: string[];
    tags?: string[];
    updatedAt?: string;
    createdAt?: string;
    portfolioSlug?: string;
    relatedLinks?: { href: string; label: string }[];
    caseStudy: {
        enabled: boolean;
        headline?: string;
        seoTitle?: string;
        seoDescription?: string;
        summary?: string;
        overview?: string;
        challenge?: string;
        solution?: string;
        approach?: string;
        results?: string;
        duration?: string;
        testimonialQuote?: string;
        testimonialAuthor?: string;
        testimonialRole?: string;
    };
};

// Case studies live in their own collection (/api/case-studies). The pages read them in this nested shape.
type CaseStudyDoc = Omit<CaseStudyItem, "caseStudy"> & Omit<CaseStudyItem["caseStudy"], "enabled"> & { portfolioSlug?: string };

const toItem = (d: CaseStudyDoc): CaseStudyItem => ({
    _id: d._id, slug: d.slug, title: d.title, clientName: d.clientName, type: d.type, esp: d.esp, industry: d.industry,
    year: d.year, coverImage: hostedSrc(d.coverImage) || d.coverImage, whatWasIncluded: d.whatWasIncluded ? rewriteHostedText(d.whatWasIncluded) : d.whatWasIncluded, compatibility: d.compatibility, tags: d.tags,
    updatedAt: d.updatedAt, createdAt: d.createdAt, portfolioSlug: d.portfolioSlug,
    caseStudy: {
        enabled: true, headline: d.headline, seoTitle: d.seoTitle, seoDescription: d.seoDescription, summary: d.summary ? rewriteHostedText(d.summary) : d.summary,
        overview: d.overview, challenge: d.challenge, solution: d.solution, approach: d.approach, results: d.results ? rewriteHostedText(d.results) : d.results, duration: d.duration,
        testimonialQuote: d.testimonialQuote, testimonialAuthor: d.testimonialAuthor, testimonialRole: d.testimonialRole,
    },
});

function mergeLocalCaseStudies(apiItems: CaseStudyItem[]): CaseStudyItem[] {
    const bySlug = new Map(apiItems.map((item) => [item.slug, item]));
    for (const local of LOCAL_CASE_STUDIES) bySlug.set(local.slug, local);
    const localFirst = LOCAL_CASE_STUDIES.map((item) => bySlug.get(item.slug)!);
    const rest = apiItems.filter((item) => !LOCAL_CASE_STUDIES.some((local) => local.slug === item.slug));
    return [...localFirst, ...rest];
}

export async function getCaseStudies(): Promise<CaseStudyItem[]> {
    try {
        const res = await fetch(`${API}/api/case-studies`, { next: { revalidate: 3600 } });
        const apiItems = res.ok ? ((await res.json()) as CaseStudyDoc[]).map(toItem) : [];
        return mergeLocalCaseStudies(apiItems);
    } catch {
        return mergeLocalCaseStudies([]);
    }
}

export async function getCaseStudy(slug: string): Promise<CaseStudyItem | null> {
    const all = await getCaseStudies();
    return all.find((c) => c.slug === slug) || null;
}

/** The case study written about a portfolio project, if there is one */
export async function getCaseStudyForProject(portfolioSlug: string): Promise<CaseStudyItem | null> {
    const all = await getCaseStudies();
    return all.find((c) => c.portfolioSlug === portfolioSlug) || null;
}

/** "38% | Open rate" lines into { value, label } pairs */
export const parseResults = (s = "") =>
    s.split("\n").map((l) => l.split("|").map((x) => x.trim())).filter(([v, l]) => v && l).map(([value, label]) => ({ value, label }));

export const lines = (s = "") => s.split("\n").map((l) => l.trim()).filter(Boolean);

export const headlineOf = (c: CaseStudyItem) => c.caseStudy.headline || `${c.clientName}: ${c.title}`;
