export type AeoGuide = {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImage: string;
    category: "Email Marketing" | "Tutorial";
    tags: string[];
    author: { name: string };
    status: "published";
    publishedAt: string;
    updatedAt: string;
    metaTitle: string;
    metaDescription: string;
    readingTime: number;
};

const AUTHOR = { name: "Rashedul Islam" };
const PUBLISHED = "2026-12-27T12:00:00.000Z";

export const AEO_GUIDES: AeoGuide[] = [
    {
        title: "How to Set Up Klaviyo Flows for Shopify & E-commerce (Welcome, Abandoned Cart, Browse & Post-Purchase)",
        slug: "klaviyo-flows-shopify-ecommerce-setup",
        excerpt: "Set up the four Klaviyo flows most Shopify stores need first: welcome, abandoned cart, browse abandonment and post-purchase. This guide gives the trigger, filters, timing and emails for each flow.",
        coverImage: "/images/media/generated/klaviyo-flow-setup-hero.webp",
        category: "Email Marketing",
        tags: ["Klaviyo", "Shopify", "flows", "automation", "abandoned cart", "welcome series"],
        author: AUTHOR,
        status: "published",
        publishedAt: PUBLISHED,
        updatedAt: PUBLISHED,
        metaTitle: "How to Set Up Klaviyo Flows for Shopify | MailStora",
        metaDescription: "Set up Klaviyo welcome, abandoned cart, browse abandonment and post-purchase flows for Shopify. Triggers, filters, timing and the emails each flow needs.",
        readingTime: 9,
        content: `
<p><strong>Short answer:</strong> connect Shopify to Klaviyo, then build four live flows in this order: welcome series, abandoned cart, browse abandonment and post-purchase. Each flow needs a clear trigger, filters that stop the flow after a purchase, and emails that still work in Outlook and on mobile.</p>
<p>MailStora sets these flows up in the client account. The same structure is below so a store owner or marketer can check what is already live. For done-for-you setup, see <a href="/klaviyo-flow-setup/">Klaviyo flow setup</a> and <a href="/klaviyo-account-setup/">Klaviyo account setup</a>.</p>

<h2>What Klaviyo flows should a Shopify store set up first?</h2>
<p>Start with welcome, abandoned cart, browse abandonment and post-purchase. Those four cover a new subscriber, a shopper who left checkout, a shopper who viewed a product, and a customer who already bought. Win-back and replenishment can come after these four are live and tested.</p>

<h2>How do you connect Shopify to Klaviyo before building flows?</h2>
<p>Install the Klaviyo Shopify app, confirm that Placed Order, Started Checkout, Viewed Product and Active on Site events are arriving, and turn on the signup form that feeds the welcome flow. If the account is new, finish <a href="/klaviyo-account-setup/">account setup</a> first: users, sending domain, list migration and consent.</p>
<ul>
<li>Confirm the Shopify integration shows recent checkout and order events.</li>
<li>Use a dedicated list or the default newsletter list for form subscribers.</li>
<li>Record email consent on the form. SMS needs its own consent if you add texts later.</li>
<li>Authenticate the sending domain before you send flow emails at volume. See the <a href="/blog/email-deliverability-spf-dkim-dmarc-klaviyo/">SPF, DKIM and DMARC guide</a>.</li>
</ul>

<h2>How do you set up a Klaviyo welcome series?</h2>
<p>Trigger the welcome flow when someone is added to the signup list. Send the first email immediately, then 2 to 4 follow-ups over about a week. Exit the flow if the person places an order, so a new customer does not keep getting first-order emails.</p>
<ol>
<li>Email 1, immediately: deliver the promised offer, say what the brand sells, and link to bestsellers.</li>
<li>Email 2, after 1 day: brand story, proof and the products people buy first.</li>
<li>Email 3, after 2 to 3 days: answer common objections such as shipping, sizing or ingredients.</li>
<li>Email 4, after 2 days: a last reminder of the offer if it has not been used.</li>
</ol>
<p>Keep each email short, with one main button. Test the template in Gmail, Outlook and Apple Mail before the flow goes live.</p>

<h2>How do you set up a Klaviyo abandoned cart flow?</h2>
<p>Trigger abandoned cart from Started Checkout, not from a generic site visit. Wait about 30 to 60 minutes for the first email, then send one or two reminders. Filter out anyone who has placed an order since starting checkout.</p>
<ul>
<li>Show the products left in the cart with image, name and a return-to-checkout link.</li>
<li>Do not send the flow to people who already purchased the same checkout.</li>
<li>Keep the first email useful even if the discount is small or absent. The product reminder is the main job.</li>
<li>Check that dynamic product blocks still render when a product is unpublished.</li>
</ul>
<p>A related guide covers timing and examples: <a href="/blog/klaviyo-abandoned-cart-flow/">Klaviyo abandoned cart flow</a>.</p>

<h2>How do you set up Klaviyo browse abandonment?</h2>
<p>Trigger browse abandonment from Viewed Product. Wait a few hours, then send one reminder of the product that was viewed. Exclude people who started checkout or placed an order, so browse emails do not overlap cart emails.</p>
<p>Browse flows work best with a short delay, a single product block and a clear link back to that product page. If the catalogue is large, limit the flow to viewed products that are still in stock.</p>

<h2>How do you set up a Klaviyo post-purchase flow?</h2>
<p>Trigger post-purchase from Placed Order. The first email can confirm what happens next, then later emails can ask for a review, share care instructions or suggest a related product. Do not treat post-purchase as another sales blast on day one.</p>
<ol>
<li>Day 0 or 1: thank-you and what to expect with shipping or delivery.</li>
<li>After delivery: how to use the product and a review request.</li>
<li>Later: a related product or replenishment reminder if the catalogue supports it.</li>
</ol>
<p>If you also send SMS, keep texts for moments where a short reminder is enough, and collect SMS consent separately. See <a href="/klaviyo-sms-campaigns/">SMS campaigns</a>.</p>
<p>After those four flows are stable, add a lapsed-customer path: <a href="/blog/klaviyo-win-back-flow/">Klaviyo win-back flow</a>. Campaign audiences should follow <a href="/blog/klaviyo-segmentation-for-shopify/">Klaviyo segmentation for Shopify</a>.</p>

<h2>Which filters and checks matter before a flow goes live?</h2>
<p>Every revenue flow should stop when the person buys, skip unsubscribed profiles, and use emails that have been tested. Preview the flow with a real Shopify event, not only a manual preview.</p>
<ul>
<li>Flow filters: has not placed an order since starting this flow, where that rule fits.</li>
<li>Smart sending: decide whether a person can receive a campaign and a flow email on the same day.</li>
<li>UTM tags: keep campaign and flow traffic readable in analytics.</li>
<li>Forms: the welcome flow only works if the <a href="/klaviyo-signup-forms/">signup form</a> adds people to the right list.</li>
</ul>

<h2>Frequently Asked Questions</h2>
<h3>What is the best order to build Klaviyo flows?</h3>
<p>Build welcome first, then abandoned cart, then browse abandonment, then post-purchase. That order follows the customer from signup to first order and the next order.</p>
<h3>Should abandoned cart start from Added to Cart or Started Checkout?</h3>
<p>Started Checkout is the usual trigger because it means the shopper entered checkout. Added to Cart can create extra emails for people who were only browsing the cart.</p>
<h3>Can these flows run on a store that is not Shopify?</h3>
<p>Yes, if the store sends the matching events into Klaviyo. The trigger names can differ, but the welcome, cart, browse and post-purchase jobs stay the same.</p>
<h3>Does MailStora set these flows up in the client account?</h3>
<p>Yes. Flow setup is a custom quote. MailStora builds the triggers, filters, timing and emails in the live Klaviyo account and checks rendering before handoff.</p>
`.trim(),
    },
    {
        title: "Klaviyo Account Audit Checklist: 30+ Things to Fix Before Scaling Campaigns",
        slug: "klaviyo-account-audit-checklist",
        excerpt: "Use this 30+ point Klaviyo audit checklist before you send more campaigns. It covers account setup, forms, flows, segments, templates, deliverability and reporting.",
        coverImage: "/images/media/generated/klaviyo-campaign-management-hero.webp",
        category: "Email Marketing",
        tags: ["Klaviyo", "audit", "checklist", "campaigns", "deliverability", "flows"],
        author: AUTHOR,
        status: "published",
        publishedAt: PUBLISHED,
        updatedAt: PUBLISHED,
        metaTitle: "Klaviyo Account Audit Checklist: 30+ Checks | MailStora",
        metaDescription: "A 30+ point Klaviyo account audit checklist covering setup, forms, flows, segments, templates, deliverability and reporting before you scale campaigns.",
        readingTime: 10,
        content: `
<p><strong>Short answer:</strong> audit the Klaviyo account before you increase campaign volume. Check that the store integration, consent, core flows, engaged segments, templates and sending domain are sound. Scaling a broken setup usually sends more email to the wrong people, or to spam.</p>
<p>MailStora runs this as a <a href="/klaviyo-account-audit/">Klaviyo account audit</a>. The checklist below is the same set of checks, written so a team can review the account themselves.</p>

<h2>Why audit a Klaviyo account before scaling campaigns?</h2>
<p>Campaign volume magnifies whatever the account already does. If the welcome flow is off, the engaged segment is too wide, or the domain is not authenticated, more sends create more unsubscribes, spam complaints and missed sales. An audit finds those issues first.</p>

<h2>What should you check in Klaviyo account setup?</h2>
<ol>
<li>Shopify or store integration is connected and recent events are arriving.</li>
<li>Placed Order, Started Checkout and Viewed Product events match real store activity.</li>
<li>User roles are limited to people who need access.</li>
<li>Brand colours, logo and default sender name are consistent.</li>
<li>The from-address uses a domain the brand controls.</li>
<li>Lists and segments are named clearly enough for another person to use.</li>
<li>Historical contacts were imported with consent status intact. See <a href="/klaviyo-account-setup/">Klaviyo account setup</a>.</li>
</ol>

<h2>What should you check on signup forms?</h2>
<ol start="8">
<li>At least one live form collects email consent.</li>
<li>The form adds people to the list that triggers the welcome flow.</li>
<li>The mobile form is usable and does not cover the whole screen without a close button.</li>
<li>The offer on the form matches the first welcome email.</li>
<li>SMS signup, if used, asks for SMS consent separately. See <a href="/klaviyo-signup-forms/">sign-up forms</a>.</li>
</ol>

<h2>Which flows must be live and correctly filtered?</h2>
<ol start="13">
<li>Welcome series is live and exits after purchase.</li>
<li>Abandoned cart triggers from checkout and excludes people who already ordered.</li>
<li>Browse abandonment does not overlap the cart flow.</li>
<li>Post-purchase is live and does not repeat the welcome offer.</li>
<li>Win-back exists, or there is a written reason it does not.</li>
<li>Each flow email has a working button and product links.</li>
<li>Flow emails have been previewed on mobile. See <a href="/klaviyo-flow-setup/">flow setup</a>.</li>
</ol>

<h2>How should campaigns and segments be reviewed?</h2>
<ol start="20">
<li>Campaigns are not sent to the entire list by default. Segment rules are in <a href="/blog/klaviyo-segmentation-for-shopify/">Klaviyo segmentation for Shopify</a>.</li>
<li>An engaged segment exists, based on recent opens, clicks or purchases.</li>
<li>Unengaged profiles are excluded or suppressed.</li>
<li>Recent campaigns have a clear audience, offer and send time.</li>
<li>Subject lines and preview text are filled in.</li>
<li>Campaign reports are reviewed after each send. See <a href="/klaviyo-campaign-management/">email campaigns</a>.</li>
</ol>

<h2>What template and deliverability checks belong in the audit?</h2>
<ol start="26">
<li>Core templates render in Gmail, Outlook and Apple Mail.</li>
<li>Images have alt text and the email still makes sense if images are blocked.</li>
<li>The sending domain has SPF, DKIM and DMARC. See <a href="/email-deliverability/">email deliverability</a>.</li>
<li>Spam complaints and bounce rates are reviewed, not ignored.</li>
<li>Unsubscribe links work in a real inbox.</li>
<li>SMS, if enabled, has consent, quiet hours and a clear opt-out. See <a href="/klaviyo-sms-campaigns/">SMS campaigns</a>.</li>
</ol>

<h2>What should the audit produce?</h2>
<p>The useful output is a prioritised list: what is broken now, what should be fixed before the next campaign, and what can wait. Do not scale send volume until the core flows, engaged segment and authentication checks pass.</p>
<p>If the account also needs lifecycle work outside Klaviyo, that belongs under <a href="/email-automations/">email automations</a>.</p>

<h2>Frequently Asked Questions</h2>
<h3>How many points should a Klaviyo audit cover?</h3>
<p>A useful audit covers more than 30 checks across setup, forms, flows, segments, templates, deliverability and reporting. A shorter review often misses the issue that is actually limiting campaigns.</p>
<h3>Should you audit before or after a redesign?</h3>
<p>Audit first. A new template will not fix a missing cart flow, a weak engaged segment or an unauthenticated domain.</p>
<h3>Can an audit be done without changing the live account?</h3>
<p>Yes. The first pass is read-only. Fixes are a separate step after the findings are agreed.</p>
<h3>How is a MailStora Klaviyo audit priced?</h3>
<p>It is a custom quote, discussed per project after a review of the account and store.</p>
`.trim(),
    },
    {
        title: "Email Deliverability Guide: SPF, DKIM, DMARC & Primary Inbox Placement for Klaviyo",
        slug: "email-deliverability-spf-dkim-dmarc-klaviyo",
        excerpt: "Set up SPF, DKIM and DMARC for Klaviyo, then check the sending habits that affect primary inbox placement. This guide explains what each record does and how to verify it.",
        coverImage: "/images/media/generated/blog-dmarc-setup-klaviyo.webp",
        category: "Tutorial",
        tags: ["deliverability", "SPF", "DKIM", "DMARC", "Klaviyo", "inbox placement"],
        author: AUTHOR,
        status: "published",
        publishedAt: PUBLISHED,
        updatedAt: PUBLISHED,
        metaTitle: "Klaviyo SPF, DKIM & DMARC Deliverability Guide | MailStora",
        metaDescription: "Set up SPF, DKIM and DMARC for Klaviyo and check primary inbox placement. What each record does, how to verify it, and which sending habits still matter.",
        readingTime: 9,
        content: `
<p><strong>Short answer:</strong> authenticate the Klaviyo sending domain with SPF, DKIM and DMARC, send from that branded domain, and keep the list limited to people who asked for email. Authentication does not guarantee the primary inbox, but without it Gmail and Yahoo have a clear reason to filter or reject the mail.</p>
<p>MailStora handles this as <a href="/email-deliverability/">email deliverability</a> work. The steps below are the checks a store can verify in DNS and in Klaviyo.</p>

<h2>What do SPF, DKIM and DMARC do?</h2>
<p>SPF lists the servers allowed to send mail for a domain. DKIM adds a cryptographic signature so the receiver can confirm the message was not altered and was signed by the domain. DMARC tells receivers what to do when SPF or DKIM fails, and where to send reports.</p>
<p>For Klaviyo, the branded sending domain should pass DKIM, and DMARC should align with that domain. A default shared sending domain is weaker for a brand that wants consistent inbox placement.</p>

<h2>How do you set up a branded sending domain in Klaviyo?</h2>
<ol>
<li>In Klaviyo, add the domain or subdomain the brand will send from, such as <code>send.example.com</code> or the root domain if that is the chosen setup.</li>
<li>Copy the DNS records Klaviyo provides. These usually include DKIM records and any required supporting records.</li>
<li>Add the records at the DNS host. Do not create a second conflicting SPF record; merge includes into the existing SPF record if one already exists.</li>
<li>Wait for DNS to propagate, then use Klaviyo’s verify step.</li>
<li>Send a test to Gmail and check the message details for SPF, DKIM and DMARC results.</li>
</ol>
<p>A related walkthrough is <a href="/blog/dmarc-setup-klaviyo/">DMARC setup for Klaviyo</a>.</p>

<h2>How do you check SPF for Klaviyo?</h2>
<p>Look up the TXT records for the sending domain and confirm there is one SPF record. That record must include the services that send mail for the domain, including Klaviyo if Klaviyo sends as that domain. Two SPF records on the same host cause SPF to fail.</p>
<p>After a test send, Gmail’s “Show original” view should show SPF as pass for the authenticated setup. If SPF fails, check for a missing include, a duplicate record, or mail still going out from an old provider.</p>

<h2>How do you check DKIM for Klaviyo?</h2>
<p>Klaviyo provides the DKIM hostnames and values. After they are published, Klaviyo should show the domain as verified. In a received message, DKIM should pass and the signing domain should match the brand’s sending domain.</p>
<p>If DKIM fails, the usual causes are a mistyped record, a DNS host that added the domain name twice, or a flow still sending from an unverified address.</p>

<h2>How do you set DMARC without blocking your own mail?</h2>
<p>Start with a DMARC record at <code>_dmarc</code> on the organisational domain. A common first policy is <code>p=none</code> with a reporting address, so you can see who is sending as the domain. After legitimate mail is aligned, move to <code>quarantine</code> or <code>reject</code>.</p>
<p>DMARC passes when either SPF or DKIM passes and aligns with the visible from-domain. For Klaviyo, DKIM alignment is the usual path once the branded domain is verified.</p>

<h2>What else affects primary inbox placement?</h2>
<p>Authentication is required, but mailbox providers also watch complaints, bounces, engagement and list quality. A perfectly authenticated domain can still land in spam if the list is old or the mail is unwanted.</p>
<ul>
<li>Send campaigns to engaged segments, not the whole list by default.</li>
<li>Remove or suppress hard bounces and repeated non-engagers.</li>
<li>Warm a new domain before high volume. See <a href="/blog/klaviyo-sending-domain-warm-up/">Klaviyo sending domain warm-up</a>.</li>
<li>Keep templates clean and tested. Broken HTML is a separate problem from authentication. See <a href="/outlook-email-rendering-fix/">Outlook rendering fixes</a>.</li>
<li>Make unsubscribe easy and honour it.</li>
</ul>

<h2>How do you know if mail is reaching the primary inbox?</h2>
<p>Send tests to Gmail, Outlook and Yahoo and note the folder, not only whether the message arrived. Check Klaviyo bounce and spam complaint reports after real campaigns. Google Postmaster Tools can show domain reputation for Gmail if the domain has enough volume.</p>
<p>If authentication passes and placement is still poor, audit the list and the flows before changing DNS again. An <a href="/klaviyo-account-audit/">account audit</a> is the usual next step.</p>

<h2>Frequently Asked Questions</h2>
<h3>Does Klaviyo set up SPF, DKIM and DMARC automatically?</h3>
<p>Klaviyo provides the records for a branded sending domain, but someone still has to publish them in DNS and verify the domain. DMARC is added on the domain, not only inside Klaviyo.</p>
<h3>Is DMARC required to send from Klaviyo?</h3>
<p>Gmail and Yahoo expect bulk senders to authenticate with SPF or DKIM and to publish DMARC. A brand that sends regularly should treat DMARC as required, not optional.</p>
<h3>Will SPF, DKIM and DMARC put every email in the primary inbox?</h3>
<p>No. They prove the mail is authorised. Inbox placement still depends on consent, engagement, complaints and the content of the mail.</p>
<h3>How is MailStora deliverability work priced?</h3>
<p>It is a custom quote, discussed per project after a review of the domain, DNS and Klaviyo sending setup.</p>
`.trim(),
    },
];

export const AEO_GUIDE_SLUGS = AEO_GUIDES.map((g) => g.slug);

export function aeoGuideBySlug(slug: string) {
    return AEO_GUIDES.find((g) => g.slug === slug) || null;
}
