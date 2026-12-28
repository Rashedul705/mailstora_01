'use client';
import { useState } from 'react';
import Image from "next/image";
import Link from "next/link";
import { hostedSrc, rewriteHostedText } from "@/lib/hostedImages";
import { orderPortfolioShowcase, showcaseGroup } from "@/lib/portfolioShowcase";

type Item = {
    _id?: string;
    slug: string;
    title: string;
    clientName?: string;
    type?: string;
    esp?: string;
    industry?: string;
    coverImage?: string;
    shortDescription?: string;
    compatibility?: string[];
    tags?: string[];
    concept?: boolean;
    results?: { openRate?: string; clickRate?: string; deliveryTime?: string; customMetric?: string };
    caseStudy?: { enabled?: boolean };
};

/** The strongest real result on a project, for the card badge (never invented) */
const headline = (i: Item) => {
    const metric = i.results?.customMetric ? rewriteHostedText(i.results.customMetric) : "";
    return metric || (i.results?.openRate ? `${i.results.openRate} open rate` : "");
};

function asCard(item: Item): Item {
    return {
        _id: item._id,
        slug: item.slug,
        title: item.title,
        clientName: item.clientName,
        type: item.type,
        esp: item.esp,
        industry: item.industry,
        coverImage: hostedSrc(item.coverImage) || item.coverImage,
        shortDescription: item.shortDescription ? rewriteHostedText(item.shortDescription) : item.shortDescription,
        compatibility: item.compatibility,
        tags: item.tags,
        concept: item.concept,
        results: item.results
            ? { ...item.results, customMetric: item.results.customMetric ? rewriteHostedText(item.results.customMetric) : item.results.customMetric }
            : item.results,
        caseStudy: item.caseStudy ? { enabled: item.caseStudy.enabled } : item.caseStudy,
    };
}

function ProjectCard({ item, caseSlug }: { item: Item; caseSlug?: string }) {
    const result = headline(item);
    return (
        <article className="pf-card">
            <Link href={`/portfolio/${item.slug}/`} className="pf-card-link" aria-label={`View ${item.title}`}>
                <div className="pf-card-media">
                    {item.coverImage && (
                        <Image src={item.coverImage} alt={`${item.title} email template`} width={800} height={1000} sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 360px" className={item.coverImage.includes("/flow.webp") ? "pf-card-flow" : undefined} />
                    )}
                    {item.concept && <span className="pf-badge-concept">Studio concept</span>}
                    <span className="pf-card-type">{item.type || 'Email Template'}</span>
                    {result && <span className="pf-card-result">{result}</span>}
                </div>
                <div className="pf-card-body">
                    <p className="pf-card-meta">{[item.esp, item.industry].filter(Boolean).join(' · ')}</p>
                    <h3>{item.title}</h3>
                    {item.clientName && <p className="pf-card-client">for {item.clientName}</p>}
                    <span className="pf-card-cta">{caseSlug ? 'Project + case study →' : 'View project →'}</span>
                </div>
            </Link>
        </article>
    );
}

type CaseCard = { slug: string; title: string; clientName?: string; challenge: string; solution: string; result: string };

export default function PortfolioClient({ initialItems, initialStats, initialFeatured, initialTotalPages, allItems = [], caseSlugs = {}, caseStudies = [] }: {
    caseSlugs?: Record<string, string>; // portfolio slug -> case study slug
    initialItems: Item[];
    initialStats: { total: number; emailTemplates: number; emailSignatures?: number; klaviyo?: number; caseStudies: number };
    initialFeatured: Item[];
    initialTotalPages: number;
    allItems?: Item[];
    caseStudies?: CaseCard[];
}) {
    const featured = (initialFeatured || [])[0];
    const stats = initialStats || { total: 0, emailTemplates: 0, emailSignatures: 0, klaviyo: 0, caseStudies: 0 };
    const [activeTab, setActiveTab] = useState('');
    const [activeEsp, setActiveEsp] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    void initialTotalPages;

    // Only show platform filters that have projects
    const esps = [...new Set(allItems.map((i) => i.esp).filter((e): e is string => !!e && e !== 'Other'))].sort();
    const source = orderPortfolioShowcase((allItems.length ? allItems : initialItems).map(asCard));
    const items = source.filter((item) => {
        const group = showcaseGroup(item);
        if (activeTab === "Email Template" && group !== "template") return false;
        if (activeTab === "Klaviyo" && group !== "klaviyo") return false;
        if (activeTab === "Case Study" && group !== "case") return false;
        if (activeEsp && item.esp !== activeEsp) return false;
        if (searchQuery) {
            const hay = `${item.title} ${item.clientName || ""} ${item.industry || ""} ${(item.tags || []).join(" ")}`.toLowerCase();
            if (!hay.includes(searchQuery.toLowerCase())) return false;
        }
        return true;
    });
    const showCases = (!activeTab || activeTab === "Case Study") && !activeEsp && caseStudies.length > 0;

    const tabs: [string, string, number][] = [
        ['', 'All Work', stats.total],
        ['Email Template', 'Email Templates', stats.emailTemplates],
        ['Klaviyo', 'Klaviyo Projects', stats.klaviyo || 0],
        ['Case Study', 'Case Studies', stats.caseStudies || caseStudies.length],
    ];
    const showFeatured = !activeTab && !activeEsp && !searchQuery && featured;

    return (
        <section className="pf-main">
            <div className="container">
                {/* ── Filters ── */}
                <div className="pf-toolbar">
                    <div className="pf-tabs" role="tablist">
                        {tabs.filter(([, , n], i) => i === 0 || n > 0).map(([value, label, count]) => (
                            <button key={label} role="tab" aria-selected={activeTab === value} className={`pf-tab ${activeTab === value ? 'is-active' : ''}`} onClick={() => { setActiveTab(value); }}>
                                {label} <span>{count}</span>
                            </button>
                        ))}
                    </div>
                    <div className="pf-tools">
                        <label className="pf-search">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
                            <input type="search" placeholder="Search projects" value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); }} aria-label="Search projects" />
                        </label>
                        <p className="pf-order-note">Email templates, then Klaviyo projects, then case studies</p>
                    </div>
                </div>
                {esps.length > 1 && (
                    <div className="pf-esps" aria-label="Filter by platform">
                        <button className={`pf-esp ${activeEsp === '' ? 'is-active' : ''}`} onClick={() => { setActiveEsp(''); }}>All platforms</button>
                        {esps.map((esp) => (
                            <button key={esp} className={`pf-esp ${activeEsp === esp ? 'is-active' : ''}`} onClick={() => { setActiveEsp(esp); }}>{esp}</button>
                        ))}
                    </div>
                )}

                {/* ── Featured project ── */}
                {showFeatured && (
                    <article className="pf-featured">
                        <div className="pf-featured-copy">
                            <span className="pf-featured-badge">★ Featured project</span>
                            <h2>{featured.title}</h2>
                            {featured.shortDescription && <p>{featured.shortDescription}</p>}
                            <ul className="pf-featured-facts">
                                {featured.clientName && <li><span>Client</span><strong>{featured.clientName}</strong></li>}
                                {featured.esp && <li><span>Platform</span><strong>{featured.esp}</strong></li>}
                                {featured.results?.deliveryTime && <li><span>Delivered in</span><strong>{featured.results.deliveryTime}</strong></li>}
                                {featured.results?.openRate && <li><span>Open rate</span><strong>{featured.results.openRate}</strong></li>}
                            </ul>
                            <div className="pf-featured-actions">
                                <Link href={`/portfolio/${featured.slug}/`} className="home-btn-primary">View Project</Link>
                                {caseSlugs[featured.slug]
                                    ? <Link href={`/case-studies/${caseSlugs[featured.slug]}/`} className="pf-btn-ghost">Read the Case Study</Link>
                                    : <Link href="/quote/" className="pf-btn-ghost">Get Something Similar</Link>}
                            </div>
                        </div>
                        <Link href={`/portfolio/${featured.slug}/`} className="pf-featured-media" aria-label={`View ${featured.title}`}>
                            {featured.coverImage && <Image src={featured.coverImage} alt={featured.title} width={900} height={700} sizes="(max-width: 1024px) 92vw, 560px" />}
                        </Link>
                    </article>
                )}

                {/* ── Grid ── */}
                {items.length === 0 ? (
                    <div className="pf-empty">
                        <p>No projects match these filters.</p>
                        <button className="pf-btn-ghost" onClick={() => { setActiveTab(''); setActiveEsp(''); setSearchQuery(''); }}>Clear filters</button>
                    </div>
                ) : (
                    <div className="pf-grid">
                        {items.map((item) => <ProjectCard key={item.slug} item={item} caseSlug={caseSlugs[item.slug]} />)}
                    </div>
                )}

                {showCases && (
                    <section className="pf-case-showcase" aria-labelledby="pf-case-showcase-title">
                        <h2 id="pf-case-showcase-title">Case Studies</h2>
                        <div className="pf-case-showcase-grid">
                            {caseStudies.map((study) => (
                                <article key={study.slug} className="pf-case-card">
                                    <p className="pf-case-card-kicker">{study.clientName || "Client case study"}</p>
                                    <h3>{study.title}</h3>
                                    <p><strong>Challenge.</strong> {study.challenge}</p>
                                    <p><strong>Strategy.</strong> {study.solution}</p>
                                    {study.result && <p><strong>Outcome.</strong> {study.result.replace("|", " · ")}</p>}
                                    <Link href={`/case-studies/${study.slug}/`}>Read the case study →</Link>
                                </article>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </section>
    );
}
