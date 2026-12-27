export type CatalogService = { label: string; href: string; desc: string };
export type CatalogGroup = { title: string; links: CatalogService[] };

export const KLAVIYO_SERVICES: CatalogService[] = [
    { label: "Klaviyo Account Setup", href: "/klaviyo-account-setup/", desc: "Full onboarding, integrations and list migration" },
    { label: "Flow Setup & Optimize", href: "/klaviyo-flow-setup/", desc: "Welcome, cart, browse and post-purchase flows" },
    { label: "Account Audit", href: "/klaviyo-account-audit/", desc: "30+ point Klaviyo and retention audit" },
    { label: "Sign-Up/Pop-Up Forms", href: "/klaviyo-signup-forms/", desc: "Pop-ups and data capture forms" },
    { label: "SMS Campaigns", href: "/klaviyo-sms-campaigns/", desc: "VIP SMS alerts and integrated automated flows" },
];

export const EMAIL_SERVICES: CatalogService[] = [
    { label: "Email Design", href: "/html-email-design/", desc: "Mobile-first, on-brand Figma email layouts" },
    { label: "Email Development", href: "/html-email-template-development/", desc: "Hand-coded HTML tested in 50+ email clients" },
    { label: "Email Deliverability", href: "/email-deliverability/", desc: "SPF, DKIM, DMARC and primary inbox placement" },
    { label: "Email Campaigns", href: "/klaviyo-campaign-management/", desc: "Full campaign strategy, copy, build and send" },
    { label: "Email Automations", href: "/email-automations/", desc: "Lifecycle sequences on any ESP or platform" },
];

export const OTHER_SERVICES: CatalogService[] = [
    { label: "Social Media Management", href: "/social-media-management/", desc: "Branded posts, captions and scheduling" },
    { label: "SEO", href: "/seo-aeo-geo-services/", desc: "Technical SEO, AEO and GEO" },
    { label: "Shopify Store Development", href: "/shopify-development/", desc: "Theme work, speed and Klaviyo integration" },
];

export const PRIMARY_SERVICE_GROUPS: CatalogGroup[] = [
    { title: "Klaviyo Management", links: KLAVIYO_SERVICES },
    { title: "Email Marketing", links: EMAIL_SERVICES },
    { title: "Other Services", links: OTHER_SERVICES },
];

export const ALL_PRIMARY_SERVICES = [...KLAVIYO_SERVICES, ...EMAIL_SERVICES, ...OTHER_SERVICES];
