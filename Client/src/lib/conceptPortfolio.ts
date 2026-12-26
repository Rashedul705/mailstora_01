// Fictional concept emails shipped with the site so the portfolio is outreach-ready
// even when the database has not been reseeded. These are not client projects.

export type ConceptProject = {
    _id: string;
    slug: string;
    title: string;
    clientName: string;
    type: string;
    esp: string;
    industry: string;
    year: string;
    emailType: string;
    shortDescription: string;
    fullDescription: string;
    whatWasIncluded: string;
    coverImage: string;
    desktopImages: string[];
    mobileImages: string[];
    desktopSize: { width: number; height: number };
    mobileSize: { width: number; height: number };
    liveHtml: string;
    ogImage: string;
    compatibility: string[];
    tags: string[];
    concept: true;
    featuredOnLanding: boolean;
    sortOrder: number;
    status: "published";
    metaTitle: string;
    metaDescription: string;
};

const base = (slug: string) => `/portfolio/concept/${slug}`;

export const CONCEPT_PROJECTS: ConceptProject[] = [
    {
        _id: "concept-brindlemark",
        slug: "brindlemark-black-friday",
        title: "Brindlemark Black Friday Sale Email",
        clientName: "Brindlemark",
        type: "Email Template",
        esp: "Klaviyo",
        industry: "Outdoor",
        year: "2026",
        emailType: "Promotional campaign",
        shortDescription: "Concept design for a deadline-led Black Friday email: a dark sale hero, a four-product grid, and one clear end-of-sale button.",
        fullDescription: "Goal: give an outdoor brand a Black Friday email that still reads as a product story, not a wall of discounts. The layout opens with the offer and the Monday deadline, then a four-up product grid (jacket, pack, tent, bottle) and a single closing call to action.\nThe HTML is a 600px table layout with inline CSS, VML bulletproof buttons for Outlook, and sections that stack to a single column on phones. Colours are locked so the dark sale palette does not invert into an unreadable mess.",
        whatWasIncluded: "600px table-based HTML\nVML bulletproof buttons\nMobile stacking for the product grid\nKlaviyo-ready sections\nConcept design, not a client project",
        coverImage: `${base("brindlemark-black-friday")}/thumb.webp`,
        desktopImages: [`${base("brindlemark-black-friday")}/desktop.webp`],
        mobileImages: [`${base("brindlemark-black-friday")}/mobile.webp`],
        desktopSize: { width: 1200, height: 5238 },
        mobileSize: { width: 750, height: 7084 },
        liveHtml: `${base("brindlemark-black-friday")}/email.html`,
        ogImage: `${base("brindlemark-black-friday")}/og.jpg`,
        compatibility: ["Gmail", "Outlook", "Apple Mail", "iOS Mail"],
        tags: ["outdoor", "promotional campaign", "black friday", "Klaviyo-ready"],
        concept: true,
        featuredOnLanding: true,
        sortOrder: -30,
        status: "published",
        metaTitle: "Brindlemark Black Friday Email | MailStora",
        metaDescription: "Concept Black Friday email for Brindlemark: table-based HTML, VML bulletproof buttons, and a product grid that stacks on mobile.",
    },
    {
        _id: "concept-tessarine",
        slug: "tessarine-order-confirmation",
        title: "Tessarine Order Confirmation Email",
        clientName: "Tessarine",
        type: "Email Template",
        esp: "Shopify",
        industry: "Home",
        year: "2026",
        emailType: "Transactional",
        shortDescription: "Concept design for a ceramics order confirmation: order number, line items, and delivery details in a calm table layout.",
        fullDescription: "Goal: make an order confirmation feel like the brand, not a system receipt. Tessarine's email leads with the order number, then the pieces in the order, a delivery note, and a quiet path back to the atelier.\nBuilt as 600px nested tables with inline CSS, VML bulletproof buttons, and rows that stack on a phone so product photos and quantities stay paired. It is written so a store can drop in order-merge tags.",
        whatWasIncluded: "600px table-based HTML\nVML bulletproof buttons\nStacked line items on mobile\nShopify notification structure\nConcept design, not a client project",
        coverImage: `${base("tessarine-order-confirmation")}/thumb.webp`,
        desktopImages: [`${base("tessarine-order-confirmation")}/desktop.webp`],
        mobileImages: [`${base("tessarine-order-confirmation")}/mobile.webp`],
        desktopSize: { width: 1200, height: 4484 },
        mobileSize: { width: 750, height: 4986 },
        liveHtml: `${base("tessarine-order-confirmation")}/email.html`,
        ogImage: `${base("tessarine-order-confirmation")}/og.jpg`,
        compatibility: ["Gmail", "Outlook", "Apple Mail", "Yahoo Mail"],
        tags: ["home", "transactional", "order confirmation", "Shopify-ready"],
        concept: true,
        featuredOnLanding: true,
        sortOrder: -29,
        status: "published",
        metaTitle: "Tessarine Order Confirmation Email | MailStora",
        metaDescription: "Concept order confirmation for Tessarine ceramics: table layout, bulletproof buttons, and line items that stack cleanly on mobile.",
    },
    {
        _id: "concept-saffrowe",
        slug: "saffrowe-beauty-welcome",
        title: "Saffrowe Beauty Welcome Email",
        clientName: "Saffrowe",
        type: "Email Template",
        esp: "Klaviyo",
        industry: "Beauty",
        year: "2026",
        emailType: "Welcome",
        shortDescription: "Concept design for a welcome email: a first-order offer, a three-step ritual, and one button into the shop.",
        fullDescription: "Goal: welcome a new subscriber with the offer and the routine, without a long sales page. Saffrowe opens on the 10% gift, then three ritual steps (cleanse, treat, protect) and a single shop button.\nThe file is 600px table HTML with inline CSS, VML bulletproof buttons, and a step row that stacks on mobile. Sections are separated so a Klaviyo welcome flow can edit the offer without touching the layout.",
        whatWasIncluded: "600px table-based HTML\nVML bulletproof buttons\nThree-step row that stacks on mobile\nKlaviyo welcome-flow sections\nConcept design, not a client project",
        coverImage: `${base("saffrowe-beauty-welcome")}/thumb.webp`,
        desktopImages: [`${base("saffrowe-beauty-welcome")}/desktop.webp`],
        mobileImages: [`${base("saffrowe-beauty-welcome")}/mobile.webp`],
        desktopSize: { width: 1200, height: 5684 },
        mobileSize: { width: 750, height: 6944 },
        liveHtml: `${base("saffrowe-beauty-welcome")}/email.html`,
        ogImage: `${base("saffrowe-beauty-welcome")}/og.jpg`,
        compatibility: ["Gmail", "Outlook", "Apple Mail", "iOS Mail"],
        tags: ["beauty", "welcome", "Klaviyo-ready"],
        concept: true,
        featuredOnLanding: true,
        sortOrder: -28,
        status: "published",
        metaTitle: "Saffrowe Beauty Welcome Email | MailStora",
        metaDescription: "Concept welcome email for Saffrowe: table-based HTML, VML bulletproof buttons, and a three-step ritual that stacks on mobile.",
    },
    {
        _id: "concept-ardentyne",
        slug: "ardentyne-abandoned-cart",
        title: "Ardentyne Abandoned Cart Email",
        clientName: "Ardentyne",
        type: "Email Template",
        esp: "Klaviyo",
        industry: "Audio",
        year: "2026",
        emailType: "Abandoned cart",
        shortDescription: "Concept design for a headphone cart reminder: the product left behind, why it is worth finishing, and a dark-mode-aware button.",
        fullDescription: "Goal: bring a high-consideration headphone back to checkout without shouting. Ardentyne shows the Halo 2 still in the cart, a short reason to come back, and one button.\nCoded as 600px tables with inline CSS, VML bulletproof buttons, and a product row that stacks on mobile. Dark-mode styles keep the background and type readable when a client inverts the message.",
        whatWasIncluded: "600px table-based HTML\nVML bulletproof buttons\nDark-mode-aware colours\nCart row that stacks on mobile\nConcept design, not a client project",
        coverImage: `${base("ardentyne-abandoned-cart")}/thumb.webp`,
        desktopImages: [`${base("ardentyne-abandoned-cart")}/desktop.webp`],
        mobileImages: [`${base("ardentyne-abandoned-cart")}/mobile.webp`],
        desktopSize: { width: 1200, height: 4130 },
        mobileSize: { width: 750, height: 5264 },
        liveHtml: `${base("ardentyne-abandoned-cart")}/email.html`,
        ogImage: `${base("ardentyne-abandoned-cart")}/og.jpg`,
        compatibility: ["Gmail", "Outlook", "Apple Mail", "iOS Mail"],
        tags: ["audio", "abandoned cart", "dark mode", "Klaviyo-ready"],
        concept: true,
        featuredOnLanding: false,
        sortOrder: -27,
        status: "published",
        metaTitle: "Ardentyne Abandoned Cart Email | MailStora",
        metaDescription: "Concept abandoned-cart email for Ardentyne headphones: table layout, bulletproof buttons, mobile stacking, and dark-mode-aware colour.",
    },
    {
        _id: "concept-orsolane",
        slug: "orsolane-fashion-launch",
        title: "Orsolane Winter Capsule Launch Email",
        clientName: "Orsolane",
        type: "Email Template",
        esp: "Klaviyo",
        industry: "Fashion",
        year: "2026",
        emailType: "Product launch",
        shortDescription: "Concept design for a fashion launch: an editorial hero and three looks, set in a quiet 600px table.",
        fullDescription: "Goal: announce the Winter 26 capsule the way a lookbook would, inside an inbox. Orsolane leads with the campaign image, then coat, knit, and trouser, each with its own button.\nThe HTML is 600px tables with inline CSS and VML bulletproof buttons. The three looks sit side by side on desktop and stack on a phone so each photo stays full width.",
        whatWasIncluded: "600px table-based HTML\nVML bulletproof buttons\nLook row that stacks on mobile\nKlaviyo-ready blocks\nConcept design, not a client project",
        coverImage: `${base("orsolane-fashion-launch")}/thumb.webp`,
        desktopImages: [`${base("orsolane-fashion-launch")}/desktop.webp`],
        mobileImages: [`${base("orsolane-fashion-launch")}/mobile.webp`],
        desktopSize: { width: 1200, height: 5642 },
        mobileSize: { width: 750, height: 7406 },
        liveHtml: `${base("orsolane-fashion-launch")}/email.html`,
        ogImage: `${base("orsolane-fashion-launch")}/og.jpg`,
        compatibility: ["Gmail", "Outlook", "Apple Mail", "iOS Mail"],
        tags: ["fashion", "product launch", "Klaviyo-ready"],
        concept: true,
        featuredOnLanding: false,
        sortOrder: -26,
        status: "published",
        metaTitle: "Orsolane Winter Capsule Email | MailStora",
        metaDescription: "Concept fashion launch email for Orsolane: editorial hero, three looks, table-based HTML, and buttons that stack on mobile.",
    },
    {
        _id: "concept-pallimar",
        slug: "pallimar-saas-newsletter",
        title: "Pallimar SaaS Newsletter Email",
        clientName: "Pallimar",
        type: "Email Template",
        esp: "HubSpot",
        industry: "SaaS",
        year: "2026",
        emailType: "Newsletter",
        shortDescription: "Concept design for a finance-ops newsletter: one stat, a chart, and a short workflow note in a scannable table.",
        fullDescription: "Goal: a monthly newsletter a finance lead can skim. The Close Report leads with one number (close in 4.2 days), then a chart and a workflow note, with a text-only view-in-browser line.\nCoded as 600px tables with inline CSS and VML bulletproof buttons. The chart and copy stack on mobile, and modules are split so a HubSpot editor can swap the issue's stat without rebuilding the shell.",
        whatWasIncluded: "600px table-based HTML\nVML bulletproof buttons\nChart and copy that stack on mobile\nHubSpot-ready modules\nConcept design, not a client project",
        coverImage: `${base("pallimar-saas-newsletter")}/thumb.webp`,
        desktopImages: [`${base("pallimar-saas-newsletter")}/desktop.webp`],
        mobileImages: [`${base("pallimar-saas-newsletter")}/mobile.webp`],
        desktopSize: { width: 1200, height: 5440 },
        mobileSize: { width: 750, height: 5840 },
        liveHtml: `${base("pallimar-saas-newsletter")}/email.html`,
        ogImage: `${base("pallimar-saas-newsletter")}/og.jpg`,
        compatibility: ["Gmail", "Outlook", "Apple Mail", "Yahoo Mail"],
        tags: ["saas", "newsletter", "HubSpot-ready"],
        concept: true,
        featuredOnLanding: false,
        sortOrder: -25,
        status: "published",
        metaTitle: "Pallimar SaaS Newsletter Email | MailStora",
        metaDescription: "Concept SaaS newsletter for Pallimar: one stat, a chart, table-based HTML, bulletproof buttons, and modules that stack on mobile.",
    },
];

const bySlug = new Map(CONCEPT_PROJECTS.map((p) => [p.slug, p]));

export function getConceptProject(slug: string) {
    return bySlug.get(slug);
}

/** Public listings show real client work only. Studio concepts stay in the data files and admin. */
export function mergeConceptFirst<T extends { slug?: string; clientName?: string; concept?: boolean; tags?: string[] }>(items: T[]): T[] {
    return mergeClientWorkFirst(items);
}

export function mergeClientWorkFirst<T extends { slug?: string; clientName?: string; concept?: boolean; tags?: string[] }>(items: T[]): T[] {
    const slugs = new Set(CONCEPT_PROJECTS.map((p) => p.slug));
    const client = items.filter((i) => i.slug && !slugs.has(i.slug) && !i.concept && !/^concept design$/i.test(String(i.clientName || "").trim()) && !(i.tags || []).some((tag) => /concept design/i.test(String(tag))));
    const illustrated = (item: T) => String((item as { coverImage?: string }).coverImage || "").includes("/images/media/cropped/service-");
    const realLayouts = client.filter((item) => !illustrated(item));
    const serviceArt = client.filter(illustrated);
    return [...realLayouts, ...serviceArt];
}
