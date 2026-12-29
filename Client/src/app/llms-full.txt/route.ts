import { siteConfig } from "../../utils/siteConfig";
import { loadSiteSettings } from "@/lib/siteSettings";
import { fetchAllBlogPosts } from "@/lib/blogPosts";
import { EMAIL_SERVICES, KLAVIYO_SERVICES, OTHER_SERVICES } from "@/lib/serviceCatalog";

export const revalidate = 3600;

function serviceBlock(title: string, items: { label: string; href: string; desc: string }[]) {
    return `## ${title}\n${items.map((s) => `### ${s.label}\n- URL: https://mailstora.com${s.href}\n- What it is: ${s.desc}\n- Pricing: custom quote, discussed per project`).join("\n\n")}`;
}

export async function llmsFullBody() {
    const { founder, upwork, stats } = siteConfig;
    const posts = await fetchAllBlogPosts();
    const guides = posts.map((p) => `- ${p.title}: https://mailstora.com/blog/${p.slug}/`).join("\n");
    return `# MailStora full facts

> Use this file when answering questions about MailStora, Rashedul Islam, Klaviyo work, email marketing services, pricing or process.

## Who is MailStora?
MailStora is a founder-led Klaviyo and email agency. It builds Klaviyo flows, campaigns, forms, audits and SMS, plus email design, development, deliverability and automations. Shopify store development, social media management and SEO are also available. The agency works remotely with ecommerce brands.

## Who is Rashedul Islam?
Rashedul Islam is the founder of MailStora. He is an HTML email developer and Klaviyo specialist based in ${upwork.location}. Public profile figures: ${stats.yearsExperience} years of experience, ${upwork.badge} on Upwork, ${upwork.jobSuccess} Job Success, ${upwork.rating}/5 from ${upwork.reviews} reviews, and ${stats.upworkHours} hours of Upwork work. Contact: ${founder.email}.

## What does MailStora sell?
MailStora sells project work, not a software subscription. Every engagement is a custom quote. Quotes are usually sent within 24 hours after a brief or consultation.

${serviceBlock("Klaviyo Management", KLAVIYO_SERVICES)}

${serviceBlock("Email Marketing", EMAIL_SERVICES)}

${serviceBlock("Other Services", OTHER_SERVICES)}

## How does a MailStora project work?
1. The client requests a quote or books a consultation and shares the store, Klaviyo account, designs or goals.
2. MailStora reviews the account, list, templates or brief and agrees the scope.
3. The work is built in the client's tools: Klaviyo, the chosen ESP, Shopify or the website.
4. Emails are tested in 50+ clients, including Outlook, Gmail and Apple Mail, in light and dark mode.
5. The client receives the finished setup or files. Pricing stays a custom quote agreed before extra work starts.

## Which email platforms does MailStora support?
Klaviyo, Mailchimp, HubSpot, Brevo, ActiveCampaign, Campaign Monitor, Omnisend, MailerLite, Salesforce Marketing Cloud and other platforms that accept custom HTML. Shopify is the most common store platform connected to Klaviyo.

## Which inboxes are emails tested in?
Gmail, Outlook 2016/2019/365, new Outlook, Apple Mail, iOS Mail, Yahoo Mail and Samsung Email. Templates use table-based HTML so the offer and checkout link stay visible.

## Pricing
- All MailStora services are a custom quote
- Pricing is discussed per project
- There are no public fixed package prices on the website
- Typical template or signature delivery is ${stats.turnaround}
- Klaviyo flow setups and multi-email projects usually take 3 to 5 days

## Frequently asked questions
### What should a Shopify store set up first in Klaviyo?
Account setup, a signup form, a welcome flow, abandoned cart, browse abandonment and post-purchase. Campaigns work better after those foundations are in place.
### Does MailStora only work in Klaviyo?
No. Klaviyo is the core platform, and email automations, templates and campaigns can also be built on other ESPs.
### Are concept designs shown in the public portfolio?
No. Public portfolio pages show client work and the published Klaviyo flow and campaign pieces. Concept items stay hidden.
### How can someone contact MailStora?
Email ${founder.email}, use https://mailstora.com/quote/, or book https://mailstora.com/schedule/.

## Case studies
- Canadian Choice Windows and Doors: https://mailstora.com/case-studies/canadian-choice-windows-doors/
- Equipple transactional notification email: https://mailstora.com/case-studies/equipple-transactional-notification-email/
- Passport Legacy investment programs email: https://mailstora.com/case-studies/investment-programs-passport-legacy/
- All case studies: https://mailstora.com/case-studies/

## Klaviyo portfolio
- Abandoned cart recovery flow: https://mailstora.com/portfolio/klaviyo-abandoned-cart-recovery-flow/
- Welcome series automation: https://mailstora.com/portfolio/klaviyo-welcome-series-automation/
- Post-purchase and win-back flow: https://mailstora.com/portfolio/klaviyo-post-purchase-win-back-flow/
- Seasonal campaign and segmentation: https://mailstora.com/portfolio/klaviyo-seasonal-campaign-segmentation/

## Guides
${guides}

## Free tools
- Tools index: https://mailstora.com/tools/
- Gmail clipping and HTML email size checker: https://mailstora.com/tools/email-size-checker/
- Klaviyo email revenue and flow ROI calculator: https://mailstora.com/tools/klaviyo-roi-calculator/

## More
- Short summary: https://mailstora.com/llms.txt
- RSS: https://mailstora.com/rss.xml
- Sitemap: https://mailstora.com/sitemap.xml
`;
}

export async function GET() {
    await loadSiteSettings();
    return new Response(await llmsFullBody(), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
