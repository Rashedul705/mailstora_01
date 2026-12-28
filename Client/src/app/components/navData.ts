// Site navigation shared by the header mega menu and the footer.
import { PRIMARY_SERVICE_GROUPS } from "@/lib/serviceCatalog";

export type NavLink = { label: string; href: string; desc?: string };
export type NavGroup = { title: string; links: NavLink[] };

export const SERVICE_GROUPS: NavGroup[] = [
    {
        title: "Klaviyo Management",
        links: PRIMARY_SERVICE_GROUPS[0].links,
    },
    {
        title: "Email Marketing",
        links: PRIMARY_SERVICE_GROUPS[1].links,
    },
    {
        title: "Other Services",
        links: [
            ...PRIMARY_SERVICE_GROUPS[2].links,
            { label: "HTML Email Signatures", href: "/html-email-signature-design/", desc: "Clickable, on-brand signatures" },
            { label: "White-Label Email Development", href: "/white-label-email-development/", desc: "Email production under your agency brand" },
        ],
    },
];

export const RESOURCE_LINKS: NavLink[] = [
    { label: "About", href: "/about/", desc: "The founder and our story" },
    { label: "Contact", href: "/contact/", desc: "Get in touch with the team" },
    { label: "Case Studies", href: "/case-studies/", desc: "Real projects and their results" },
    { label: "Blog", href: "/blog/", desc: "HTML email tips and guides" },
    { label: "Free Tools", href: "/tools/", desc: "Email size checker and Klaviyo ROI calculator" },
    { label: "FAQs", href: "/faq/", desc: "Answers to common questions" },
]

export const COMPANY_LINKS: NavLink[] = [
    { label: "About", href: "/about/" },
    { label: "All Services", href: "/services/" },
    { label: "Pricing", href: "/pricing/" },
    { label: "Portfolio", href: "/portfolio/" },
    { label: "Case Studies", href: "/case-studies/" },
    { label: "Client Reviews", href: "/reviews/" },
    { label: "White-Label for Agencies", href: "/white-label-email-development/" },
    { label: "Blog", href: "/blog/" },
    { label: "Free Tools", href: "/tools/" },
    { label: "FAQ", href: "/faq/" },
];
