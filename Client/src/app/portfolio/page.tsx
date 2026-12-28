import Link from "next/link";
import { pageMeta } from "@/lib/pageMeta";
import { withSeo } from "@/lib/seo";
import { Metadata } from 'next';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";
import PageDecor from "../components/PageDecor";
import MidCTA from "../components/MidCTA";
import HomeContact from "../components/HomeContact";
import "./PortfolioPage.css";
import "./portfolio-v2.css";
import PortfolioClient from "./PortfolioClient";
import { getCaseStudies } from "../case-studies/data";
import { hostedSrc, rewriteHostedText } from "@/lib/hostedImages";
import { mergeConceptFirst } from "@/lib/conceptPortfolio";
import { PUBLIC_CLIENT_PROJECTS, publicPortfolioItems, withKlaviyoPortfolio } from "@/lib/publicPortfolio";
import { orderPortfolioShowcase, showcaseCounts } from "@/lib/portfolioShowcase";
import { canonicalPortfolioSlug, portfolioDisplayTitle } from "@/lib/portfolioSlug";
import { siteConfig } from "../../utils/siteConfig";
import HomeLink from "../components/HomeLink";

const baseMetadata = (): Metadata => pageMeta("/portfolio/");

export async function generateMetadata(): Promise<Metadata> {
    const meta = await withSeo(baseMetadata());
    // Admin SEO still stores the old template-only title; keep the public portfolio title aligned with Klaviyo work.
    return {
        ...meta,
        title: "Klaviyo Flows, Campaigns & Email Portfolio | MailStora",
        description: "MailStora portfolio of Klaviyo flows, campaigns, automation and HTML email work for ecommerce brands, tested in Gmail, Outlook and Apple Mail.",
        openGraph: {
            ...(meta.openGraph || {}),
            title: "Klaviyo Flows, Campaigns & Email Portfolio | MailStora",
            description: "MailStora portfolio of Klaviyo flows, campaigns, automation and HTML email work for ecommerce brands, tested in Gmail, Outlook and Apple Mail.",
        },
    };
}

type ProjectLink = { slug: string; title: string; type?: string; esp?: string; clientName?: string; industry?: string; coverImage?: string; shortDescription?: string; results?: { customMetric?: string; openRate?: string; clickRate?: string; deliveryTime?: string }; caseStudy?: { enabled?: boolean; headline?: string; summary?: string; results?: string } };

async function getPortfolioData() {
    const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';
    
    try {
        const [statsRes, featuredRes, itemsRes, allRes] = await Promise.all([
            fetch(`${API_BASE}/api/portfolio/counts`, { next: { revalidate: 3600 } }).catch(() => null),
            fetch(`${API_BASE}/api/portfolio/featured`, { next: { revalidate: 3600 } }).catch(() => null),
            fetch(`${API_BASE}/api/portfolio?page=1&limit=9&sort=latest`, { next: { revalidate: 3600 } }).catch(() => null),
            fetch(`${API_BASE}/api/portfolio?page=1&limit=200&sort=latest`, { next: { revalidate: 3600 } }).catch(() => null)
        ]);

        return {
            stats: statsRes && statsRes.ok ? await statsRes.json() : { total: 400, emailTemplates: 0, emailSignatures: 0, caseStudies: 0 },
            featured: featuredRes && featuredRes.ok ? await featuredRes.json() : [],
            itemsData: itemsRes && itemsRes.ok ? await itemsRes.json() : { items: [], totalPages: 1 },
            all: (allRes && allRes.ok ? (await allRes.json()).items || [] : []) as ProjectLink[]
        };
    } catch (e) {
        return {
            stats: { total: 400, emailTemplates: 0, emailSignatures: 0, caseStudies: 0 },
            featured: [],
            itemsData: { items: [], totalPages: 1 },
            all: [] as ProjectLink[]
        };
    }
}

function present(p: ProjectLink): ProjectLink {
    return {
        slug: canonicalPortfolioSlug(p.slug),
        title: portfolioDisplayTitle(p.title),
        type: p.type,
        esp: p.esp,
        clientName: p.clientName,
        industry: p.industry,
        coverImage: hostedSrc(p.coverImage) || p.coverImage,
        shortDescription: p.shortDescription ? rewriteHostedText(p.shortDescription) : p.shortDescription,
        results: p.results
            ? { ...p.results, customMetric: p.results.customMetric ? rewriteHostedText(p.results.customMetric) : p.results.customMetric }
            : p.results,
    };
}

export default async function PortfolioPage() {
    const data = await getPortfolioData();
    const featured = publicPortfolioItems(withKlaviyoPortfolio((Array.isArray(data.featured) ? data.featured : []).map(present)));
    const apiAll = publicPortfolioItems(withKlaviyoPortfolio((data.all.length ? data.all : PUBLIC_CLIENT_PROJECTS).map(present)));
    const all = orderPortfolioShowcase(mergeConceptFirst(apiAll));
    const sourceItems = orderPortfolioShowcase(publicPortfolioItems(withKlaviyoPortfolio((data.itemsData.items && data.itemsData.items.length ? data.itemsData.items : PUBLIC_CLIENT_PROJECTS).map(present))));
    const itemsData = { ...data.itemsData, items: sourceItems, totalPages: 1 };
    const counts = showcaseCounts(all);
    const stats = {
        ...data.stats,
        total: counts.total,
        emailTemplates: counts.emailTemplates,
        klaviyo: counts.klaviyo,
        caseStudies: counts.caseStudies,
    };
    const allCases = await getCaseStudies();
    const cases = allCases.slice(0, 4);
    const featuredTemplate = all.find((item) => item.type === "Email Template") || featured[0];
    const caseSlugs = Object.fromEntries(allCases.filter((c) => c.portfolioSlug).map((c) => [c.portfolioSlug as string, c.slug]));

    return (
        <>
            <Navbar />
            <main id="main-content" className="main portfolio-page-wrapper">
                <PageDecor />
                <PageHero
                    eyebrow="Our Portfolio"
                    title={<>HTML email templates, <span>then Klaviyo projects</span></>}
                    lead="Real HTML email templates first, then Klaviyo flows, campaigns and segmentation, then client case studies. Concept designs stay private."
                    crumbs={[{ label: "Home", url: "/" }, { label: "Portfolio", url: "/portfolio/" }]}
                >
                    <ul className="ph-trust">
                        <li>{stats.total}+ templates built</li>
                        <li>{siteConfig.stats.clientsServed} happy clients</li>
                        <li>Klaviyo, Mailchimp, HubSpot and more</li>
                    </ul>
                </PageHero>

                <PortfolioClient
                    initialItems={all}
                    initialStats={stats}
                    initialFeatured={featuredTemplate ? [featuredTemplate] : featured}
                    initialTotalPages={1}
                    allItems={all}
                    caseSlugs={caseSlugs}
                    caseStudies={cases.map((c) => ({
                        slug: c.slug,
                        title: c.caseStudy.headline || c.title,
                        clientName: c.clientName,
                        challenge: c.caseStudy.challenge || "",
                        solution: c.caseStudy.solution || c.caseStudy.approach || "",
                        result: (c.caseStudy.results || "").split("\n")[0] || "",
                    }))}
                />

                {/* ── Case studies ── */}
                {cases.length > 0 && (
                    <section className="pf-cases" aria-labelledby="pf-cases-title">
                        <div className="container">
                            <div className="pf-section-head">
                                <div>
                                    <p className="home-eyebrow">Results, not just designs</p>
                                    <h2 id="pf-cases-title">Case Studies</h2>
                                </div>
                                <Link href="/case-studies/">All case studies →</Link>
                            </div>
                            <ul className="pf-cases-grid">
                                {cases.map((c) => (
                                    <li key={c.slug}>
                                        <Link href={`/case-studies/${c.slug}/`}>
                                            <span className="pf-case-result">{(c.caseStudy.results || "").split("\n")[0]?.split("|")[0]?.trim() || "Case study"}</span>
                                            <strong>{c.caseStudy.headline || c.title}</strong>
                                            <span className="pf-case-client">{[c.clientName, c.esp].filter(Boolean).join(" · ")}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>
                )}

                {/* ── Project index: plain links to every project, grouped by type (also lets search engines reach every item) ── */}
                {all.length > 0 && (
                    <nav className="pf-index" aria-labelledby="pf-index-title">
                        <div className="container">
                            <div className="pf-section-head">
                                <div>
                                    <p className="home-eyebrow">Browse by type</p>
                                    <h2 id="pf-index-title">Project Index</h2>
                                </div>
                                <span className="pf-index-count">{all.length} projects</span>
                            </div>
                            <div className="pf-index-groups">
                                {Object.entries(all.reduce<Record<string, ProjectLink[]>>((g, p) => ((g[p.type || "Other"] ||= []).push(p), g), {})).map(([type, list]) => (
                                    <div key={type} className="pf-index-group">
                                        <h3>{type}<span>{list.length}</span></h3>
                                        <ul>
                                            {list.map((p) => (
                                                <li key={p.slug}>
                                                    <Link href={`/portfolio/${p.slug}/`}>
                                                        <span>{p.title}</span>
                                                        {p.esp && p.esp !== "Other" && <em>{p.esp}</em>}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </nav>
                )}

                <HomeLink path="/portfolio/" />

                <MidCTA
                    eyebrow="Like what you see?"
                    title="Get a Custom Email Template Built for Your Brand"
                    text="Share your design or brand guide and get a free quote within 24 hours, or book a call to talk it through."
                    cta="Get a Free Quote"
                    href="/quote/"
                    secondaryCta="Book a Call"
                    secondaryHref="/schedule/"
                />
                <HomeContact />
            </main>
            <Footer />
        </>
    );
}
