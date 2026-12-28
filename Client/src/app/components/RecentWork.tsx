import fs from "fs";
import path from "path";
import Link from "next/link";
import { hostedMedia } from "@/lib/hostedImages";
import { orderPortfolioShowcase, showcaseGroup } from "@/lib/portfolioShowcase";
import { canonicalPortfolioSlug } from "@/lib/portfolioSlug";
import RecentWorkSlider from "./RecentWorkSlider";

type PortfolioItem = {
    _id?: string;
    title: string;
    slug: string;
    type?: string;
    esp?: string;
    industry?: string;
    coverImage?: string;
    featuredOnLanding?: boolean;
    sortOrder?: number;
    concept?: boolean;
};

// Local cover images that are missing from /public would render as broken tiles, so skip them.
function hasImage(src?: string) {
    if (!src) return false;
    if (/^https?:\/\//.test(src)) return true;
    return fs.existsSync(path.join(process.cwd(), "public", src));
}

export default function RecentWork({ items = [] }: { items?: PortfolioItem[] }) {
    const shown = orderPortfolioShowcase(items
        .map((i) => {
            const media = hostedMedia(i.coverImage);
            return { ...i, slug: canonicalPortfolioSlug(i.slug), coverImage: media.src || i.coverImage, imageWidth: media.width || 800, imageHeight: media.height || 1000 };
        })
        .sort((a, b) => Number(Boolean(a.concept)) - Number(Boolean(b.concept))))
        .filter((i) => hasImage(i.coverImage));
    const ordered = shown;
    const templates = ordered.filter((item) => showcaseGroup(item) === "template").slice(0, 4);
    const klaviyo = ordered.filter((item) => showcaseGroup(item) === "klaviyo").slice(0, 3);
    const cases = ordered.filter((item) => showcaseGroup(item) === "case").slice(0, 1);
    const picked = [...templates, ...klaviyo, ...cases].slice(0, 8);

    if (picked.length === 0) return null;

    return (
        <section className="recent-work" aria-labelledby="recent-work-title">
            <div className="container">
                <header className="recent-work-header">
                    <p className="recent-work-eyebrow">Client work</p>
                    <h2 id="recent-work-title" className="recent-work-title">
                        Email templates, <span>then Klaviyo projects</span>
                    </h2>
                    <p className="recent-work-subtitle">
                        Hand-coded HTML email templates first, then Klaviyo flows and campaigns, then client case studies.
                    </p>
                </header>

                <RecentWorkSlider items={picked.map((item) => ({
                    _id: item._id || item.slug,
                    title: item.title,
                    slug: item.slug,
                    industry: item.industry,
                    esp: item.esp,
                    coverImage: item.coverImage || "",
                    imageWidth: item.imageWidth,
                    imageHeight: item.imageHeight,
                    concept: item.concept,
                }))} />

                <div className="recent-work-more">
                    <Link href="/portfolio/" className="recent-work-btn">
                        View the portfolio
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}
