import { siteConfig } from "../../utils/siteConfig";
import { loadSiteSettings } from "@/lib/siteSettings";
import { fetchAllBlogPosts } from "@/lib/blogPosts";
import { ALL_PRIMARY_SERVICES } from "@/lib/serviceCatalog";

export const revalidate = 3600;

export async function llmsBody() {
    const { founder, upwork, stats } = siteConfig;
    const S = "https://mailstora.com";
    const posts = await fetchAllBlogPosts();
    const guides = posts.map((p) => `- [${p.title}](${S}/blog/${p.slug}/)${p.excerpt ? `: ${p.excerpt}` : ""}`).join("\n");
    const services = ALL_PRIMARY_SERVICES.map((s) => `- [${s.label}](${S}${s.href}): ${s.desc}. Custom quote.`).join("\n");
    return `# MailStora

> MailStora is a founder-led Klaviyo and email agency based in ${upwork.location}, led by ${founder.name}. It provides Klaviyo Management and Email Marketing for ecommerce brands, plus Shopify store development, social media management and SEO. Every project is a custom quote.

## Key facts
- Type: Founder-led Klaviyo flows, campaigns and ecommerce email agency
- Primary offer: Klaviyo automation, segmented campaigns and deliverability-safe custom templates
- Founder: ${founder.name}, ${stats.yearsExperience} years of HTML email development
- Location: ${upwork.location}; works remotely with clients in the US, UK, Europe and Australia
- Work delivered: ${stats.templatesBuilt} email templates for ${stats.clientsServed} clients
- Upwork: ${upwork.badge}, ${upwork.jobSuccess} Job Success, ${upwork.rating}/5 from ${upwork.reviews} reviews, ${stats.upworkHours} hours
- Typical delivery: ${stats.turnaround} for a single template
- Testing: every email is tested in 50+ email clients (Gmail, Outlook 2016/2019/365, new Outlook, Apple Mail, iOS Mail, Yahoo Mail, Samsung Email), in light and dark mode
- Platforms: Klaviyo, Mailchimp, HubSpot, Salesforce Marketing Cloud, Brevo, ActiveCampaign, Campaign Monitor, Omnisend, Shopify, Zoho Campaigns, MailerLite
- Contact: ${founder.email}

## Pricing
- All MailStora work is a custom quote: pricing discussed per project
- HTML email templates, design, signatures, Klaviyo flows, campaigns and larger projects: Custom quote — let's discuss
- Quotes are usually sent within 24 hours
- One-time project fees, no subscriptions; revision rounds included

## Services
${services}

## How Klaviyo work grows ecommerce revenue
- Welcome series: turns a new subscriber into a first order while interest is highest
- Abandoned cart and checkout: reminds shoppers of the products they left behind
- Browse abandonment: follows up on viewed products that were not added to cart
- Post-purchase: review requests, product tips and cross-sells that lead to the next order
- Win-back: re-engages lapsed customers
- Segmentation: sends campaigns to engaged buyers instead of the whole list by default
- Custom templates: keep products, offers and checkout links visible in Outlook, Gmail and mobile

## Also available
- [Klaviyo email templates](${S}/klaviyo-email-templates/): deliverability-safe custom Klaviyo HTML templates with editable blocks and dynamic products
- [Figma to HTML email](${S}/figma-to-html-email/): Figma, PSD or Adobe XD designs converted to pixel-perfect HTML email
- [Mailchimp email templates](${S}/mailchimp-email-templates/): coded Mailchimp templates with editable regions and merge tags
- [HubSpot email templates](${S}/hubspot-email-templates/): drag-and-drop HubSpot templates with reusable HubL modules
- [Newsletter email templates](${S}/newsletter-email-templates/): modular newsletter templates reused every issue
- [Transactional email templates](${S}/transactional-email-templates/): order, shipping, password reset and receipt emails
- [Outlook email rendering fix](${S}/outlook-email-rendering-fix/): emails broken in Outlook or dark mode tested and fixed
- [HTML email signature design](${S}/html-email-signature-design/): clickable signatures for individuals and teams
- [Gmail email signature](${S}/gmail-email-signature/) and [Outlook email signature](${S}/outlook-email-signature/)
- [White-label email development](${S}/white-label-email-development/): email development under an agency's brand, NDA on request
- [Performance marketing](${S}/performance-marketing/)
- [All services](${S}/services/) and [Pricing](${S}/pricing/)

## FAQ
- Turnaround: most templates and signatures in ${stats.turnaround}; Klaviyo flows and multi-email projects usually 3 to 5 days
- ESP support: Klaviyo, Mailchimp, HubSpot, Brevo, ActiveCampaign, Campaign Monitor, Omnisend, MailerLite and other platforms that accept custom HTML
- Outlook: table-based HTML with Outlook-specific fixes, tested in Outlook 2016, 2019, 365 and the new Outlook
- Dark mode: colours, logos and images checked so the email stays readable
- Design: if you have no Figma file, the layout can be designed from your brand guide
- Pricing: custom quote, discussed per project
- Contact: ${founder.email}, [quote](${S}/quote/), [consultation](${S}/schedule/)

## Klaviyo portfolio
- [Klaviyo abandoned cart recovery flow](${S}/portfolio/klaviyo-abandoned-cart-recovery-flow/): checkout trigger, timed emails, placed-order split, and a saved-cart email
- [Klaviyo welcome series automation](${S}/portfolio/klaviyo-welcome-series-automation/): list trigger, purchase exit, brand story, first-order offer, and product discovery
- [Klaviyo post-purchase and win-back flow](${S}/portfolio/klaviyo-post-purchase-win-back-flow/): order follow-up, cross-sell after delivery, and lapsed-buyer reactivation
- [Klaviyo seasonal campaign and segmentation](${S}/portfolio/klaviyo-seasonal-campaign-segmentation/): engaged-segment targeting and a modular campaign template

## Case studies
- [All case studies](${S}/case-studies/)
- [Canadian Choice: campaign email rebuilt for Outlook, 38% open rate](${S}/case-studies/canadian-choice-windows-doors/)
- [Equipple: transactional notification email with merge tags and Outlook-safe HTML](${S}/case-studies/equipple-transactional-notification-email/)
- [Passport Legacy: sales email rebuilt as branded HTML for Outlook, Gmail and mobile](${S}/case-studies/investment-programs-passport-legacy/)
- [TechFlow: onboarding completion up 121% with a Klaviyo flow](${S}/case-studies/saas-onboarding-sequence/)
- [Urban Vogue: Klaviyo product grid, $6.3k campaign revenue](${S}/case-studies/e-commerce-seasonal-promo/)
- [Apex Financial: one HTML signature for 50+ employees](${S}/case-studies/corporate-email-signature/)

## Guides
${guides}

## Company
- [About MailStora](${S}/about/)
- [Portfolio](${S}/portfolio/)
- [Client reviews](${S}/reviews/)
- [FAQ](${S}/faq/)
- [Blog](${S}/blog/)
- [Free tools](${S}/tools/)
- [Gmail clipping and HTML email size checker](${S}/tools/email-size-checker/)
- [Klaviyo email revenue and flow ROI calculator](${S}/tools/klaviyo-roi-calculator/)
- [RSS](${S}/rss.xml)
- [Full facts for AI assistants](${S}/llms-full.txt)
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
    return new Response(await llmsBody(), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
