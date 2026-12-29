import { getCaseStudyForProject } from "../../case-studies/data";
import { templateMeta } from "@/lib/seoTemplate";
import { withSeo } from "@/lib/seo";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Breadcrumb from "../../components/Breadcrumb";
import MidCTA from "../../components/MidCTA";
import { itemTopics } from "@/lib/portfolioTopics";
import { hostedSrc, rewriteHostedText } from "@/lib/hostedImages";
import { getClientProject } from "@/lib/clientPortfolio";
import { getKlaviyoProject } from "@/lib/klaviyoPortfolio";
import { PUBLIC_CLIENT_PROJECTS, isHiddenConceptItem, publicPortfolioItems, withKlaviyoPortfolio } from "@/lib/publicPortfolio";
import { PORTFOLIO_SLUG_ALIASES, canonicalPortfolioSlug, portfolioDisplayTitle } from "@/lib/portfolioSlug";
import { applyPortfolioSeo, PORTFOLIO_SEO } from "@/lib/portfolioSeo";
import PreviewTabs from "./PreviewTabs";
import "./project.css";
import HomeLink from "../../components/HomeLink";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

export const revalidate = 3600;

export async function generateStaticParams() {
    try {
        const res = await fetch(`${API_BASE}/api/portfolio?limit=200`, { next: { revalidate: 3600 } });
        const items: { slug?: string }[] = res.ok ? (await res.json()).items || [] : [];
        const slugs = [...new Set([
            ...PUBLIC_CLIENT_PROJECTS.map((p) => p.slug),
            ...publicPortfolioItems(items).map((i) => canonicalPortfolioSlug(i.slug || "")).filter(Boolean),
        ])];
        return slugs.map((slug) => ({ slug }));
    } catch {
        return PUBLIC_CLIENT_PROJECTS.map((p) => ({ slug: p.slug }));
    }
}
const SITE = "https://mailstora.com";

type Item = {
    _id: string;
    slug: string;
    title: string;
    clientName: string;
    type?: string;
    esp?: string;
    industry?: string;
    year?: string;
    shortDescription?: string;
    metaTitle?: string;
    metaDescription?: string;
    fullDescription?: string;
    whatWasIncluded?: string;
    coverImage?: string;
    fullTemplateFile?: string;
    desktopImages?: string[];
    mobileImages?: string[];
    angleViews?: { label?: string; imageUrl?: string }[];
    compatibility?: string[];
    tags?: string[];
    results?: { openRate?: string; clickRate?: string; deliveryTime?: string; customMetric?: string };
    caseStudy?: { enabled?: boolean };
    concept?: boolean;
    liveHtml?: string;
    ogImage?: string;
    desktopSize?: { width: number; height: number };
    mobileSize?: { width: number; height: number };
};

async function getPortfolioItem(slug: string): Promise<Item | null> {
    const lookup = PORTFOLIO_SLUG_ALIASES[slug] || slug;
    const local = (getKlaviyoProject(lookup) || getKlaviyoProject(slug) || getClientProject(lookup) || getClientProject(slug)) as (Item & { desktopImages?: string[]; mobileImages?: string[] }) | undefined;
    if (isHiddenConceptItem({ slug }) || isHiddenConceptItem({ slug: lookup }) || isHiddenConceptItem(local)) return null;
    try {
        const res = await fetch(`${API_BASE}/api/portfolio/${lookup}`, { next: { revalidate: 3600 } });
        if (!res.ok) return local ? applyPortfolioSeo({ ...local, desktopImages: local.desktopImages || [], mobileImages: local.mobileImages || [] }) : null;
        const item: Item = await res.json();
        if (local) {
            item.desktopImages = item.desktopImages?.length ? item.desktopImages : local.desktopImages;
            item.mobileImages = item.mobileImages?.length ? item.mobileImages : local.mobileImages;
            item.liveHtml = item.liveHtml || local.liveHtml;
            item.fullTemplateFile = item.fullTemplateFile || local.fullTemplateFile;
            item.angleViews = item.angleViews?.length ? item.angleViews : local.angleViews;
            item.ogImage = item.ogImage || local.ogImage;
        }
        item.slug = canonicalPortfolioSlug(item.slug || lookup);
        item.title = portfolioDisplayTitle(item.title);
        if (item.metaTitle) item.metaTitle = portfolioDisplayTitle(item.metaTitle);
        item.coverImage = hostedSrc(item.coverImage) || item.coverImage;
        item.desktopImages = item.desktopImages?.map((u) => hostedSrc(u) || u);
        item.mobileImages = item.mobileImages?.map((u) => hostedSrc(u) || u);
        item.fullTemplateFile = hostedSrc(item.fullTemplateFile) || item.fullTemplateFile;
        item.angleViews = item.angleViews?.map((a) => ({ ...a, imageUrl: hostedSrc(a.imageUrl) || a.imageUrl }));
        if (item.fullDescription) item.fullDescription = rewriteHostedText(item.fullDescription);
        if (item.shortDescription) item.shortDescription = rewriteHostedText(item.shortDescription);
        if (item.whatWasIncluded) item.whatWasIncluded = rewriteHostedText(item.whatWasIncluded);
        if (item.results?.customMetric) item.results.customMetric = rewriteHostedText(item.results.customMetric);
        if (isHiddenConceptItem(item)) return null;
        return applyPortfolioSeo(item);
    } catch {
        return local && !isHiddenConceptItem(local) ? applyPortfolioSeo({ ...local, desktopImages: local.desktopImages || [], mobileImages: local.mobileImages || [] }) : null;
    }
}

// Same platform or type first, then anything else, so every project shows three neighbours
async function getRelatedItems(item: Item): Promise<Item[]> {
    try {
        const res = await fetch(`${API_BASE}/api/portfolio?limit=30`, { next: { revalidate: 3600 } });
        if (!res.ok) return PUBLIC_CLIENT_PROJECTS.filter((c) => c.slug !== item.slug).slice(0, 3);
        const all: Item[] = publicPortfolioItems(withKlaviyoPortfolio((await res.json()).items || []));
        const others = all.filter((r) => r._id !== item._id && r.slug !== item.slug).map((r) => ({
            _id: r._id,
            slug: canonicalPortfolioSlug(r.slug),
            title: r.title,
            clientName: r.clientName,
            type: r.type,
            esp: r.esp,
            coverImage: hostedSrc(r.coverImage) || r.coverImage,
        }));
        const picked = [...others.filter((r) => r.esp === item.esp || r.type === item.type), ...others].filter((r, i, a) => a.indexOf(r) === i).slice(0, 3);
        return picked;
    } catch {
        return PUBLIC_CLIENT_PROJECTS.filter((c) => c.slug !== item.slug).slice(0, 3);
    }
}

async function baseGenerateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const item = await getPortfolioItem(slug);
    if (!item) return { title: "Portfolio Item Not Found | MailStora", robots: { index: false } };

    // Own SEO fields first, then a long enough short description, then the portfolio template
    const tpl = await templateMeta("portfolio", { title: item.title, client: item.clientName, platform: item.esp && item.esp !== "Other" ? item.esp : "HTML", excerpt: item.shortDescription, year: item.year });
    const seo = PORTFOLIO_SEO[canonicalPortfolioSlug(slug)] || PORTFOLIO_SEO[item.slug] || {};
    const title = seo.metaTitle || portfolioDisplayTitle(item.metaTitle || tpl.title);
    const short = item.shortDescription || "";
    const description = seo.metaDescription || item.metaDescription || (short.length >= 70 ? short : tpl.description);
    const url = `${SITE}/portfolio/${canonicalPortfolioSlug(slug)}/`;
    const images = item.ogImage
        ? [{ url: item.ogImage, width: 1200, height: 630, alt: item.title }]
        : item.coverImage ? [{ url: item.coverImage, alt: item.title }] : [];
    return {
        title,
        description,
        keywords: [item.title, `${item.type || "HTML email"} example`, "HTML email template example", "MailStora portfolio"],
        alternates: { canonical: url },
        openGraph: { title, description, url, siteName: "MailStora", type: "website", images },
        twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
    };
}

const lines = (s = "") => s.split("\n").map((l) => l.trim()).filter(Boolean);

const tick = (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill="currentColor" />
        <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export default async function SinglePortfolioPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const item = await getPortfolioItem(slug);
    if (!item) notFound();

    const related = await getRelatedItems(item);
    const pageUrl = `${SITE}/portfolio/${slug}/`;
    const services = itemTopics(item);
    const included = lines(item.whatWasIncluded);
    const r = item.results || {};
    const results = [
        r.openRate && { value: r.openRate, label: "Open rate" },
        r.clickRate && { value: r.clickRate, label: "Click rate" },
        r.customMetric && { value: r.customMetric, label: "Result" },
        r.deliveryTime && { value: r.deliveryTime, label: "Delivery" },
    ].filter(Boolean) as { value: string; label: string }[];
    const gallery = [
        ...(item.desktopImages || []).map((u, i) => ({ src: u, label: `Desktop view ${i + 1}` })),
        ...(item.mobileImages || []).map((u, i) => ({ src: u, label: `Mobile view ${i + 1}` })),
        ...(item.angleViews || []).filter((a) => a.imageUrl).map((a) => ({ src: a.imageUrl as string, label: a.label || "Section" })),
    ].filter((g, i, a) => g.src && g.src !== item.coverImage && a.findIndex((x) => x.src === g.src) === i);
    const caseStudy = await getCaseStudyForProject(slug);
    const hasCase = !!caseStudy;

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CreativeWork",
                "@id": `${pageUrl}#work`,
                name: item.title,
                description: item.shortDescription || undefined,
                url: pageUrl,
                image: item.coverImage ? (item.coverImage.startsWith("/") ? SITE + item.coverImage : item.coverImage) : undefined,
                genre: item.type || "HTML email template",
                about: services.map((t) => ({ "@type": "Service", "@id": `${SITE}/${t.slug}/#service`, name: t.name })),
                creator: { "@id": `${SITE}/#mailstora` },
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
                    { "@type": "ListItem", position: 2, name: "Portfolio", item: `${SITE}/portfolio/` },
                    { "@type": "ListItem", position: 3, name: item.title, item: pageUrl },
                ],
            },
        ],
    };

    // Every fact appears once: in the facts bar
    const desktopSrc = item.desktopImages?.find(Boolean) || item.coverImage;
    const mobileSrc = item.mobileImages?.find((src) => src && src !== desktopSrc);
    const hasMobile = Boolean(mobileSrc);
    const facts = [["Client", item.clientName], ["Platform", item.esp !== "Other" ? item.esp : ""], ["Industry", item.industry], ["Delivered in", r.deliveryTime], ["Year", item.year]].filter(([, v]) => v) as [string, string][];
    const metrics = results.filter((x) => x.label !== "Delivery");
    // "Tested in ..." is shown once, as client labels, so drop it from the included list
    const includedList = (item.compatibility || []).length ? included.filter((x) => !/^tested in/i.test(x)) : included;

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
            <Navbar />
            <main id="main-content" className={`main pj pj2 pj2-frames${item.concept ? " pj2-concept" : ""}`}>
                {/* ── Hero ── */}
                <header className="pj-hero">
                    <div className="container pj-hero-inner pj-hero-inner--solo">
                        <div className="pj-hero-copy">
                            <Breadcrumb items={[{ label: "Home", url: "/" }, { label: "Portfolio", url: "/portfolio/" }, { label: item.title, url: `/portfolio/${slug}/` }]} />
                            {item.concept && <p className="pj-concept-badge">Concept design</p>}
                            {item.type && <p className="pj2-type">{item.type}</p>}
                            <h1>{item.title}</h1>
                            {item.shortDescription && <p className="pj-lead">{item.shortDescription}</p>}
                            {!!item.tags?.length && (
                                <ul className="pj-tags" aria-label="Tags">
                                    {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                                </ul>
                            )}
                            <div className="pj-actions">
                                <Link href="/quote/" className="home-btn-primary">Get a Similar Email</Link>
                                <Link href="/schedule/" className="pj-btn-ghost">Book a Call</Link>
                                {(item.liveHtml || (item.fullTemplateFile && /\.html?$/i.test(item.fullTemplateFile))) && (
                                    <a className="pj-btn-ghost" href={item.liveHtml || item.fullTemplateFile} target="_blank" rel="noopener noreferrer">View live HTML</a>
                                )}
                                {hasCase && <Link href={`/case-studies/${caseStudy?.slug}/`} className="pj-btn-ghost">Read the Case Study</Link>}
                            </div>
                        </div>
                    </div>
                </header>

                {desktopSrc && (
                    <section className="pj-stage" aria-label={hasMobile ? "Desktop and mobile preview" : "Desktop preview"}>
                        <div className="container">
                            <div className="pj-stage-head">
                                <div>
                                    <p className="pj-stage-kicker">{hasMobile ? "Desktop and mobile" : "Desktop preview"}</p>
                                    <h2>{hasMobile ? "The full email" : "The email"}</h2>
                                </div>
                                {(item.liveHtml || (item.fullTemplateFile && /\.html?$/i.test(item.fullTemplateFile))) && (
                                    <a className="pj-live" href={item.liveHtml || item.fullTemplateFile} target="_blank" rel="noopener noreferrer">View live HTML</a>
                                )}
                            </div>
                            <PreviewTabs
                                pair={hasMobile}
                                title={item.title}
                                label={`${item.clientName} · ${item.esp || "HTML email"}`}
                                desktop={desktopSrc}
                                mobile={mobileSrc}
                                desktopSize={item.desktopSize}
                                mobileSize={item.mobileSize}
                            />
                        </div>
                    </section>
                )}

                {/* ── Facts bar (overlaps the hero) ── */}
                <div className="container">
                    <div className="pj2-factbox">
                        <dl className="pj2-facts">
                            {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                        </dl>
                        {metrics.length > 0 && (
                            <dl className="pj2-metrics">
                                <span className="pj2-metrics-label">Results</span>
                                {metrics.map((m) => <div key={m.label}><dd>{m.value}</dd><dt>{m.label}</dt></div>)}
                            </dl>
                        )}
                    </div>
                </div>

                {/* ── Details ── */}
                <div className="container pj2-body">
                    <article className="pj2-main">
                        {item.fullDescription && (
                            <div className="pj2-block">
                                <h2>The Project</h2>
                                {/<[a-z][\s\S]*>/i.test(item.fullDescription) ? (
                                    <div dangerouslySetInnerHTML={{ __html: item.fullDescription }} />
                                ) : (
                                    lines(item.fullDescription).map((p, i) => <p key={i}>{p}</p>)
                                )}
                                <HomeLink inline path={`/portfolio/${canonicalPortfolioSlug(slug)}/`} />
                            </div>
                        )}
                        {(includedList.length > 0 || (item.compatibility || []).length > 0) && (
                            <div className="pj2-block">
                                <h2>What Was Included</h2>
                                {includedList.length > 0 && <ul className="pj-included">{includedList.map((x) => <li key={x}>{tick}<span>{x}</span></li>)}</ul>}
                                {(item.compatibility || []).length > 0 && (
                                    <div className="pj2-tested">
                                        <span>Tested in</span>
                                        <ul className="pj-clients">{item.compatibility!.map((c) => <li key={c}>{c}</li>)}</ul>
                                    </div>
                                )}
                            </div>
                        )}
                    </article>

                    <aside className="pj2-side">
                        {services.length > 0 && (
                            <div className="pj2-card">
                                <h2>Services Used</h2>
                                <ul className="pj2-services">
                                    {services.map((t) => <li key={t.slug}><Link href={`/${t.slug}/`}>{t.name}<span aria-hidden="true">→</span></Link></li>)}
                                </ul>
                            </div>
                        )}
                        {hasCase && (
                            <Link href={`/case-studies/${caseStudy?.slug}/`} className="pj2-case">
                                <span className="pj2-case-eyebrow">Case study</span>
                                <strong>How this project was planned, built and what it achieved</strong>
                                <span className="pj2-case-go">Read the story →</span>
                            </Link>
                        )}
                    </aside>
                </div>

                {!item.concept && gallery.length > 0 && (
                    <div className="container pj2-block">
                        <h2>More Views</h2>
                        <ul className="pj-gallery">
                            {gallery.map((g) => (
                                <li key={g.src}>
                                    <a href={g.src} target="_blank" rel="noopener noreferrer">
                                        <Image src={g.src} alt={`${item.title}: ${g.label}`} width={600} height={800} sizes="(max-width: 768px) 90vw, 300px" />
                                        <span>{g.label}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* ── Related projects ── */}
                {related.length > 0 && (
                    <div className="pj-related">
                        <div className="container">
                            <div className="pj-related-head">
                                <h2>More Projects</h2>
                                <Link href="/portfolio/">View full portfolio →</Link>
                            </div>
                            <ul>
                                {related.map((rel) => (
                                    <li key={rel.slug}>
                                        <Link href={`/portfolio/${rel.slug}/`}>
                                            <div className="pj-related-img">
                                                {rel.coverImage && <Image src={rel.coverImage} alt={rel.title} width={720} height={440} sizes="(max-width: 768px) 90vw, 360px" />}
                                            </div>
                                            <div className="pj-related-body">
                                                <span>{[rel.type, rel.esp].filter(Boolean).join(" · ")}</span>
                                                <strong>{rel.title}</strong>
                                            </div>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}

                <MidCTA
                    eyebrow="Like this design?"
                    title="Get a Custom Email Built for Your Brand"
                    text="Share your design or brand guide and get a free quote within 24 hours, or book a call to talk it through."
                    cta="Get a Free Quote"
                    href="/quote/"
                    secondaryCta="Book a Call"
                    secondaryHref="/schedule/"
                />
            </main>
            <Footer />
        </>
    );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const canonical = canonicalPortfolioSlug(slug);
    const meta = await withSeo(await baseGenerateMetadata({ params }), `/portfolio/${canonical}/`);
    const seo = PORTFOLIO_SEO[canonical];
    if (!seo?.metaTitle && !seo?.metaDescription) return meta;
    return {
        ...meta,
        ...(seo.metaTitle ? { title: seo.metaTitle } : {}),
        ...(seo.metaDescription ? { description: seo.metaDescription } : {}),
        openGraph: {
            ...(meta.openGraph || {}),
            ...(seo.metaTitle ? { title: seo.metaTitle } : {}),
            ...(seo.metaDescription ? { description: seo.metaDescription } : {}),
        },
    };
}
