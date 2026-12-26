import { siteConfig } from "../../utils/siteConfig";
import { loadSiteSettings } from "@/lib/siteSettings";

export const revalidate = 3600;

export function llmsBody() {
    const { founder, upwork, stats } = siteConfig;
    const S = "https://mailstora.com";
    return `# MailStora

> MailStora is a founder-led HTML email agency based in ${upwork.location}, led by ${founder.name}. It designs and hand-codes responsive, Outlook-tested HTML email templates, builds Klaviyo flows, campaigns, list segments and custom Klaviyo HTML templates, and designs HTML email signatures for ecommerce brands, SaaS companies and marketing agencies worldwide.

## Key facts
- Type: Founder-led HTML email design, development and Klaviyo agency
- Founder: ${founder.name}, ${stats.yearsExperience} years of HTML email development
- Location: ${upwork.location}; works remotely with clients in the US, UK, Europe and Australia
- Work delivered: ${stats.templatesBuilt} email templates for ${stats.clientsServed} clients
- Upwork: ${upwork.badge}, ${upwork.jobSuccess} Job Success, ${upwork.rating}/5 from ${upwork.reviews} reviews, ${stats.upworkHours} hours
- Typical delivery: ${stats.turnaround} for a single template
- Testing: every email is tested in 50+ email clients (Gmail, Outlook 2016/2019/365, new Outlook, Apple Mail, iOS Mail, Yahoo Mail, Samsung Email), in light and dark mode
- Platforms: Klaviyo, Mailchimp, HubSpot, Salesforce Marketing Cloud, Brevo, ActiveCampaign, Campaign Monitor, Omnisend, Shopify, Zoho Campaigns, MailerLite
- Contact: ${founder.email}

## Pricing
- Custom HTML email template or designed template: from $40
- HTML email signature: from $25
- Standard package (3 templates + 1 signature): $149
- Klaviyo flows, campaigns, segmentation and larger projects: quoted per project, usually within 24 hours
- One-time project fees, no subscriptions; revision rounds included

## Core services
- [HTML email design](${S}/html-email-design/): layouts designed from a brand guide, Figma file or brief, then coded for every inbox
- [HTML email template development](${S}/html-email-template-development/): hand-coded, responsive templates ready for any email platform
- [Klaviyo flow setup](${S}/klaviyo-flow-setup/): welcome, abandoned cart, browse abandonment, post-purchase and win-back flows
- [Klaviyo campaign management](${S}/klaviyo-campaign-management/): campaigns, list segmentation, A/B tests and scheduling
- [Klaviyo email templates](${S}/klaviyo-email-templates/): custom Klaviyo HTML templates with editable blocks and dynamic product content

## Other email services
- [Figma to HTML email](${S}/figma-to-html-email/): Figma, PSD or Adobe XD designs converted to pixel-perfect HTML email
- [Mailchimp email templates](${S}/mailchimp-email-templates/): coded Mailchimp templates with editable regions and merge tags
- [HubSpot email templates](${S}/hubspot-email-templates/): drag-and-drop HubSpot templates with reusable HubL modules
- [Newsletter email templates](${S}/newsletter-email-templates/): modular newsletter templates reused every issue
- [Transactional email templates](${S}/transactional-email-templates/): order, shipping, password reset and receipt emails
- [Outlook email rendering fix](${S}/outlook-email-rendering-fix/): emails broken in Outlook or dark mode tested and fixed
- [HTML email signature design](${S}/html-email-signature-design/): clickable signatures for individuals and teams
- [Gmail email signature](${S}/gmail-email-signature/) and [Outlook email signature](${S}/outlook-email-signature/)
- [White-label email development](${S}/white-label-email-development/): email development under an agency's brand, NDA on request

## FAQ
- Turnaround: most templates and signatures in ${stats.turnaround}; Klaviyo flows and multi-email projects usually 3 to 5 days
- ESP support: Klaviyo, Mailchimp, HubSpot, Brevo, ActiveCampaign, Campaign Monitor, Omnisend, MailerLite and other platforms that accept custom HTML
- Outlook: table-based HTML with Outlook-specific fixes, tested in Outlook 2016, 2019, 365 and the new Outlook
- Dark mode: colours, logos and images checked so the email stays readable
- Design: if you have no Figma file, the layout can be designed from your brand guide
- Pricing: templates from $40, signatures from $25, Klaviyo work quoted per project
- Contact: ${founder.email}, [quote](${S}/quote/), [consultation](${S}/schedule/)

## Growth services
- [SEO, AEO and GEO services](${S}/seo-aeo-geo-services/)
- [Performance marketing](${S}/performance-marketing/)
- [Shopify development](${S}/shopify-development/)
- [Social media management](${S}/social-media-management/)
- [All services](${S}/services/) and [Pricing](${S}/pricing/)

## Case studies
- [All case studies](${S}/case-studies/)
- [Canadian Choice: campaign email rebuilt for Outlook, 38% open rate](${S}/case-studies/canadian-choice-windows-doors/)
- [TechFlow: onboarding completion up 121% with a Klaviyo flow](${S}/case-studies/saas-onboarding-sequence/)
- [Urban Vogue: Klaviyo product grid, $6.3k campaign revenue](${S}/case-studies/e-commerce-seasonal-promo/)
- [Apex Financial: one HTML signature for 50+ employees](${S}/case-studies/corporate-email-signature/)

## Guides
- [How to fix HTML emails that break in Outlook](${S}/blog/fix-html-emails-breaking-in-outlook/)
- [Klaviyo abandoned cart flow](${S}/blog/klaviyo-abandoned-cart-flow/)
- [Figma to HTML email handoff checklist](${S}/blog/figma-to-html-email-handoff-checklist/)
- [How much a custom HTML email template costs](${S}/blog/html-email-template-cost/)
- [Dark mode email design](${S}/blog/dark-mode-email-design/)
- [HTML email testing checklist](${S}/blog/email-testing-checklist/)
- [Custom HTML templates in Klaviyo](${S}/blog/klaviyo-custom-html-template/)

## Company
- [About MailStora](${S}/about/)
- [Portfolio](${S}/portfolio/)
- [Client reviews](${S}/reviews/)
- [FAQ](${S}/faq/)
- [Blog](${S}/blog/)
- [Contact](${S}/contact/) and [free quote](${S}/quote/)

## Profiles
- [Upwork](${founder.socials.upwork})
- [LinkedIn (founder)](${founder.socials.linkedin})
- [Fiverr](${founder.socials.fiverr})
`;
}

// Plain-text summary for AI assistants (llmstxt.org format).
export async function GET() {
    await loadSiteSettings();
    return new Response(llmsBody(), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
