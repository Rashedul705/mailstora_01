import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ICONS } from "./LogoStrip";
import { BRAND } from "./ServiceVisual";

type Accent = "orange" | "green";

const iconProps = {
    width: 34,
    height: 34,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
};

const CORE: { title: string; description: string; href: string; cta: string; points: string[] }[] = [
    {
        title: "Klaviyo Flows, Campaigns & Automation",
        description: "Welcome, abandoned cart, browse, post-purchase and win-back flows, plus segmented campaigns that recover lost sales and bring customers back.",
        href: "/klaviyo-flow-setup/",
        cta: "View Klaviyo Services",
        points: ["Recover abandoned carts", "Convert new subscribers", "Grow repeat purchases"],
    },
    {
        title: "HTML Email Development",
        description: "Hand-coded, deliverability-safe templates that keep Klaviyo and other ESP emails rendering, so the offer and checkout link actually get seen.",
        href: "/html-email-template-development/",
        cta: "View Development",
        points: ["Table-based HTML", "ESP-ready files", "Custom quote"],
    },
    {
        title: "HTML Email Design",
        description: "Available when you need a layout from a brand guide or Figma file. Design supports the Klaviyo and campaign work; it is not the whole offer.",
        href: "/html-email-design/",
        cta: "View Email Design",
        points: ["Brand-guide design", "Figma to HTML", "Custom quote"],
    },
];

const SERVICES: { title: string; description: string; points: string[]; image: string; cta: string; secondary: string; href: string; accent: Accent; featured?: boolean; icon: ReactNode }[] = [
    {
        title: "Klaviyo Flows & Automation",
        description: "Automated Klaviyo flows that recover abandoned checkouts, convert new subscribers and bring past buyers back without a manual send.",
        points: ["Welcome series that turns signups into first orders", "Abandoned cart and checkout recovery", "Browse abandonment for viewed products", "Post-purchase follow-up and repeat sales", "Win-back for lapsed customers"],
        image: "/images/media/cropped/service-klaviyo-automation-flows.webp",
        cta: "Set Up My Flows",
        secondary: "Explore Flows",
        href: "/klaviyo-flow-setup/",
        accent: "orange",
        featured: true,
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 4h18l-4.5 7L21 18H3z" fill="#1a1a1a" />
            </svg>
        ),
    },
    {
        title: "Klaviyo Campaigns & Segmentation",
        description: "Targeted Klaviyo campaigns sent to the right segment, so launches and offers reach buyers who are ready to purchase.",
        points: ["Campaigns planned around sales moments", "List segmentation by behaviour", "Engaged-audience sending", "A/B subject line tests", "Revenue reporting after each send"],
        image: "/images/media/cropped/service-klaviyo-mailchimp-campaigns.webp",
        cta: "Plan My Campaign",
        secondary: "See Campaigns",
        href: "/klaviyo-campaign-management/",
        accent: "green",
        featured: true,
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#241C15" aria-hidden="true">
                <path d={BRAND.mailchimp} />
            </svg>
        ),
    },
    {
        title: "Custom Klaviyo HTML Templates",
        description: "Deliverability-safe Klaviyo templates with dynamic products, so campaigns and flows can sell without breaking in Outlook or the editor.",
        points: ["Editable Klaviyo blocks", "Dynamic product feeds", "Campaign and flow ready", "Outlook-safe, lightweight code", "Uploaded to your account"],
        image: "/images/media/generated/klaviyo-email-templates-hero.webp",
        cta: "Get a Klaviyo Template",
        secondary: "See Klaviyo Templates",
        href: "/klaviyo-email-templates/",
        accent: "orange",
        featured: true,
        icon: (
            <svg {...iconProps}>
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18M9 21V9" />
            </svg>
        ),
    },
    {
        title: "HTML Email Templates",
        description: "Hand-coded templates for newsletters, promotions and transactional emails that keep the offer visible in every inbox.",
        points: ["Hand-coded, table-based HTML", "Fully responsive on any device", "Dark mode friendly styling", "Tested in 50+ email clients", "Ready for any ESP or CRM"],
        image: "/images/media/cropped/service-html-email-templates.webp",
        cta: "Get a Template Quote",
        secondary: "View Templates",
        href: "/html-email-template-development/",
        accent: "green",
        icon: (
            <svg {...iconProps}>
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M2 7l10 6 10-6" />
                <path d="M9 15.5l-1.5 1.5L9 18.5M15 15.5l1.5 1.5-1.5 1.5" />
            </svg>
        ),
    },
    {
        title: "HTML Email Design",
        description: "Layouts designed from your brand guide, Figma file or brief when you need the email created before it is coded.",
        points: ["Design from a brand guide", "Figma, PSD or XD files", "Mobile and dark mode layouts", "Outlook-safe visual choices", "Ready to code and reuse"],
        image: "/images/home/html-email-template-design-hero.webp",
        cta: "Get a Design Quote",
        secondary: "See Email Design",
        href: "/html-email-design/",
        accent: "orange",
        icon: (
            <svg {...iconProps}>
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
        ),
    },
    {
        title: "HTML Email Signatures",
        description: "Clickable, on-brand signatures for individuals and teams that work in Gmail, Outlook and Apple Mail.",
        points: ["Clickable links and social icons", "Works in Gmail and Outlook", "Retina-ready logos and photos", "Company-wide rollout support", "Easy install guide included"],
        image: "/images/media/cropped/service-html-email-signatures.webp",
        cta: "Order a Signature",
        secondary: "See Signatures",
        href: "/html-email-signature-design/",
        accent: "green",
        icon: (
            <svg {...iconProps}>
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <circle cx="8" cy="10" r="2" />
                <path d="M5 16c.6-1.4 1.7-2 3-2s2.4.6 3 2M14 9h5M14 12h5M14 15h3" />
            </svg>
        ),
    },
    {
        title: "Figma & PSD to HTML Email",
        description: "Your Figma, PSD or XD designs turned into responsive HTML emails with pixel-perfect accuracy.",
        points: ["Figma, PSD, XD and AI files", "Pixel-perfect design match", "Lightweight, fast-loading code", "Mobile layouts included", "Editable modules for your ESP"],
        image: "/images/media/cropped/service-figma-psd-to-html-email.webp",
        cta: "Convert My Design",
        secondary: "How It Works",
        href: "/figma-to-html-email/",
        accent: "orange",
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="#F24E1E" aria-hidden="true">
                <path d={BRAND.figma} />
            </svg>
        ),
    },
    {
        title: "Email Testing & Outlook Fixes",
        description: "Emails tested across 50+ clients and devices, with Outlook, dark mode and layout issues fixed.",
        points: ["Testing in 50+ email clients", "Outlook rendering fixes", "Dark mode issue repairs", "Broken layout clean-ups", "Before and after reports"],
        image: "/images/media/cropped/service-email-testing-outlook-fixes.webp",
        cta: "Fix My Emails",
        secondary: "See Our Testing",
        href: "/outlook-email-rendering-fix/",
        accent: "green",
        icon: (
            <svg {...iconProps}>
                <path d="M4 4h16v12H4z" />
                <path d="M8 20h8M12 16v4" />
                <path d="M8.5 10l2.5 2.5 4.5-4.5" />
            </svg>
        ),
    },
];

const EXTRA_SERVICES: { title: string; description: string; points: string[]; href: string; cta: string; secondary: string; accent: Accent; icon: ReactNode }[] = [
    {
        title: "Shopify Store Development",
        description: "Custom Shopify stores and theme tweaks that load fast, look on-brand and connect cleanly to Klaviyo for email and SMS.",
        points: ["Custom theme setup and edits", "Speed and mobile optimisation", "Klaviyo and app integrations", "Product and collection pages"],
        href: "/shopify-development/",
        cta: "Build My Store",
        secondary: "See Shopify Work",
        accent: "green",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#95BF47" aria-hidden="true">
                <path d={ICONS.shopify} />
            </svg>
        ),
    },
    {
        title: "Social Media Management",
        description: "Planned, on-brand social content for ecommerce brands, with posts, captions and scheduling handled so your feed stays active.",
        points: ["Monthly content calendar", "Branded post and story designs", "Captions and hashtags", "Scheduling and reporting"],
        href: "/social-media-management/",
        cta: "Grow My Socials",
        secondary: "How It Works",
        accent: "orange",
        icon: (
            <svg {...iconProps}>
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
            </svg>
        ),
    },
    {
        title: "SEO, AEO and GEO",
        description: "Get found on Google and cited in AI answers, with technical SEO, on-page SEO, content and answer engine optimisation.",
        points: ["Technical and on-page SEO", "Answer engine optimisation (AEO)", "AI search visibility (GEO)", "Monthly plain-English reports"],
        href: "/seo-aeo-geo-services/",
        cta: "Get My Free SEO Audit",
        secondary: "How It Works",
        accent: "green",
        icon: (
            <svg {...iconProps}>
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-5-5M8 11h6M11 8v6" />
            </svg>
        ),
    },
    {
        title: "Performance Marketing",
        description: "Meta, TikTok, Google and ChatGPT ads with accurate tracking, creative testing and email follow-up that turns clicks into customers.",
        points: ["Meta and TikTok ads", "Google and ChatGPT ads", "Pixel and Conversions API tracking", "ROAS and CPA reporting"],
        href: "/performance-marketing/",
        cta: "Get My Free Ads Review",
        secondary: "How It Works",
        accent: "orange",
        icon: (
            <svg {...iconProps}>
                <path d="M3 17l6-6 4 4 8-8" />
                <path d="M15 7h6v6" />
            </svg>
        ),
    },
];

function Arrow({ size = 16 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
    );
}

export default function HomeServices() {
    return (
        <section className="home-services" id="services" aria-labelledby="home-services-title">
            <div className="container">
                <header className="home-services-header">
                    <p className="home-services-eyebrow">Our Services</p>
                    <h2 id="home-services-title" className="home-services-title">
                        Klaviyo Flows, Campaigns <span>and Automation for Ecommerce Revenue</span>
                    </h2>
                    <p className="home-services-subtitle">
                        The main work is <strong>Klaviyo</strong>: flows that recover lost sales, segmented campaigns, and templates that stay deliverable.
                        HTML email development and design remain available when a store needs them.
                    </p>
                </header>

                <ul className="home-services-core">
                    {CORE.map((item) => (
                        <li key={item.title}>
                            <article className="home-services-core-card">
                                <p className="home-services-core-kicker">{item.title.startsWith("Klaviyo") ? "Primary service" : "Also available"}</p>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                                <ul>
                                    {item.points.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ul>
                                <Link href={item.href} className="home-services-btn home-services-btn--primary">
                                    {item.cta}
                                    <Arrow size={16} />
                                </Link>
                            </article>
                        </li>
                    ))}
                </ul>

                <ul className="home-services-grid">
                    {SERVICES.map((service, i) => (
                        <li key={service.title} style={{ "--i": i } as CSSProperties}>
                            <article className={`home-services-card home-services-card--${service.accent}${service.featured ? " home-services-card--featured" : ""}`}>
                                <span className="home-services-body">
                                    <span className="home-services-icon">{service.icon}</span>
                                    {service.featured ? <p className="home-services-featured-label">Featured</p> : null}
                                    <h3 className="home-services-card-title">{service.title}</h3>
                                    <p className="home-services-card-text">{service.description}</p>
                                    <ul className="home-services-points">
                                        {service.points.slice(0, 5).map((point) => (
                                            <li key={point}>
                                                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                                                    <circle cx="12" cy="12" r="11" fill="currentColor" />
                                                    <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                    <span className="home-services-actions">
                                        <Link href={`/quote/?service=${encodeURIComponent(service.title)}`} className="home-services-btn home-services-btn--primary">
                                            {service.cta}
                                            <Arrow size={16} />
                                        </Link>
                                        <Link href={service.href} className="home-services-btn home-services-btn--ghost">
                                            {service.secondary}
                                        </Link>
                                    </span>
                                </span>
                                <span className="home-services-media">
                                    <Image
                                        src={service.image}
                                        alt={`${service.title} by MailStora`}
                                        fill
                                        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 260px, 340px"
                                        className="home-services-img"
                                    />
                                </span>
                            </article>
                        </li>
                    ))}
                </ul>

                <div className="home-services-extra">
                    <h3 className="home-services-extra-title">Additional Services</h3>
                    <p className="home-services-extra-note">Secondary to HTML email and Klaviyo. Useful when an email client also needs a store, social or search help.</p>
                    <ul className="home-services-extra-grid">
                        {EXTRA_SERVICES.map((service) => (
                            <li key={service.title}>
                                <article className={`home-services-card home-services-card--compact home-services-card--${service.accent}`}>
                                    <span className="home-services-body">
                                        <span className="home-services-icon">{service.icon}</span>
                                        <h4 className="home-services-card-title">{service.title}</h4>
                                        <p className="home-services-card-text">{service.description}</p>
                                        <ul className="home-services-points">
                                            {service.points.map((point) => (
                                                <li key={point}>
                                                    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                                                    <circle cx="12" cy="12" r="11" fill="currentColor" />
                                                    <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                                    {point}
                                                </li>
                                            ))}
                                        </ul>
                                        <span className="home-services-actions">
                                            <Link href={`/quote/?service=${encodeURIComponent(service.title)}`} className="home-services-btn home-services-btn--primary">
                                                {service.cta}
                                                <Arrow size={16} />
                                            </Link>
                                            <Link href={service.href} className="home-services-btn home-services-btn--ghost">
                                                {service.secondary}
                                            </Link>
                                        </span>
                                    </span>
                                </article>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
