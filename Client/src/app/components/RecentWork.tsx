import fs from "fs";
import path from "path";
import Link from "next/link";
import { hostedMedia } from "@/lib/hostedImages";
import RecentWorkSlider from "./RecentWorkSlider";

type PortfolioItem = {
    _id: string;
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
    const shown = items
        .map((i) => {
            const media = hostedMedia(i.coverImage);
            return { ...i, coverImage: media.src || i.coverImage, imageWidth: media.width || 800, imageHeight: media.height || 1000 };
        })
        .filter((i) => hasImage(i.coverImage) && !String(i.coverImage).includes("/images/media/cropped/service-"))
        .sort((a, b) => Number(Boolean(a.concept)) - Number(Boolean(b.concept)) || Number(b.featuredOnLanding) - Number(a.featuredOnLanding) || (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
        .slice(0, 8);

    if (shown.length === 0) return null;

    return (
        <section className="recent-work" aria-labelledby="recent-work-title">
            <div className="container">
                <header className="recent-work-header">
                    <p className="recent-work-eyebrow">Client work</p>
                    <h2 id="recent-work-title" className="recent-work-title">
                        Emails built for <span>real stores and brands</span>
                    </h2>
                    <p className="recent-work-subtitle">
                        Hand-coded campaign, flow and transactional emails. Each card is a real layout, not a stock mockup.
                    </p>
                </header>

                <RecentWorkSlider items={shown.map((item) => ({
                    _id: item._id,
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
