import type { Metadata } from "next";
import { OG_IMAGE } from "./seo";
import { siteConfig } from "../utils/siteConfig";

const SITE = "https://mailstora.com";

type Spec = { title: string; description: string; keywords: string[]; image?: string; imageAlt?: string; noindex?: boolean };

// Titles <= 60 characters and descriptions <= 160, primary keyword first.
// Built lazily so values from Admin › Site Settings are used.
const SPECS = (): Record<string, Spec> => {
    const { stats, upwork, founder } = siteConfig;
    return {
        "/services/": {
            title: "Klaviyo Management & Email Marketing | MailStora",
            description: "Klaviyo Management and Email Marketing, plus Shopify store development, social media and SEO. Every MailStora service is a custom quote.",
            keywords: ["Klaviyo management", "email marketing services", "Klaviyo flow setup", "email deliverability", "Shopify store development", "SEO services"],
        },
        "/about/": {
            title: "About MailStora: Founder-Led HTML Email Agency",
            description: `MailStora is a founder-led HTML email and Klaviyo agency led by ${founder.name}. ${stats.yearsExperience} years, ${upwork.badge} on Upwork.`,
            keywords: ["about MailStora", "HTML email development agency", founder.name, "email developer Bangladesh", "founder-led email agency"],
        },
        "/pricing/": {
            title: "Custom Quote Pricing for Email & Klaviyo | MailStora",
            description: `MailStora pricing is a custom quote, discussed per project for HTML email templates, signatures and Klaviyo work. No subscriptions, delivered in ${stats.turnaround}.`,
            keywords: ["HTML email template pricing", "email template cost", "email signature price", "Klaviyo setup cost", "email development pricing"],
        },
        "/portfolio/": {
            title: "Klaviyo Flows, Campaigns & Email Portfolio | MailStora",
            description: "MailStora portfolio of Klaviyo flows, campaigns, automation and HTML email work for ecommerce brands, tested in Gmail, Outlook and Apple Mail.",
            keywords: ["Klaviyo portfolio", "Klaviyo flow examples", "Klaviyo campaign examples", "HTML email portfolio", "email automation examples"],
        },
        "/blog/": {
            title: "HTML Email & Klaviyo Blog: Guides and Tips | MailStora",
            description: "Guides on HTML email development, Outlook rendering fixes, Klaviyo flows and email signatures, written by the MailStora email development team.",
            keywords: ["HTML email blog", "email development guides", "Outlook email tips", "Klaviyo tips", "email marketing blog"],
        },
        "/reviews/": {
            title: "MailStora Reviews: HTML Email & Klaviyo Clients",
            description: `MailStora client reviews for HTML email templates, signatures and Klaviyo work. Rated ${upwork.rating}/5 across ${upwork.reviews} Upwork reviews, ${upwork.jobSuccess} Job Success.`,
            keywords: ["MailStora reviews", "HTML email developer reviews", "Klaviyo expert reviews", "email template service reviews"],
        },
        "/faq/": {
            title: "HTML Email Development FAQ: Klaviyo, Pricing | MailStora",
            description: "Answers to common questions about HTML email templates, Outlook compatibility, Klaviyo flows, email signatures, pricing, delivery and how MailStora works.",
            keywords: ["HTML email FAQ", "email template questions", "Klaviyo FAQ", "email signature FAQ", "MailStora FAQ"],
        },
        "/contact/": {
            title: "Contact MailStora: HTML Email & Klaviyo Agency",
            description: "Contact MailStora about HTML email templates, Klaviyo flows or email signatures. WhatsApp, email, Upwork or the form, with a reply within 2 to 4 hours.",
            keywords: ["contact MailStora", "hire HTML email developer", "hire Klaviyo expert", "email development agency contact"],
        },
        "/quote/": {
            title: "Free Quote for HTML Email Development | MailStora",
            description: "Get a free quote for HTML email templates, Figma to HTML, Klaviyo flows, campaigns or email signatures. Clear price and timeline within 24 hours.",
            keywords: ["HTML email development quote", "email template quote", "Klaviyo setup quote", "email signature quote"],
        },
        "/schedule/": {
            title: "Book a Free Email Development Consultation | MailStora",
            description: "Book a free consultation with MailStora about HTML emails, Klaviyo setup or email signatures, and get expert advice before you commit.",
            keywords: ["email development consultation", "Klaviyo consultation", "free email marketing consultation"],
        },
        "/case-studies/": {
            title: "Email Development Case Studies | MailStora",
            description: "Email development case studies from MailStora: real HTML email, Klaviyo and Outlook projects with the challenge, solution and measured results.",
            keywords: ["email development case studies", "HTML email case study", "Klaviyo case study", "email template results"],
        },
        "/privacy/": {
            title: "Privacy Policy | MailStora",
            description: "How MailStora collects, uses, stores and protects personal information from website visitors, quote requests and client projects, and your data rights.",
            keywords: ["MailStora privacy policy"],
        },
        "/terms/": {
            title: "Terms & Conditions | MailStora",
            description: "Terms for MailStora's HTML email development services: quotes, payment, delivery, revisions, file ownership, platform access, warranties and cancellations.",
            keywords: ["MailStora terms and conditions"],
        },
        "/tools/": {
            title: "Free Email & Klaviyo Tools | MailStora",
            description: "Free MailStora tools: a Gmail HTML email size checker and a Klaviyo email revenue calculator. Client-side, no account required.",
            keywords: ["email size checker", "Gmail clipping tool", "Klaviyo ROI calculator", "email revenue calculator"],
        },
        "/tools/email-size-checker/": {
            title: "Gmail Clipping & HTML Email Size Checker | MailStora",
            description: "Paste HTML or upload a file to measure UTF-8 size against Gmail's 102 KB clipping limit, with a Safe, Warning or Clipped gauge and bloat flags.",
            keywords: ["Gmail clipping checker", "HTML email size", "102 KB email limit", "email HTML size checker"],
        },
        "/tools/klaviyo-roi-calculator/": {
            title: "Klaviyo Email Revenue & Flow ROI Calculator | MailStora",
            description: "Estimate Klaviyo email revenue opportunity from store revenue, list size, AOV and current email share, split across flows and campaigns. Free tool.",
            keywords: ["Klaviyo ROI calculator", "email revenue calculator", "Klaviyo flow revenue", "Shopify email revenue"],
        },
    };
};

/** Full metadata for a static page: title, description, keywords, canonical, Open Graph and Twitter card. */
export function pageMeta(path: string): Metadata {
    const s = SPECS()[path];
    const url = `${SITE}${path}`;
    const image = s.image
        ? { url: `${SITE}${s.image}`, width: OG_IMAGE.width, height: OG_IMAGE.height, alt: s.imageAlt || s.title }
        : OG_IMAGE;
    return {
        title: s.title,
        description: s.description,
        keywords: s.keywords,
        alternates: { canonical: url },
        openGraph: { type: "website", siteName: "MailStora", locale: "en_US", title: s.title, description: s.description, url, images: [image] },
        twitter: { card: "summary_large_image", title: s.title, description: s.description, images: [image.url] },
    };
}
