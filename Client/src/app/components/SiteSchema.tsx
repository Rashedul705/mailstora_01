import { getSeoSettings } from "@/lib/seo";

const SITE = "https://mailstora.com";

// Keep "</script>" out of inline JSON-LD
const safe = (o: unknown) => JSON.stringify(o).replace(/</g, "\\u003c");

/**
 * Site-wide knowledge graph (Organization, founder, WebSite) from Admin › SEO › General Settings,
 * plus any custom JSON-LD added to the current page in Admin › SEO › Pages.
 * Page-specific schema built into each page (Service, FAQPage, BlogPosting...) still renders from the page itself.
 */
export default async function SiteSchema() {
    // Site-wide graph only. Reading the request path here would make every page dynamic (no-store).
    const settings = await getSeoSettings();
    const o = (settings.organization || {}) as Record<string, string | string[]>;
    const str = (k: string) => (typeof o[k] === "string" ? (o[k] as string) : "");
    const sameAs = Array.isArray(o.sameAs) ? (o.sameAs as string[]).filter(Boolean) : [];

    const address = str("city") || str("street")
        ? {
              "@type": "PostalAddress",
              streetAddress: str("street") || undefined,
              addressLocality: str("city") || undefined,
              addressRegion: str("region") || undefined,
              postalCode: str("postalCode") || undefined,
              addressCountry: str("country") || undefined,
          }
        : str("country")
          ? { "@type": "PostalAddress", addressCountry: str("country") }
          : undefined;

    const graph = [
        {
            "@type": "Person",
            "@id": `${SITE}/#founder`,
            name: str("founderName") || "Rashedul Islam",
            jobTitle: str("founderTitle") || undefined,
            knowsAbout: ["Klaviyo", "Klaviyo flows", "Klaviyo campaigns", "Klaviyo automation", "Klaviyo list segmentation", "Ecommerce email revenue", "HTML email development", "HTML email design", "Outlook email rendering"],
            image: str("founderImage") || undefined,
            worksFor: { "@id": `${SITE}/#mailstora` },
            sameAs: sameAs.length ? sameAs : undefined,
        },
        {
            // Always an Organization (the agency entity); the admin-chosen business type is added alongside
            "@type": !str("type") || str("type") === "Organization" ? "Organization" : ["Organization", str("type")],
            alternateName: "MailStora Klaviyo and Email Agency",
            "@id": `${SITE}/#mailstora`,
            name: str("name") || "MailStora",
            url: str("url") || `${SITE}/`,
            logo: str("logo") || undefined,
            image: str("logo") || undefined,
            description: str("description") || undefined,
            email: str("email") || undefined,
            telephone: str("phone") || undefined,
            priceRange: !str("priceRange") || str("priceRange") === "$$" ? "Custom quote" : str("priceRange"),
            address,
            areaServed: "Worldwide",
            ...(str("email") ? { contactPoint: { "@type": "ContactPoint", contactType: "sales", email: str("email"), availableLanguage: ["English", "Bengali"], areaServed: "Worldwide" } } : {}),
            slogan: "Klaviyo flows and campaigns that recover sales and grow repeat revenue",
            knowsAbout: ["Klaviyo", "Klaviyo flows", "Klaviyo campaigns", "Klaviyo automation", "Klaviyo list segmentation", "Klaviyo email templates", "Ecommerce email revenue", "HTML email development", "HTML email design", "Outlook email rendering", "Mailchimp", "HubSpot", "HTML email signatures", "Figma to HTML email"],
            hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Klaviyo Management, Email Marketing and other services",
                itemListElement: [
                    ["Klaviyo Account Setup", "/klaviyo-account-setup/"],
                    ["Flow Setup & Optimize", "/klaviyo-flow-setup/"],
                    ["Klaviyo Account Audit", "/klaviyo-account-audit/"],
                    ["Sign-Up/Pop-Up Forms", "/klaviyo-signup-forms/"],
                    ["SMS Campaigns", "/klaviyo-sms-campaigns/"],
                    ["Email Design", "/html-email-design/"],
                    ["Email Development", "/html-email-template-development/"],
                    ["Email Deliverability", "/email-deliverability/"],
                    ["Email Campaigns", "/klaviyo-campaign-management/"],
                    ["Email Automations", "/email-automations/"],
                    ["Social Media Management", "/social-media-management/"],
                    ["SEO", "/seo-aeo-geo-services/"],
                    ["Shopify Store Development", "/shopify-development/"],
                    ["HTML Email Signature Design", "/html-email-signature-design/"],
                    ["White-Label Email Development", "/white-label-email-development/"],
                ].map(([name, url]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, url: `${SITE}${url}` }, priceSpecification: { "@type": "PriceSpecification", description: "Custom quote" } })),
            },
            founder: { "@id": `${SITE}/#founder` },
            sameAs: sameAs.length ? sameAs : undefined,
            ...(str("ratingValue") && str("ratingCount")
                ? { aggregateRating: { "@type": "AggregateRating", ratingValue: str("ratingValue"), reviewCount: str("ratingCount"), bestRating: "5" } }
                : {}),
        },
        {
            "@type": "WebSite",
            "@id": `${SITE}/#website`,
            url: `${SITE}/`,
            name: str("name") || "MailStora",
            publisher: { "@id": `${SITE}/#mailstora` },
        },
    ];

    return (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safe({ "@context": "https://schema.org", "@graph": graph }) }} />
    );
}
