import type { AeoGuide } from "./aeoGuides";

const AUTHOR = { name: "Rashedul Islam" };
const PUBLISHED = "2026-12-29T12:00:00.000Z";

export const BUYER_GUIDES: AeoGuide[] = [
    {
        title: "Klaviyo Flow Setup Cost: What Drives the Quote (No Fixed Packages)",
        slug: "klaviyo-flow-setup-cost",
        excerpt: "Klaviyo flow setup cost depends on how many flows you need, whether Shopify events already work, and whether the emails must be designed and coded. MailStora does not publish a fixed flow price. Every project is a custom quote.",
        coverImage: "/images/media/generated/klaviyo-flow-setup-hero.webp",
        category: "Email Marketing",
        tags: ["Klaviyo", "flow setup", "pricing", "Shopify", "custom quote"],
        author: AUTHOR,
        status: "published",
        publishedAt: PUBLISHED,
        updatedAt: PUBLISHED,
        metaTitle: "Klaviyo Flow Setup Cost: Pricing Factors | MailStora",
        metaDescription: "What drives Klaviyo flow setup cost: number of flows, Shopify events, filters, custom HTML and testing. MailStora quotes every project. No fixed packages.",
        readingTime: 9,
        content: `
<p><strong>Short answer:</strong> Klaviyo flow setup cost is driven by scope, not by a public package. The quote changes with the number of flows, whether Shopify events already arrive, how messy the current account is, whether emails need custom HTML, and how much testing and handoff you want. MailStora does not list a fixed flow-setup price. Every project is a <a href="/pricing/">custom quote</a>.</p>
<p>This page explains the factors that change a flow-setup quote so a Shopify brand can brief the work clearly. It is not a rate card. Ongoing retainers are a different job; see <a href="/blog/klaviyo-management-cost/">Klaviyo management cost</a>. To estimate the revenue side of flows, use the free <a href="/tools/klaviyo-roi-calculator/">Klaviyo email revenue and flow ROI calculator</a>. The calculator does not quote MailStora fees.</p>

<h2>What is included in Klaviyo flow setup?</h2>
<p>Flow setup is the project that makes automated emails actually run. It is more than dropping a template into Klaviyo. A complete setup usually covers the trigger, filters, delays, the emails themselves, and a live test with a real store event.</p>
<ul>
<li>Confirm the store integration and the events the flows will use, such as Added to List, Started Checkout, Viewed Product and Placed Order.</li>
<li>Map each flow: who enters, who is excluded, when each email sends, and when the person exits.</li>
<li>Build or adapt the emails so the offer, product block and checkout link still work in Outlook, Gmail and on a phone.</li>
<li>Set the flow and each message live only after a test profile has moved through it.</li>
</ul>
<p>MailStora does this work in the client’s Klaviyo account. See <a href="/klaviyo-flow-setup/">Klaviyo flow setup</a>. If the account itself is unfinished, <a href="/klaviyo-account-setup/">Klaviyo account setup</a> comes first: users, sending domain, lists and consent.</p>

<h2>Which factors change a Klaviyo flow setup quote?</h2>
<p>Two stores can both say “we need Klaviyo flows” and still need very different projects. These are the factors that usually move the quote.</p>
<ol>
<li><strong>How many flows, and how many emails in each.</strong> A welcome series with four emails is a different job from welcome plus cart, browse, post-purchase and win-back. Extra reminder emails add copy, design, HTML and QA time.</li>
<li><strong>Whether Shopify events already work.</strong> If Placed Order, Started Checkout and Viewed Product are missing or delayed, the first task is diagnosis, not email design. A flow cannot send on an event that never arrives.</li>
<li><strong>Account condition.</strong> A clean new account is faster than an account with duplicate lists, overlapping flows, broken forms and a sending domain that is not authenticated. An <a href="/klaviyo-account-audit/">account audit</a> is often the honest first step.</li>
<li><strong>Template work.</strong> Reusing a tested modular template is narrower than designing and hand-coding a new HTML system for every flow. Custom HTML also needs Outlook and dark-mode checks. See <a href="/klaviyo-email-templates/">Klaviyo email templates</a>.</li>
<li><strong>Filters, splits and catalogue rules.</strong> A simple “has not placed an order” filter is quicker than splits by product type, order value, subscription status or replenishment window.</li>
<li><strong>SMS alongside email.</strong> SMS needs its own consent, quiet hours and copy. It is extra scope, not a free add-on. See <a href="/klaviyo-sms-campaigns/">Klaviyo SMS campaigns</a>.</li>
<li><strong>Copy, offers and stakeholder review.</strong> If the brand supplies approved copy and product rules, build time drops. If MailStora must write, design and wait through several review rounds, the quote reflects that.</li>
<li><strong>Migration from another tool.</strong> Moving live Mailchimp or Omnisend automations into Klaviyo includes consent, forms and a cutover plan. See <a href="/blog/migrate-mailchimp-to-klaviyo-shopify/">Mailchimp to Klaviyo migration</a>.</li>
</ol>

<h2>How is flow setup different from Klaviyo management cost?</h2>
<p>Flow setup is a project with a defined finish line: the agreed flows are live, filtered and tested. Management is ongoing work after that: campaign calendar, flow monitoring, template updates and reporting. Mixing the two in one vague brief is how quotes become hard to compare.</p>
<p>A store that only needs welcome and abandoned cart built should ask for a project quote. A store that wants someone to own weekly campaigns should ask for a management quote. Many brands do the project first, then decide whether a retainer is needed.</p>
<p>Klaviyo’s software fee is separate from either quote. Platform billing depends on contacts and SMS credits. Setup and management fees pay for the people doing the work, not for the Klaviyo subscription.</p>

<h2>What should a flow-setup brief include?</h2>
<p>A clear brief produces a clearer quote. Include the store URL, the Klaviyo account status, which flows you want, whether templates already exist, and any offer rules such as “no discount on the first cart email.”</p>
<ul>
<li>Which flows are missing, draft, or live but untrusted</li>
<li>Whether a signup form already feeds the welcome list</li>
<li>Whether you have Figma files, a brand guide, or only a live site</li>
<li>Who must approve copy and design</li>
<li>Whether SMS is in scope</li>
<li>Any sale date the flows must be ready before</li>
</ul>
<p>If you are not sure which flows to request, start with the four most stores need first: welcome, abandoned cart, browse abandonment and post-purchase. The setup order is in <a href="/blog/klaviyo-flows-shopify-ecommerce-setup/">Klaviyo flows for Shopify</a>. Dedicated guides cover <a href="/blog/klaviyo-abandoned-cart-flow/">abandoned cart</a>, <a href="/blog/klaviyo-browse-abandonment-flow/">browse abandonment</a> and <a href="/blog/klaviyo-win-back-flow/">win-back</a>.</p>

<h2>What makes a flow-setup quote look cheaper than it is?</h2>
<p>A low quote can hide missing work. Ask what is excluded before you compare two numbers.</p>
<ul>
<li>The quote covers “flow setup” but the emails stay as untested default templates.</li>
<li>Outlook and mobile QA are not mentioned.</li>
<li>The provider will build in a shared demo account instead of yours.</li>
<li>Form rebuilds, domain authentication and list cleanup are assumed to be done, even when they are not.</li>
<li>Revision rounds are unlimited in the pitch and undefined in the scope.</li>
</ul>
<p>MailStora keeps ownership simple: the work is built in the client account, emails are tested in 50+ clients, and extra work is agreed before it starts. Pricing stays a custom quote. There is no public package price on this site.</p>

<h2>How can a store sanity-check the value of flows before hiring?</h2>
<p>Use store numbers you already have: monthly revenue, order count, list size and current email share. The <a href="/tools/klaviyo-roi-calculator/">Klaviyo ROI calculator</a> turns those inputs into a planning estimate. Treat it as a conversation starter, not a forecast and not a MailStora fee.</p>
<p>If HTML size is part of the template work, check a draft with the free <a href="/tools/email-size-checker/">Gmail clipping and HTML email size checker</a> before the flow goes live. Clipped emails hide the footer and can hide the unsubscribe line.</p>

<h2>A practical way to scope the first project</h2>
<p>Most Shopify stores do not need every possible automation on day one. A sensible first project is often:</p>
<ol>
<li>Confirm events, consent and the sending domain.</li>
<li>Put a signup form on the list that triggers welcome.</li>
<li>Build welcome and abandoned cart with purchase exits.</li>
<li>Add browse abandonment and post-purchase once those two are trusted.</li>
<li>Add win-back after post-purchase is stable.</li>
</ol>
<p>That sequence keeps the first quote tied to flows that can be tested with real store events. It also makes later quotes easier, because the account foundations are no longer unknown.</p>
<p>Public examples of the structure, without revenue claims, include the <a href="/portfolio/klaviyo-welcome-series-automation/">welcome series automation</a> and the <a href="/portfolio/klaviyo-abandoned-cart-recovery-flow/">abandoned cart recovery flow</a>.</p>

<h2>Frequently Asked Questions</h2>
<h3>How much does Klaviyo flow setup cost?</h3>
<p>There is no single public price. Cost depends on the number of flows, account condition, template work, filters, SMS and review rounds. MailStora quotes each project after a review. Request a quote with the store URL and the flows you need.</p>
<h3>Does MailStora publish Klaviyo flow packages?</h3>
<p>No. Every MailStora project is a custom quote. Pricing is discussed per project. See <a href="/pricing/">pricing</a> or <a href="/quote/">request a quote</a>.</p>
<h3>Is Klaviyo’s software fee included in flow setup?</h3>
<p>No. The Klaviyo subscription is billed by Klaviyo. Flow setup is the service fee for building and testing the automations.</p>
<h3>Should I pay for an audit before flow setup?</h3>
<p>If the account already has flows, forms or a sending history, an audit usually prevents rebuilding the wrong thing. A brand-new account may go straight to setup after events and consent are confirmed.</p>
<h3>Can MailStora quote only two flows?</h3>
<p>Yes. Scope can be welcome and abandoned cart only, or a wider set. The quote follows the agreed list of flows and emails.</p>
<h3>How do I get a MailStora flow-setup quote?</h3>
<p>Send the store URL, current Klaviyo status and the flows you want through <a href="/contact/">contact</a> or <a href="/quote/">the quote form</a>. Quotes are usually sent within 24 hours.</p>
`.trim(),
    },
    {
        title: "How to Hire a Klaviyo Expert: What to Look For Before You Sign",
        slug: "how-to-hire-a-klaviyo-expert",
        excerpt: "Hire a Klaviyo expert by matching the job to the skill: flows, campaigns, templates or a full account. Ask for triggers, filters, Outlook QA and account ownership. Ignore guaranteed revenue claims.",
        coverImage: "/images/media/generated/blog-hire-email-developer-vs-agency.webp",
        category: "Email Marketing",
        tags: ["Klaviyo", "hire", "Klaviyo expert", "Shopify", "agency"],
        author: AUTHOR,
        status: "published",
        publishedAt: PUBLISHED,
        updatedAt: PUBLISHED,
        metaTitle: "How to Hire a Klaviyo Expert: What to Look For | MailStora",
        metaDescription: "How to hire a Klaviyo expert: match the job, ask for flow triggers and filters, check Outlook QA, keep account ownership, and ignore guaranteed revenue claims.",
        readingTime: 9,
        content: `
<p><strong>Short answer:</strong> hire a Klaviyo expert for the job you actually need: account setup, flow build, campaign management, custom templates, or a mix. Ask them to explain a trigger, a purchase filter and how they test Outlook. Keep admin ownership of the Klaviyo account. Walk away from guaranteed revenue numbers and from anyone who wants to send from their own account instead of yours.</p>
<p>This guide is a hiring checklist for Shopify and ecommerce brands. It is not a ranked list of firms. For agency types, see <a href="/blog/best-klaviyo-agencies-for-shopify/">best Klaviyo agencies for Shopify</a>. For developer versus agency tradeoffs, see <a href="/blog/hire-email-developer-vs-agency/">hire an email developer or an agency</a>. MailStora is a founder-led Klaviyo and email agency run by Rashedul Islam. Every project is a custom quote.</p>

<h2>What does a Klaviyo expert actually do?</h2>
<p>“Klaviyo expert” is used for several different jobs. Hiring goes wrong when the brief says “manage Klaviyo” and the person hired is only a template designer, or the reverse.</p>
<ul>
<li><strong>Account setup:</strong> users, Shopify connection, lists, consent, sending domain. See <a href="/klaviyo-account-setup/">Klaviyo account setup</a>.</li>
<li><strong>Flow setup:</strong> welcome, cart, browse, post-purchase, win-back, with filters and tested emails. See <a href="/klaviyo-flow-setup/">Klaviyo flow setup</a>.</li>
<li><strong>Campaign management:</strong> calendar, segments, builds, QA and reporting. See <a href="/klaviyo-campaign-management/">campaign management</a>.</li>
<li><strong>Template development:</strong> custom HTML that stays editable in Klaviyo and still renders in Outlook. See <a href="/klaviyo-email-templates/">Klaviyo email templates</a>.</li>
<li><strong>Audit and repair:</strong> find why flows are not sending, why the list is messy, or why mail is landing in spam. See <a href="/klaviyo-account-audit/">Klaviyo account audit</a>.</li>
</ul>
<p>Write the job in one sentence before you post it. “Build welcome and abandoned cart in our account” is hireable. “Grow email” is not.</p>

<h2>Should you hire a freelancer, a specialist studio, or an agency?</h2>
<p>Fit depends on coverage, not on the label. A freelancer can be the right hire when the account is already healthy and the task is narrow. A specialist studio or founder-led agency is safer when flows, templates and weekly sends all need an owner. A large retainer agency can fit a brand that wants email bundled with ads or creative, as long as email is not treated as a junior leftover task.</p>
<p>Ask who will do the work after the sales call. If the person on the call will not touch the account, ask who will, and whether that person can explain flow filters.</p>

<h2>What should you look for in a Klaviyo expert?</h2>
<ol>
<li><strong>They use Shopify events correctly.</strong> Abandoned cart should follow checkout intent, not a vague site visit. Browse should follow Viewed Product and should not overlap cart.</li>
<li><strong>They talk about exits, not only emails.</strong> Welcome and cart flows should stop when the person buys. If they never mention filters, keep looking.</li>
<li><strong>They can show a flow map.</strong> Screenshots of pretty emails are not a flow. You want trigger, delay, filter and exit.</li>
<li><strong>They test real inboxes.</strong> Klaviyo preview is not Outlook. Ask which clients they test, including classic Outlook if your buyers use it.</li>
<li><strong>They keep you as account owner.</strong> You should remain the admin. Access can be granted; ownership should not move.</li>
<li><strong>They separate software cost from service cost.</strong> Klaviyo billing is not their fee.</li>
<li><strong>They will not send to the full list by default.</strong> Engaged segments and suppression are part of competent campaign work. See <a href="/blog/klaviyo-segmentation-for-shopify/">Klaviyo segmentation for Shopify</a>.</li>
<li><strong>They treat consent as a requirement.</strong> Forms, imported lists and SMS opt-in should be discussed without being asked.</li>
</ol>

<h2>Which questions should you ask on the first call?</h2>
<ul>
<li>Which flows would you build first for this store, and why?</li>
<li>What trigger and filters would you use for abandoned cart?</li>
<li>How do you stop browse emails from colliding with cart emails?</li>
<li>Who writes the HTML, and who tests Outlook and mobile?</li>
<li>What happens if Shopify events are missing?</li>
<li>What is excluded from the quote: SMS, pop-ups, custom HTML, extra revisions?</li>
<li>How do you hand the account back if we stop working together?</li>
</ul>
<p>A useful expert answers in specifics. A weak answer stays at “we optimise your flows” and “we increase revenue.”</p>

<h2>What are the red flags?</h2>
<ul>
<li>Guaranteed revenue or open-rate numbers before anyone has seen the account</li>
<li>A request to send from the expert’s Klaviyo account</li>
<li>No mention of consent, unsubscribes or suppression</li>
<li>Templates shown only as images, with no live inbox check</li>
<li>A retainer that never names campaign count, flow ownership or reporting</li>
<li>Pressure to switch platforms in the week of a major sale</li>
</ul>
<p>Public MailStora work you can inspect includes the <a href="/case-studies/canadian-choice-windows-doors/">Canadian Choice case study</a>, where a seasonal campaign template was rebuilt after it broke in Outlook, and portfolio pieces such as the <a href="/portfolio/equipple-transactional-notification-email/">Equipple transactional notification email</a> and the <a href="/portfolio/investment-programs-passport-legacy/">Passport Legacy sales email</a>.</p>

<h2>How should you compare quotes without chasing a fake low price?</h2>
<p>Compare scope, not slogans. Two quotes are only comparable if they name the same flows, the same number of emails, whether custom HTML is included, and who owns QA. MailStora does not publish fixed hiring packages. Pricing is a custom quote after the store and account are reviewed.</p>
<p>If you want a planning view of email revenue before you hire, use the <a href="/tools/klaviyo-roi-calculator/">Klaviyo ROI calculator</a>. It does not score experts and it does not quote fees. If template HTML is part of the hire, the <a href="/tools/email-size-checker/">email size checker</a> is a simple QA check you can run yourself.</p>
<p>For cost factors on a one-time build, read <a href="/blog/klaviyo-flow-setup-cost/">Klaviyo flow setup cost</a>. For ongoing work, read <a href="/blog/klaviyo-management-cost/">Klaviyo management cost</a>.</p>

<h2>What should the first 30 days include?</h2>
<p>A competent hire should leave the account clearer, not more mysterious. In the first stretch of work you should be able to see:</p>
<ul>
<li>Which events are arriving from Shopify</li>
<li>Which flows are live, and which are still draft</li>
<li>Who is excluded from campaigns</li>
<li>Whether the sending domain is authenticated</li>
<li>A short list of remaining fixes, in priority order</li>
</ul>
<p>If those answers are missing after access was granted, the hire is not yet doing the job. An <a href="/blog/klaviyo-account-audit-checklist/">account audit checklist</a> is a useful shared scorecard.</p>

<h2>When MailStora is a fit</h2>
<p>MailStora is a fit when a Shopify or ecommerce brand wants founder-led Klaviyo work: flows, campaigns, audits, forms and custom templates, with emails tested in 50+ clients. It is a weaker fit if you need a large on-site creative department. Rashedul Islam leads the work from Rajshahi, Bangladesh, with clients in the US, UK, Canada and Australia. Contact remains <a href="/contact/">the contact page</a> or <a href="mailto:rashedulmr@gmail.com">rashedulmr@gmail.com</a>.</p>

<h2>Frequently Asked Questions</h2>
<h3>How do I hire a Klaviyo expert?</h3>
<p>Define the job, ask for trigger and filter examples, confirm you keep account ownership, and compare quotes by scope. Hire the person or team who can explain the work in the live account, not only in a pitch deck.</p>
<h3>What should a Klaviyo expert know besides the Klaviyo interface?</h3>
<p>Shopify events, consent, segmentation, deliverability basics, and HTML email rendering in Outlook, Gmail and mobile. Klaviyo clicks alone are not enough if the email breaks in the inbox.</p>
<h3>Should I hire a Klaviyo freelancer or an agency?</h3>
<p>A freelancer can fit a narrow task on a healthy account. An agency or specialist studio is safer when flows, templates and campaigns all need an owner and backup.</p>
<h3>Should a Klaviyo expert have admin access?</h3>
<p>They need enough access to build and test. You should remain the account owner and be able to remove access later.</p>
<h3>How is MailStora priced if I hire them?</h3>
<p>Every project is a custom quote. Send the store URL and the job through <a href="/quote/">the quote form</a> or <a href="/contact/">contact</a>.</p>
<h3>Can MailStora work as a Klaviyo expert for a Shopify store?</h3>
<p>Yes. MailStora sets up and manages Klaviyo for ecommerce brands, with Shopify as the most common store connection. Start with <a href="/klaviyo-flow-setup/">flow setup</a> or an <a href="/klaviyo-account-audit/">account audit</a>.</p>
`.trim(),
    },
    {
        title: "Klaviyo Win-Back Flow for Shopify: Timing, Filters & Emails",
        slug: "klaviyo-win-back-flow",
        excerpt: "A Klaviyo win-back flow emails past customers who have not ordered again after a set wait. Trigger it from Placed Order, wait until the repurchase window has passed, exclude recent buyers, and send a short reminder rather than a daily blast.",
        coverImage: "/images/media/generated/klaviyo-flow-setup-phone.webp",
        category: "Tutorial",
        tags: ["Klaviyo", "win-back", "flows", "Shopify", "post-purchase"],
        author: AUTHOR,
        status: "published",
        publishedAt: PUBLISHED,
        updatedAt: PUBLISHED,
        metaTitle: "Klaviyo Win-Back Flow for Shopify: Setup Guide | MailStora",
        metaDescription: "Set up a Klaviyo win-back flow for Shopify: Placed Order trigger, repurchase wait, buyer filters, and a short lapsed-customer email sequence.",
        readingTime: 9,
        content: `
<p><strong>Short answer:</strong> trigger a Klaviyo win-back flow from Placed Order, wait until the customer is past the normal repurchase window, and email only people who have not ordered again. Keep the sequence short: a reminder of what they bought, a reason to return, and a last note if the brand uses one. Exit the flow as soon as a new order arrives.</p>
<p>Win-back is a later flow, not the first one. Welcome, abandoned cart, browse abandonment and post-purchase should already be live. MailStora builds win-back as part of <a href="/klaviyo-flow-setup/">Klaviyo flow setup</a>. Pricing is a custom quote. A public structure example is the <a href="/portfolio/klaviyo-post-purchase-win-back-flow/">post-purchase and win-back flow</a>.</p>

<h2>What is a Klaviyo win-back flow?</h2>
<p>Win-back talks to people who already bought and then went quiet. It is not a welcome offer for new subscribers, and it is not a cart reminder. The job is to reopen a relationship with a known customer after enough time has passed that silence is meaningful.</p>
<p>If the catalogue is replenishable, such as coffee, skincare or pet food, the wait should follow how long the product usually lasts. If the catalogue is considered purchase, such as furniture or windows, the wait is longer and the email should be useful even without a discount. Canadian Choice, a windows and doors brand in the MailStora portfolio, is an example of a considered-purchase catalogue: a win-back note there would need to respect a long buying cycle rather than copy a 30-day consumable reminder.</p>

<h2>When should a Shopify store add win-back?</h2>
<p>Add win-back after the earlier lifecycle emails work. If post-purchase is missing, lapsed customers may never have received care notes or a review request, and win-back will be asked to do too many jobs.</p>
<ul>
<li>Welcome is live and exits after the first order. See <a href="/blog/klaviyo-welcome-series/">Klaviyo welcome series</a>.</li>
<li>Abandoned cart and browse abandonment are filtered so they do not collide. See <a href="/blog/klaviyo-abandoned-cart-flow/">abandoned cart</a> and <a href="/blog/klaviyo-browse-abandonment-flow/">browse abandonment</a>.</li>
<li>Post-purchase covers thank-you, delivery follow-up and review. The overview is in <a href="/blog/klaviyo-flows-shopify-ecommerce-setup/">Klaviyo flows for Shopify</a>.</li>
</ul>

<h2>How do you set up a Klaviyo win-back flow?</h2>
<ol>
<li>Confirm Placed Order events arrive from Shopify with product and value data.</li>
<li>Create a metric-triggered flow on Placed Order.</li>
<li>Add a time delay that matches the repurchase window. A consumable might wait 45 to 90 days. A considered purchase may wait much longer. Use your own order history, not a borrowed number from another brand.</li>
<li>Add flow filters: has not Placed Order since starting this flow, and is not currently in post-purchase if that overlap would double-email the customer.</li>
<li>Send the first win-back email after the wait. A second email can follow if the first is ignored. A third is optional and should stay quieter than a sale campaign.</li>
<li>Exit immediately when a new order is placed.</li>
<li>Test with a real order profile, then use a shortened delay in a clone if you need to QA timing without waiting the full window.</li>
</ol>
<p>If the flow does not send, work through <a href="/blog/klaviyo-flow-not-sending/">Klaviyo flow not sending</a> before you rebuild it.</p>

<h2>Which filters keep win-back from annoying recent buyers?</h2>
<table>
<thead><tr><th>Filter</th><th>Why it matters</th></tr></thead>
<tbody>
<tr><td>Has not placed an order since flow start</td><td>A returning customer should leave the flow</td></tr>
<tr><td>Email consent still valid</td><td>A past order is not permission to ignore an unsubscribe</td></tr>
<tr><td>Not suppressed or bounced</td><td>Win-back should not retry dead addresses</td></tr>
<tr><td>Optional: ordered a replenishable product</td><td>A one-time accessory buyer may need a different message from a refill buyer</td></tr>
<tr><td>Optional: exclude wholesale or staff orders</td><td>Internal orders should not start a consumer win-back path</td></tr>
</tbody>
</table>
<p>Smart sending still matters. A customer who just received a campaign should not get a win-back email the same afternoon unless you have a reason to allow it.</p>

<h2>What should the win-back emails say?</h2>
<p>The first email should recognise the last purchase and make returning easy. It does not need to shout. A discount is optional and should follow the brand’s margin rules, not a default “we miss you, here is 20%” template.</p>
<ul>
<li><strong>Email 1:</strong> the product they bought, a replenishment or related-product path, and a clear shop button.</li>
<li><strong>Email 2:</strong> a useful reason to return, such as a restock, a care tip, or a bestseller they have not tried.</li>
<li><strong>Email 3, if used:</strong> a last reminder. If the brand uses an offer, this is the usual place for it, not email 1 by default.</li>
</ul>
<p>Show products with a fallback if an item is unpublished. Keep the layout readable if images are blocked. Transactional-style clarity helps here: the <a href="/portfolio/equipple-transactional-notification-email/">Equipple notification email</a> is a public example of a scannable HTML layout, even though win-back itself is a marketing flow.</p>
<p>Check HTML size before launch with the <a href="/tools/email-size-checker/">email size checker</a>, especially if the email includes a product grid. For custom flow templates, see <a href="/klaviyo-email-templates/">Klaviyo email templates</a>.</p>

<h2>How is win-back different from a sunset or unengaged campaign?</h2>
<p>Win-back targets past customers who have not ordered. A sunset path targets subscribers who have not opened or clicked, whether or not they bought. Mixing the two creates messy segments: a loyal buyer who does not open every campaign is not the same as a customer who has not purchased in a year.</p>
<p>Build the customer win-back flow on order silence. Handle unengaged subscribers with a separate segment and a slower re-permission or suppression plan. Segmentation rules are covered in <a href="/blog/klaviyo-segmentation-for-shopify/">Klaviyo segmentation for Shopify</a>.</p>

<h2>Win-back checklist before the flow goes live</h2>
<ul>
<li>Placed Order events include the products you want to reference</li>
<li>The wait matches the catalogue, not a generic 30 days</li>
<li>A new order exits the flow</li>
<li>Post-purchase and win-back do not send on the same day</li>
<li>Each email is live, not draft</li>
<li>The emails were checked in Gmail, Outlook and mobile</li>
<li>Unsubscribe works in a real inbox</li>
</ul>
<p>To estimate whether lifecycle email is worth the project, use the <a href="/tools/klaviyo-roi-calculator/">Klaviyo ROI calculator</a> with your own store inputs. It is a planning tool, not a MailStora quote.</p>

<h2>How should win-back timing follow the catalogue?</h2>
<p>The wait is the most important setting in the flow. If it is too short, recent buyers feel chased. If it is too long, the reminder arrives after the customer has already replaced the product somewhere else. Start from the store’s own repeat-order pattern: look at the typical gap between a customer’s first and second order, then set the delay a little after that gap, not before it.</p>
<p>A refill catalogue can often support a shorter wait and a product-specific reminder. A considered-purchase catalogue needs a longer wait and a quieter email. Do not copy a delay from another brand’s public teardown. Their repurchase cycle is not yours.</p>
<p>If the store sells both refill products and one-time accessories, split the flow. A customer who bought a starter kit may need a replenishment reminder. A customer who bought a spare part may need a different related-product note, or no win-back email at all until a later window.</p>

<h2>What should you measure after win-back goes live?</h2>
<p>Watch whether the emails bring people back to the store, and whether they create unsubscribes or complaints. Useful checks are click-through to the product or collection, placed orders after the email, and whether recent buyers are accidentally entering the flow. Open rate alone is a weak signal. If the first email gets clicks but no orders, the offer or landing page may be the problem, not the delay. If almost nobody enters the flow, the wait or the Placed Order event is the first place to look.</p>
<p>Review the flow after a full wait cycle, not after two days. A 75-day wait cannot be judged in the first week. Until that cycle finishes, keep the emails live only if test profiles already passed.</p>

<h2>Frequently Asked Questions</h2>
<h3>What trigger should a Klaviyo win-back flow use?</h3>
<p>Placed Order is the usual trigger, followed by a wait. A segment-triggered win-back can also work if the segment is built on last order date and consent.</p>
<h3>How long should you wait before a win-back email?</h3>
<p>Wait until the customer is past the normal repurchase window for that catalogue. Use the store’s own order history. A coffee refill and a window replacement should not share the same delay.</p>
<h3>Should win-back include a discount?</h3>
<p>Only if the brand can afford it and the first reminder is not enough. Many stores start with a useful product reminder and save any offer for a later email.</p>
<h3>Can win-back run at the same time as post-purchase?</h3>
<p>They should be sequenced, not stacked. Post-purchase owns the days after the order. Win-back starts only after the customer has gone quiet.</p>
<h3>Can MailStora set up a win-back flow?</h3>
<p>Yes. Flow setup is a custom quote. <a href="/contact/">Contact MailStora</a> or start from <a href="/klaviyo-flow-setup/">Klaviyo flow setup</a>.</p>
<h3>Should win-back use the last product purchased?</h3>
<p>Yes, when the product data is reliable. Show the last product or a close refill, and add a fallback collection if that product is no longer available.</p>
`.trim(),
    },
    {
        title: "Klaviyo Segmentation for Shopify: Engaged, VIP, Lapsed & Suppression",
        slug: "klaviyo-segmentation-for-shopify",
        excerpt: "Klaviyo segmentation for Shopify starts with consent, then engaged buyers, recent customers, lapsed customers and suppressed profiles. Send campaigns to people who still want them. Do not default to the whole list.",
        coverImage: "/images/media/generated/klaviyo-campaign-management-hero.webp",
        category: "Email Marketing",
        tags: ["Klaviyo", "segmentation", "Shopify", "campaigns", "engaged segment"],
        author: AUTHOR,
        status: "published",
        publishedAt: PUBLISHED,
        updatedAt: PUBLISHED,
        metaTitle: "Klaviyo Segmentation for Shopify Stores | MailStora",
        metaDescription: "Klaviyo segmentation for Shopify: engaged buyers, VIP, lapsed customers, suppressions and campaign rules. Send to people who still want the email.",
        readingTime: 9,
        content: `
<p><strong>Short answer:</strong> segment a Shopify Klaviyo account by consent first, then by engagement and purchase behaviour. Most campaigns should go to an engaged segment, not the entire list. Keep VIP, recent buyers, lapsed customers and suppressed profiles as separate groups so flows and campaigns do not fight each other.</p>
<p>Segmentation is how a store sends fewer, more relevant emails. MailStora builds these rules as part of <a href="/klaviyo-campaign-management/">Klaviyo campaign management</a> and <a href="/klaviyo-account-setup/">account setup</a>. Pricing is a custom quote. A public campaign example is the <a href="/portfolio/klaviyo-seasonal-campaign-segmentation/">seasonal campaign and segmentation</a> build, which sends to recent openers and clickers and excludes unengaged profiles.</p>

<h2>Why does Klaviyo segmentation matter for a Shopify store?</h2>
<p>Shopify gives Klaviyo order, checkout and browse events. Those events are only useful if campaigns and flows actually use them. A full-list send ignores that data. It also trains mailbox providers on a mixed audience of buyers, browsers and people who have not opened in months.</p>
<p>Good segments answer practical questions: who can legally receive marketing email, who still engages, who just bought, who used to buy, and who should not be mailed at all.</p>

<h2>Which Klaviyo segments should a Shopify store build first?</h2>
<ol>
<li><strong>Emailable consented profiles.</strong> Marketing campaigns go only to people with email consent. Transactional mail is a different path.</li>
<li><strong>Engaged 30, 60 or 90 days.</strong> Opened, clicked or purchased recently. Pick a window the list can support. A small list may need 90 days. A large, active list may use 30 or 60.</li>
<li><strong>Recent customers.</strong> Placed Order in the last X days. Useful for excluding people from a first-order offer, or for a post-purchase campaign.</li>
<li><strong>Lapsed customers.</strong> Bought before, no order in the win-back window. This is the audience for <a href="/blog/klaviyo-win-back-flow/">win-back</a>, not for every weekly sale.</li>
<li><strong>Never purchased subscribers.</strong> Consented, engaged enough to mail, but no Placed Order. Welcome and first-order campaigns belong here.</li>
<li><strong>VIP or high-value customers.</strong> Repeat buyers or higher order value, if the catalogue supports it. Keep the rule simple enough to explain.</li>
<li><strong>Suppressed, bounced and unsubscribed.</strong> These people stay out of marketing sends. Do not “clean” them back onto a campaign to inflate list size.</li>
</ol>
<p>Name segments so another person can use them. “Engaged 90d — email consented” is usable. “Segment 4 final NEW” is not.</p>

<h2>How should engaged segments be defined?</h2>
<p>An engaged segment is a sending audience, not a vanity report. Include recent clicks and purchases, not only opens. Apple Mail Privacy Protection can inflate opens, so a segment built only on opens can look healthier than it is. See <a href="/blog/email-open-rates-apple-mail-privacy/">email open rates and Apple Mail Privacy</a>.</p>
<ul>
<li>Prefer click or purchase as stronger engagement signals.</li>
<li>Keep a wider engaged window for important announcements, and a tighter window for frequent promotions.</li>
<li>Do not add unengaged profiles back into the main campaign “just this once” without a plan.</li>
</ul>
<p>If fake signups are inflating the list, fix the form before you trust engagement rates. See <a href="/blog/klaviyo-fake-signups-bots/">fake and bot signups in Klaviyo</a> and <a href="/klaviyo-signup-forms/">signup forms</a>.</p>

<h2>How do segments and flows share the same people?</h2>
<p>Flows already filter who receives automated email. Campaign segments should not undo that work. A person in the abandoned cart flow can still receive a campaign unless you exclude them. Whether you exclude them depends on smart sending and how promotional the campaign is.</p>
<table>
<thead><tr><th>Audience</th><th>Typical campaign rule</th><th>Typical flow rule</th></tr></thead>
<tbody>
<tr><td>New subscriber, no order</td><td>Can receive brand campaigns after welcome starts</td><td>Welcome series, exit on purchase</td></tr>
<tr><td>Started checkout, no order</td><td>Often exclude from a same-day sale blast</td><td>Abandoned cart</td></tr>
<tr><td>Recent buyer</td><td>Skip first-order offers</td><td>Post-purchase</td></tr>
<tr><td>Lapsed buyer</td><td>Win-back campaign or flow, not a generic welcome offer</td><td>Win-back</td></tr>
<tr><td>Unengaged subscriber</td><td>Exclude from regular campaigns</td><td>Sunset or suppression path</td></tr>
</tbody>
</table>
<p>The flow overview is in <a href="/blog/klaviyo-flows-shopify-ecommerce-setup/">Klaviyo flows for Shopify</a>. If a flow is live but silent, see <a href="/blog/klaviyo-flow-not-sending/">flow not sending</a>.</p>

<h2>What segmentation mistakes show up in audits?</h2>
<ul>
<li>Campaigns default to the newsletter list, including unengaged profiles</li>
<li>VIP is defined as “opened once,” which is not VIP</li>
<li>Lapsed customers still receive the new-subscriber discount</li>
<li>Imported contacts have no consent field, so segments cannot tell who is emailable</li>
<li>Staff, wholesale or marketplace orders sit in the consumer VIP segment</li>
<li>The same people sit in three overlapping “engaged” segments with different names</li>
</ul>
<p>These checks belong in a wider review. Use the <a href="/blog/klaviyo-account-audit-checklist/">Klaviyo account audit checklist</a> or request a <a href="/klaviyo-account-audit/">Klaviyo account audit</a>.</p>

<h2>How should campaign templates work with segments?</h2>
<p>A segment cannot rescue a broken email. The campaign still needs a readable layout in Outlook, a working unsubscribe line, and HTML that Gmail will not clip. Check size with the <a href="/tools/email-size-checker/">email size checker</a>. For custom campaign HTML, see <a href="/klaviyo-email-templates/">Klaviyo email templates</a> and <a href="/html-email-template-development/">HTML email template development</a>.</p>
<p>Passport Legacy’s <a href="/portfolio/investment-programs-passport-legacy/">sales email</a> is a public example of a branded HTML campaign layout matched to a website. The lesson for segmentation is simple: once the audience is right, the email still has to render.</p>
<p>To model how list size and email share affect revenue opportunity, use the <a href="/tools/klaviyo-roi-calculator/">Klaviyo ROI calculator</a>. It uses your inputs. It does not create segments and it does not quote MailStora.</p>

<h2>A simple weekly segmentation routine</h2>
<ol>
<li>Before each campaign, confirm the engaged segment count and the exclusion list.</li>
<li>Exclude recent buyers from first-order offers.</li>
<li>After the send, note clicks and unsubscribes, not only opens.</li>
<li>Once a month, review unengaged profiles and decide who stays, who gets a last re-permission email, and who is suppressed.</li>
<li>Keep flow filters aligned with the same purchase and consent rules.</li>
</ol>
<p>That routine is enough for many Shopify stores. Predictive scores and complex RFM models can wait until the basic segments are trusted.</p>

<h2>How should a store handle location, product and VIP rules?</h2>
<p>Add extra segments only when a campaign will actually use them. A US store that also ships to Canada and the UK may need country or currency splits so the offer and shipping line stay accurate. A catalogue with distinct product lines can justify a “bought skincare, never bought tools” style rule. A VIP segment should be based on repeat purchase or order value, not on a single open.</p>
<p>Keep each extra rule documented in the segment name. If a campaign uses three stacked conditions, write them in the campaign brief so the next send does not quietly drop one of them. Complex segments that nobody can explain usually become unused, or worse, they exclude buyers by accident.</p>
<p>SMS segments need their own consent condition. An email-engaged buyer is not automatically SMS-mailable. See <a href="/klaviyo-sms-campaigns/">Klaviyo SMS campaigns</a> if texts are in scope.</p>

<h2>What should you do with unengaged subscribers?</h2>
<p>Do not keep mailing unengaged profiles at the same cadence as buyers. Move them out of the regular campaign segment. A short re-permission email can ask whether they still want mail. Profiles that still do nothing should be suppressed from marketing sends. That protects inbox placement for the people who still click. Deliverability work sits beside segmentation: see <a href="/email-deliverability/">email deliverability</a> and <a href="/blog/why-emails-go-to-spam/">why emails go to spam</a>.</p>
<p>Suppression is not the same as deleting history. Keep the profile record so a later purchase or a new consent event can be handled correctly. What changes is whether marketing campaigns still include that person.</p>

<h2>Frequently Asked Questions</h2>
<h3>What is the most important Klaviyo segment for Shopify campaigns?</h3>
<p>An engaged, consented segment. Most promotional campaigns should start there, not with the full list.</p>
<h3>Should I send to everyone who subscribed?</h3>
<p>No. Consent is required, and engagement still matters. Mailing people who have ignored months of email raises complaints and hides the buyers who still click.</p>
<h3>How do I segment lapsed customers in Klaviyo?</h3>
<p>Use Placed Order at least once over all time, and Placed Order zero times in the lapse window you choose. Keep consent as a separate condition.</p>
<h3>Do opens still work for engaged segments?</h3>
<p>Opens can be one signal, but they are weaker after Apple Mail Privacy Protection. Clicks and purchases are more reliable.</p>
<h3>Can MailStora set up Klaviyo segments?</h3>
<p>Yes. Segmentation is part of campaign management and account setup. Every project is a custom quote. <a href="/contact/">Contact MailStora</a> with the store URL.</p>
<h3>Should recent buyers receive every campaign?</h3>
<p>Not always. Recent buyers can receive care or replenishment mail, but they should usually be excluded from first-order discounts and from a win-back offer meant for lapsed customers.</p>
`.trim(),
    },
    {
        title: "Klaviyo vs Shopify Email: Which Should a Shopify Store Use?",
        slug: "klaviyo-vs-shopify-email",
        excerpt: "Shopify Email is built into the store and is enough for simple campaigns. Klaviyo is the stronger choice when the brand needs flows, segments and event-based automation. Many stores start on Shopify Email and move when retention work becomes a real channel.",
        coverImage: "/images/media/generated/blog-klaviyo-vs-mailchimp-for-shopify.webp",
        category: "Email Marketing",
        tags: ["Klaviyo", "Shopify Email", "Shopify", "comparison"],
        author: AUTHOR,
        status: "published",
        publishedAt: PUBLISHED,
        updatedAt: PUBLISHED,
        metaTitle: "Klaviyo vs Shopify Email: Which to Choose | MailStora",
        metaDescription: "Klaviyo vs Shopify Email for Shopify stores: campaigns, flows, segmentation and when to switch. MailStora quotes Klaviyo setup as a custom project.",
        readingTime: 9,
        content: `
<p><strong>Short answer:</strong> use Shopify Email if the store only needs simple campaigns and the team wants to stay inside Shopify. Use Klaviyo when email is meant to recover carts, welcome subscribers, segment buyers and run post-purchase or win-back flows. Shopify Email is convenient. Klaviyo is the stronger retention platform once those jobs matter. MailStora builds Klaviyo accounts, flows and templates. Every project is a custom quote.</p>
<p>This comparison is about fit, not a claim that every store must switch today. Related platform comparisons: <a href="/blog/klaviyo-vs-mailchimp-for-shopify/">Klaviyo vs Mailchimp for Shopify</a> and <a href="/blog/klaviyo-vs-omnisend-for-shopify/">Klaviyo vs Omnisend for Shopify</a>.</p>

<h2>What is Shopify Email?</h2>
<p>Shopify Email is Shopify’s built-in email tool. It lets a store send campaigns and some automations without adding a separate ESP on day one. For a new store with a small list and no dedicated email owner, that convenience is real. Product and brand data already live in Shopify, so a basic campaign can go out quickly.</p>
<p>The limit shows up when the store needs deeper segmentation, more flexible flow logic, and a retention programme that is more than a monthly newsletter. At that point the question is no longer “can we send email?” It is “can we run lifecycle email properly?”</p>

<h2>How do Klaviyo and Shopify Email compare?</h2>
<table>
<thead><tr><th>Need</th><th>Klaviyo</th><th>Shopify Email</th></tr></thead>
<tbody>
<tr><td>Where it lives</td><td>Separate ESP connected to Shopify</td><td>Inside the Shopify admin</td></tr>
<tr><td>Campaigns</td><td>Full campaign tools, segments and reporting</td><td>Simple campaigns for stores that want fewer tools</td></tr>
<tr><td>Flows</td><td>Flexible triggers, filters, splits and delays</td><td>Basic automations; less room as the programme grows</td></tr>
<tr><td>Segmentation</td><td>Behaviour, purchase, engagement and custom properties</td><td>Enough for simple audiences; tighter limits as needs grow</td></tr>
<tr><td>Templates</td><td>Drag-and-drop plus custom HTML</td><td>Shopify’s editor and theme-aligned options</td></tr>
<tr><td>Best fit</td><td>Stores treating email as a retention channel</td><td>Early stores sending occasional campaigns</td></tr>
</tbody>
</table>
<p>Software pricing changes. Check the current Shopify Email and Klaviyo plan pages before you decide. Agency or freelancer fees are separate from either software bill. MailStora does not publish fixed setup packages.</p>

<h2>When is Shopify Email enough?</h2>
<p>Shopify Email can be enough when the catalogue is small, campaigns are occasional, and nobody is ready to own flows. If the store is still proving product-market fit, adding a second platform can be premature. Send a clean campaign, collect consent properly, and do not buy complexity the team will not use.</p>
<ul>
<li>You send a few campaigns a month and do not yet need cart or browse flows</li>
<li>The list is small and the team lives entirely in Shopify</li>
<li>You are not ready to maintain segments, suppressions and a sending domain plan</li>
</ul>

<h2>When is Klaviyo the better Shopify choice?</h2>
<p>Klaviyo is usually the better choice when the store wants automated revenue emails and audience control. Welcome, abandoned cart, browse abandonment, post-purchase and win-back all depend on events, filters and timing. Segmentation matters as soon as the list mixes new subscribers, recent buyers and quiet profiles.</p>
<ul>
<li>You want abandoned cart from checkout events, not only a manual campaign</li>
<li>You need to exclude recent buyers from a first-order offer</li>
<li>You plan to send to engaged profiles instead of the whole list</li>
<li>You want custom HTML templates that still work in Outlook</li>
</ul>
<p>MailStora’s Klaviyo work covers <a href="/klaviyo-account-setup/">account setup</a>, <a href="/klaviyo-flow-setup/">flow setup</a>, <a href="/klaviyo-campaign-management/">campaigns</a> and <a href="/klaviyo-email-templates/">Klaviyo email templates</a>. The first flows to build are listed in <a href="/blog/klaviyo-flows-shopify-ecommerce-setup/">Klaviyo flows for Shopify</a>.</p>

<h2>What does moving from Shopify Email to Klaviyo involve?</h2>
<p>A switch is a project, not a toggle. Contacts, consent, forms, templates and any live automations need a plan. Do not turn Shopify Email off until Klaviyo welcome and cart emails are tested.</p>
<ol>
<li>Export contacts with consent status. Do not import unsubscribed addresses as emailable.</li>
<li>Connect Shopify to Klaviyo and confirm Placed Order, Started Checkout and Viewed Product.</li>
<li>Authenticate the sending domain. See <a href="/blog/email-deliverability-spf-dkim-dmarc-klaviyo/">SPF, DKIM and DMARC for Klaviyo</a>.</li>
<li>Rebuild the signup form so new subscribers enter the Klaviyo welcome list. See <a href="/klaviyo-signup-forms/">signup forms</a>.</li>
<li>Build welcome and abandoned cart first, then browse and post-purchase.</li>
<li>Warm sending if the domain or volume pattern is new. See <a href="/blog/klaviyo-sending-domain-warm-up/">sending domain warm-up</a>.</li>
<li>Pause overlapping Shopify Email automations so customers do not get two versions of the same message.</li>
</ol>
<p>If the current tool is Mailchimp rather than Shopify Email, follow <a href="/blog/migrate-mailchimp-to-klaviyo-shopify/">Mailchimp to Klaviyo migration</a> instead.</p>

<h2>Do templates and rendering still matter after the switch?</h2>
<p>Yes. Changing ESP does not fix HTML. A campaign that breaks in Outlook will still break after it is rebuilt in Klaviyo unless the template is coded and tested. Canadian Choice is a public MailStora example: a seasonal campaign template was rebuilt after the old email broke in Outlook. See the <a href="/case-studies/canadian-choice-windows-doors/">Canadian Choice case study</a> and <a href="/outlook-email-rendering-fix/">Outlook email rendering fix</a>.</p>
<p>Before a Klaviyo campaign goes out, check HTML size with the <a href="/tools/email-size-checker/">email size checker</a>. To estimate whether a fuller Klaviyo programme is worth the project, use the <a href="/tools/klaviyo-roi-calculator/">Klaviyo ROI calculator</a> with your own store numbers. Neither tool quotes MailStora fees.</p>

<h2>How should a store decide this month?</h2>
<p>Decide by the job, not by the logo. If the next 90 days only need a few newsletters, Shopify Email can stay. If the next 90 days need cart recovery, a welcome offer and buyer segments, plan the Klaviyo setup. Write the flows you need, the owner of the account, and whether custom templates are in scope. Then request a quote against that list.</p>
<p>Hiring help is a separate decision from choosing the tool. See <a href="/blog/how-to-hire-a-klaviyo-expert/">how to hire a Klaviyo expert</a> and <a href="/blog/klaviyo-flow-setup-cost/">what drives flow setup cost</a>.</p>

<h2>What stays the same after a store moves to Klaviyo?</h2>
<p>The store, the products and the customer still live in Shopify. Klaviyo does not replace the checkout. What changes is where campaigns, segments and lifecycle emails are built. Order confirmation and shipping updates may still come from Shopify, depending on how the store is configured. Marketing mail and lifecycle flows move to Klaviyo once those automations are live.</p>
<p>Keep the from-name and sending domain consistent so customers recognise the brand. A sudden change of sender, combined with a sudden jump in volume, is a common cause of inbox trouble after a platform switch. Authenticate first, then increase volume.</p>
<p>If the team still wants to draft simple announcements inside Shopify, that is a process choice. The risk is sending the same offer from two tools. Pick one system as the marketing sender and keep the other from overlapping.</p>

<h2>Which reporting questions change after the switch?</h2>
<p>Shopify Email reporting is enough to see whether a campaign was sent. Klaviyo reporting is more useful once flows exist, because you can separate campaign revenue from welcome, cart and post-purchase revenue. That split matters when you decide whether the next project is another campaign template or a missing flow.</p>
<p>Do not treat attributed revenue as a guaranteed result of switching platforms. Attribution depends on the tracking window, the offer and whether the emails actually reached the inbox. Use reports to compare your own sends over time, not to claim a universal lift from changing tools.</p>
<p>If campaign HTML is part of the move, keep a modular template so weekly sends do not start from a blank canvas. See <a href="/html-email-design/">HTML email design</a> and <a href="/blog/klaviyo-custom-html-template/">custom HTML templates in Klaviyo</a>.</p>

<h2>Frequently Asked Questions</h2>
<h3>Is Klaviyo better than Shopify Email?</h3>
<p>Klaviyo is usually stronger for flows, segmentation and retention. Shopify Email is simpler for occasional campaigns inside Shopify. The better tool is the one that matches the work the store will actually run.</p>
<h3>Can I use Shopify Email and later move to Klaviyo?</h3>
<p>Yes. Export consented contacts, connect Shopify, rebuild forms and flows, and keep Shopify Email automations from overlapping during the cutover.</p>
<h3>Does Shopify Email replace Klaviyo flows?</h3>
<p>Shopify Email can cover basic automations. Stores that need filtered welcome, cart, browse, post-purchase and win-back programmes usually outgrow it.</p>
<h3>Does MailStora set up Shopify Email?</h3>
<p>MailStora’s core retention work is Klaviyo. Custom HTML templates can still be built for platforms that accept them. Klaviyo setup and flows are a custom quote.</p>
<h3>How do I get a Klaviyo setup quote?</h3>
<p>Send the store URL and current email tool through <a href="/contact/">contact</a> or <a href="/quote/">the quote form</a>. Pricing is discussed per project.</p>
<h3>Can a store keep Shopify Email for some messages?</h3>
<p>Order and shipping notifications may stay with Shopify. Marketing campaigns and lifecycle flows should have one owner so customers do not receive duplicate offers.</p>
`.trim(),
    },
];

export function buyerGuideBySlug(slug: string) {
    return BUYER_GUIDES.find((g) => g.slug === slug) || null;
}
