import { pageMeta } from "@/lib/pageMeta";
import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Breadcrumb from "../components/Breadcrumb";
import LogoStrip from "../components/LogoStrip";
import HomeProcess from "../components/HomeProcess";
import MidCTA from "../components/MidCTA";
import HomeReviews from "../components/HomeReviews";
import HomeFAQ from "../components/HomeFAQ";
import HomeContact from "../components/HomeContact";
import PageDecor from "../components/PageDecor";
import FounderBar from "../components/FounderBar";
import { siteConfig } from "../../utils/siteConfig";
import { EMAIL_SERVICES, KLAVIYO_SERVICES, OTHER_SERVICES } from "@/lib/serviceCatalog";
import "./services.css";
import HomeLink from "../components/HomeLink";

const { stats, upwork } = siteConfig;
const IMG = "/images/media/cropped/";
const URL = "https://mailstora.com/services/";

const baseMetadata = (): Metadata => pageMeta("/services/");

export async function generateMetadata(): Promise<Metadata> {
    return withSeo(baseMetadata());
}

type Spoke = { name: string; href: string; text: string };
type Cluster = {
    id: string;
    eyebrow: string;
    title: string;
    text: string;
    hub: { name: string; href: string; price: string; image: string; alt: string; points: string[] };
    spokes: Spoke[];
};

const CORE = [
    ...KLAVIYO_SERVICES.map((s) => ({ title: s.label, text: s.desc, href: s.href, cta: "View service", group: "Klaviyo Management" })),
    ...EMAIL_SERVICES.map((s) => ({ title: s.label, text: s.desc, href: s.href, cta: "View service", group: "Email Marketing" })),
];

const CLUSTERS: Cluster[] = [
    {
        id: "klaviyo-management",
        eyebrow: "Klaviyo Management",
        title: "Klaviyo Account, Flows, Audit, Forms and SMS",
        text: "Klaviyo Management covers account setup, flow setup and optimisation, a 30+ point audit, sign-up forms and SMS campaigns.",
        hub: {
            name: "Flow Setup & Optimize",
            href: "/klaviyo-flow-setup/",
            price: "Custom quote",
            image: IMG + "service-klaviyo-automation-flows.webp",
            alt: "Klaviyo automation flow diagram",
            points: ["Welcome, cart, browse and post-purchase flows", "Account setup, audit and list migration", "Sign-up forms and SMS campaigns"],
        },
        spokes: KLAVIYO_SERVICES.filter((s) => s.href !== "/klaviyo-flow-setup/").map((s) => ({ name: s.label, href: s.href, text: s.desc })),
    },
    {
        id: "email-marketing",
        eyebrow: "Email Marketing",
        title: "Email Design, Development, Deliverability, Campaigns and Automations",
        text: "Email Marketing covers mobile-first design, hand-coded HTML, inbox placement, campaign sends and lifecycle automations.",
        hub: {
            name: "Email Development",
            href: "/html-email-template-development/",
            price: "Custom quote",
            image: IMG + "service-html-email-templates.webp",
            alt: "Custom HTML email template on laptop and phone",
            points: ["Mobile-first Figma email layouts", "Hand-coded HTML tested in 50+ clients", "SPF, DKIM, DMARC and campaign sends"],
        },
        spokes: EMAIL_SERVICES.filter((s) => s.href !== "/html-email-template-development/").map((s) => ({ name: s.label, href: s.href, text: s.desc })),
    },
    {
        id: "email-signatures",
        eyebrow: "Also available",
        title: "Templates, Signatures and Supporting Email Work",
        text: "Existing MailStora pages for Klaviyo templates, Figma conversion, Outlook fixes and signatures remain available.",
        hub: {
            name: "HTML Email Signatures",
            href: "/html-email-signature-design/",
            price: "Custom quote",
            image: IMG + "service-html-email-signatures.webp",
            alt: "HTML email signature with photo and social icons",
            points: ["Clickable links and social icons", "Retina-sharp logos and photos", "Company-wide rollout support"],
        },
        spokes: [
            { name: "Klaviyo HTML Templates", href: "/klaviyo-email-templates/", text: "Custom editable Klaviyo templates for campaigns and flows." },
            { name: "Figma & PSD to HTML Email", href: "/figma-to-html-email/", text: "Figma, Photoshop, XD and Illustrator designs coded into HTML email." },
            { name: "Gmail Email Signatures", href: "/gmail-email-signature/", text: "HTML signatures for Gmail and Google Workspace, with install guide." },
            { name: "Outlook Email Signatures", href: "/outlook-email-signature/", text: "Signatures for new and classic Outlook, Microsoft 365 and Outlook mobile." },
        ],
    },
];

const MORE: Spoke[] = [
    ...OTHER_SERVICES.map((s) => ({ name: s.label, href: s.href, text: `${s.desc}. Custom quote.` })),
    { name: "White-Label Email Development", href: "/white-label-email-development/", text: "HTML email production for agencies, delivered under your brand." },
    { name: "Performance Marketing", href: "/performance-marketing/", text: "Meta, TikTok, Google and ChatGPT ads with tracking and email follow-up." },
    { name: "Mailchimp Email Templates", href: "/mailchimp-email-templates/", text: "Coded Mailchimp templates with editable regions and merge tags." },
    { name: "HubSpot Email Templates", href: "/hubspot-email-templates/", text: "Drag-and-drop HubSpot templates with custom, reusable modules." },
];

const FAQS = () => [
    { q: "What services does MailStora offer?", a: "MailStora offers Klaviyo Management (account setup, flow setup and optimisation, account audit, sign-up forms and SMS campaigns) and Email Marketing (email design, development, deliverability, campaigns and automations). Other services include Shopify store development, social media management and SEO." },
    { q: "How much do MailStora services cost?", a: `Every MailStora service is a custom quote. Pricing is discussed per project after a free consultation, including Klaviyo, email marketing, Shopify, social media and SEO work.` },
    { q: "How fast can you deliver?", a: `Most email templates and signatures are delivered in ${stats.turnaround}. Klaviyo flow setups and multi-email projects usually take 3 to 5 days.` },
    { q: "Which service do I need?", a: "If you sell online and use Klaviyo, start with flows, campaigns or custom Klaviyo templates. Those recover abandoned carts, convert subscribers and bring past buyers back. Choose HTML email development or design when you need a coded template or a new layout. If you are not sure, book a free consultation." },
    { q: "Do you work with agencies?", a: "Yes. MailStora builds email templates, signatures and Klaviyo setups for marketing agencies, including under white label with no MailStora branding." },
    { q: "What is the difference between an HTML email template and Klaviyo flow setup?", a: "An HTML email template is the design and code of a single reusable email. Klaviyo flow setup builds the automation around several emails, including triggers, delays, filters and dynamic product content." },
    { q: "Which email platforms do your templates work with?", a: "MailStora templates work with Klaviyo, Mailchimp, HubSpot, Brevo, ActiveCampaign, Campaign Monitor, Omnisend and most platforms that accept custom HTML, and are tested in Gmail, Outlook, Apple Mail and Yahoo Mail." },
    { q: "Are all MailStora emails responsive and tested in Outlook?", a: "Yes. Every template, campaign and signature is hand-coded with table-based HTML, is fully responsive on mobile and is tested in 50+ email clients, including every current version of Outlook and dark mode." },
    { q: "Can I combine several services in one project?", a: "Yes. Many clients combine a template design, Figma to HTML conversion and Klaviyo flow setup in one project, with one quote, one timeline and one point of contact." },
    { q: "Who does the work?", a: `Every project is handled by ${siteConfig.founder.name}, MailStora's founder, a ${upwork.badge} Upwork freelancer with ${stats.yearsExperience} years of experience and a ${upwork.jobSuccess} Job Success Score.` },
];

// Icons floating in the hero: envelope, paper plane, code, @, check, star, inbox, bell
const FLOATS = [
    "M3 5h18v14H3zM3 7l9 6 9-6",
    "M22 2L11 13M22 2l-7 20-4-9-9-4z",
    "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
    "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8",
    "M20 6L9 17l-5-5",
    "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z",
    "M22 12h-6l-2 3h-4l-2-3H2M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z",
    "M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0",
];

const arrow = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
);
const check = (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill="currentColor" />
        <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

async function getJSON(path: string) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001"}${path}`, { next: { revalidate: 3600 } });
        return res.ok ? await res.json() : null;
    } catch {
        return null;
    }
}

export default async function ServicesPage() {
    const [testimonials, clientLogos] = await Promise.all([getJSON("/api/testimonials"), getJSON("/api/trust-logos")]);

    const all = [...CLUSTERS.flatMap((c) => [{ name: c.hub.name, href: c.hub.href }, ...c.spokes]), ...MORE];
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "MailStora Services",
        url: URL,
        description: baseMetadata().description,
        mainEntity: {
            "@type": "ItemList",
            itemListElement: all.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: `https://mailstora.com${s.href}` })),
        },
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <Navbar />
            <main id="main-content" className="main">
                <PageDecor />

                {/* ── Hero ── */}
                <section className="sv-hero" aria-labelledby="sv-title">
                    {/* Background photo under a dark overlay (swap the file to change it) */}
                    <Image
                        src="/images/media/generated/klaviyo-flow-setup-hero.webp"
                        alt=""
                        fill
                        priority
                        sizes="100vw"
                        className="sv-hero-bg"
                    />
                    <span className="sv-hero-overlay" aria-hidden="true" />
                    <div className="container sv-hero-content">
                        <Breadcrumb items={[{ label: "Home", url: "/" }, { label: "Services", url: "/services/" }]} />
                        <div className="sv-hero-inner">
                            <p className="sv-hero-eyebrow">MailStora Services</p>
                            <h1 id="sv-title">
                                Klaviyo Management <span>and Email Marketing Services</span>
                            </h1>
                            <p className="sv-hero-lead">
                                Ten core services across Klaviyo Management and Email Marketing, plus Shopify store development,
                                social media management and SEO. Every project is a custom quote.
                            </p>
                            <div className="sv-hero-actions">
                                <Link href="/quote/" className="home-btn-primary">Get a Free Quote {arrow}</Link>
                                <Link href="/schedule/" className="sv-btn-light">Book a Free Consultation</Link>
                            </div>
                            <ul className="sv-hero-stats">
                                <li><strong>{stats.templatesBuilt}</strong><span>Templates delivered</span></li>
                                <li><strong>{stats.yearsExperience}</strong><span>Years of experience</span></li>
                                <li><strong>{upwork.jobSuccess}</strong><span>Upwork Job Success</span></li>
                                <li><strong>{stats.turnaround}</strong><span>Typical delivery</span></li>
                            </ul>
                        </div>
                        <nav className="sv-jump" aria-label="Service categories">
                            {CLUSTERS.map((c) => (
                                <a key={c.id} href={`#${c.id}`}>{c.eyebrow}</a>
                            ))}
                            <a href="#more-services">Other Services</a>
                        </nav>
                    </div>
                </section>

                <LogoStrip clients={Array.isArray(clientLogos) ? clientLogos : []} />

                <section className="sv-core" aria-labelledby="sv-core-title">
                    <div className="container">
                        <header className="sv-cluster-head">
                            <p className="home-eyebrow">Core services</p>
                            <h2 id="sv-core-title" className="hs-title hs-title--left">Klaviyo Management <span>and Email Marketing</span></h2>
                            <p className="hs-subtitle hs-subtitle--left">Five Klaviyo services and five email marketing services, each with a dedicated page and a custom quote. New accounts usually start with <a href="/klaviyo-account-setup/">Klaviyo account setup</a> and a <a href="/klaviyo-account-audit/">Klaviyo account audit</a>. List growth uses <a href="/klaviyo-signup-forms/">sign-up forms</a> and <a href="/klaviyo-sms-campaigns/">SMS campaigns</a>. Inbox placement is covered by <a href="/email-deliverability/">email deliverability</a>, and lifecycle work outside a single campaign sits under <a href="/email-automations/">email automations</a>.</p>
                        </header>
                        <ul className="sv-core-grid sv-core-grid--ten">
                            {CORE.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className="sv-core-card">
                                        <p className="sv-hub-tag">{item.group}</p>
                                        <h3>{item.title}</h3>
                                        <p>{item.text}</p>
                                        <span className="sv-spoke-more">{item.cta} {arrow}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* ── Clusters ── */}
                {CLUSTERS.map((c, ci) => (
                    <section key={c.id} id={c.id} className={`sv-cluster${ci % 2 ? " sv-cluster--alt" : ""}${c.id === "klaviyo-management" ? " sv-cluster--klaviyo" : ""}`} aria-labelledby={`${c.id}-title`}>
                        <div className="container">
                            <header className="sv-cluster-head">
                                <p className="home-eyebrow">{c.eyebrow}</p>
                                <h2 id={`${c.id}-title`} className="hs-title hs-title--left">{c.title}</h2>
                                <p className="hs-subtitle hs-subtitle--left">{c.text}</p>
                            </header>

                            <div className="sv-cluster-body">
                                <article className="sv-hub">
                                    <div className="sv-hub-media">
                                        <Image src={c.hub.image} alt={c.hub.alt} width={517} height={517} sizes="(max-width: 1024px) 90vw, 420px" />
                                        <span className="sv-hub-price">{c.hub.price}</span>
                                    </div>
                                    <div className="sv-hub-copy">
                                        <p className="sv-hub-tag">Main service</p>
                                        <h3>{c.hub.name}</h3>
                                        <ul>
                                            {c.hub.points.map((p) => (
                                                <li key={p}>{check}{p}</li>
                                            ))}
                                        </ul>
                                        <Link href={c.hub.href} className="home-btn-primary">View Service {arrow}</Link>
                                    </div>
                                </article>

                                <ul className="sv-spokes">
                                    {c.spokes.map((s) => (
                                        <li key={s.href}>
                                            <Link href={s.href} className="sv-spoke">
                                                <h3>{s.name}</h3>
                                                <p>{s.text}</p>
                                                <span className="sv-spoke-more">Learn more {arrow}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </section>
                ))}

                {/* ── More services ── */}
                <section id="more-services" className="sv-more" aria-labelledby="sv-more-title">
                    <div className="container">
                        <header className="hs-header">
                            <p className="home-eyebrow">Other Services</p>
                            <h2 id="sv-more-title" className="hs-title">Shopify, Social Media, <span>SEO and More</span></h2>
                        </header>
                        <ul className="sv-more-grid">
                            {MORE.map((s) => (
                                <li key={s.href}>
                                    <Link href={s.href} className="sv-spoke">
                                        <h3>{s.name}</h3>
                                        <p>{s.text}</p>
                                        <span className="sv-spoke-more">Learn more {arrow}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <FounderBar />
                <HomeProcess />
                <HomeLink path="/services/" />
                <MidCTA
                    eyebrow="Not sure where to start?"
                    title="Tell Us What You Need and We Will Recommend the Right Service"
                    text="Share your design, platform or goal and get a free quote and plan within 24 hours."
                    cta="Get a Free Quote"
                />
                <HomeReviews reviews={Array.isArray(testimonials?.data) ? testimonials.data : []} />
                <HomeFAQ faqs={FAQS()} heading={<>MailStora Services <span>FAQs</span></>} intro="Answers about services, pricing, delivery and who does the work." />
                <HomeContact />
            </main>
            <Footer />
        </>
    );
}
