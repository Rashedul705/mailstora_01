export type PortfolioSeo = {
    metaTitle?: string;
    metaDescription?: string;
    shortDescription?: string;
    fullDescription?: string;
    whatWasIncluded?: string;
};

/** Public titles, descriptions and expanded briefs for thin or truncated portfolio pages. */
export const PORTFOLIO_SEO: Record<string, PortfolioSeo> = {
    "professional-html-email-signature-for-insurance-agent": {
        metaTitle: "Insurance Agent HTML Signature | MailStora",
        metaDescription: "Clickable HTML email signature for a health insurance agent, with a review link, contact details and social icons that stay sharp in Gmail and Outlook.",
    },
    "canadian-choice-real-homes-real-installations-real-results-flow": {
        metaTitle: "Canadian Choice Real Homes Flow | MailStora",
        metaDescription: "Canadian Choice newsletter template with clean type, a video showcase and clear calls to action, built as responsive HTML for Outlook, Gmail and mobile.",
    },
    "investment-programs-passport-legacy": {
        metaDescription: "Passport Legacy sales email rebuilt as a branded HTML template matched to the website colours and coded for Outlook, Gmail and mobile inboxes.",
    },
    "equipple-transactional-notification-email": {
        metaDescription: "Equipple transactional notification email: scannable HTML with merge tags, clear status details and a layout that holds up in Outlook and mobile inboxes.",
    },
    "saas-onboarding-sequence": {
        metaDescription: "TechFlow SaaS onboarding sequence in Klaviyo: five focused emails, one action per message, and templates tested in Gmail and Apple Mail. See the case study.",
        fullDescription: `TechFlow needed a SaaS onboarding sequence that moved new users from signup to the first useful action. The original emails mixed several asks in one message, so the next step was easy to miss.

The brief was a five-email Klaviyo sequence with one action per email, clearer hierarchy and templates that stayed readable on mobile. MailStora wrote the structure, coded the HTML and set the flow so each message pointed to a single in-product step.

Build and QA covered table-based HTML, live text, bulletproof buttons and inbox checks in Gmail and Apple Mail. Copy stayed factual to the product steps. Performance numbers for this project are reported on the matching case study, not invented on this page.

Read the <a href="/case-studies/saas-onboarding-sequence/">TechFlow onboarding case study</a>, see <a href="/klaviyo-flow-setup/">Klaviyo flow setup</a>, or compare the studio <a href="/portfolio/klaviyo-welcome-series-automation/">welcome series automation</a>.`,
        whatWasIncluded: "Five onboarding email templates\nOne primary action per email\nKlaviyo flow structure\nMobile-readable HTML\nInbox checks in Gmail and Apple Mail",
    },
    "corporate-email-signature": {
        metaDescription: "Apex Financial HTML email signature standardised for a 50+ person team, with clickable details and install notes for Outlook 365 and Gmail.",
        fullDescription: `Apex Financial needed one HTML email signature the whole team could use. People were sending mixed layouts, missing links and logos that broke when pasted into Outlook or Gmail.

The brief was a single corporate signature: name, role, phone, email, site and a company banner, with clickable fields and a layout that survived copy-paste into the two clients the team actually used.

MailStora built table-based HTML, hosted the images, and wrote an installation guide for Outlook 365 and Gmail. QA checked link targets, image sizes and that the banner did not collapse when images were blocked.

See the <a href="/case-studies/corporate-email-signature/">Apex Financial signature case study</a> and the <a href="/html-email-signature-design/">HTML email signature design</a> service. For a public signature example, see the <a href="/portfolio/professional-html-email-signature-for-insurance-agent/">insurance agent signature</a>.`,
        whatWasIncluded: "HTML signature for a 50+ person team\nClickable phone, email and site links\nCompany banner\nOutlook 365 and Gmail install guide",
    },
    "e-commerce-seasonal-promo": {
        metaDescription: "Urban Vogue seasonal promo email in Klaviyo: a mobile-first product grid, dark-mode checks and HTML that degrades cleanly in older inboxes.",
        fullDescription: `Urban Vogue needed a seasonal campaign email that could show a product grid without collapsing on mobile or in older clients. The previous layout was hard to scan, and dark mode made some product blocks hard to read.

The brief was a Klaviyo campaign template: hero, product grid, prices and a single shop button, coded so columns stacked cleanly and images kept useful alt text.

MailStora built mobile-first HTML, checked dark-mode contrast and tested the grid in Gmail, Apple Mail and iOS Mail. Dynamic product blocks were set up so the merchandising team could swap items without rewriting the template.

Campaign results for this send are on the <a href="/case-studies/e-commerce-seasonal-promo/">Urban Vogue case study</a>. Related services: <a href="/klaviyo-campaign-management/">Klaviyo campaign management</a> and <a href="/klaviyo-email-templates/">Klaviyo email templates</a>.`,
        whatWasIncluded: "Custom Klaviyo campaign HTML\nMobile-first product grid\nDark mode checks\nDynamic product blocks\nInbox tests in Gmail, Apple Mail and iOS Mail",
    },
    "canadian-choice-windows-doors": {
        metaDescription: "Canadian Choice seasonal Mailchimp template rebuilt in HTML after the old email broke in Outlook. Responsive layout tested in Gmail, Outlook and Apple Mail.",
        fullDescription: `Canadian Choice needed a seasonal campaign email that still worked in Outlook. The previous template broke in desktop Outlook, so a share of business readers saw a damaged layout.

The brief was a rebuild: Mailchimp-ready HTML, a readable seasonal offer, and a layout that held in Outlook 365 as well as Gmail, Apple Mail and iOS Mail.

MailStora recoded the template with tables and inline CSS, kept headlines as live text, and checked the rebuilt email in those clients. The work focused on rendering and structure rather than a new brand system.

The measured campaign outcome is on the <a href="/case-studies/canadian-choice-windows-doors/">Canadian Choice case study</a>. Related pages: <a href="/outlook-email-rendering-fix/">Outlook email rendering fix</a> and <a href="/mailchimp-email-templates/">Mailchimp email templates</a>. A later Canadian Choice piece is the <a href="/portfolio/canadian-choice-real-homes-real-installations-real-results-flow/">Real Homes flow email</a>.`,
        whatWasIncluded: "Mailchimp HTML rebuild\nOutlook-safe tables and inline CSS\nLive-text headline and offer\nResponsive seasonal layout\nTests in Gmail, Outlook 365, Apple Mail and iOS Mail",
    },
    "klaviyo-post-purchase-win-back-flow": {
        fullDescription: `This MailStora studio build shows a Klaviyo post-purchase and win-back flow for a coffee brand. It is a structure sample, not a client revenue case.

The brief was two jobs in one system: look after the order that just happened, then wait long enough before asking a lapsed buyer to return. Email 1 confirms the order and holds any cross-sell until fulfillment. Email 2, after delivery, adds care notes and one matching product. Email 3 asks for a review. A separate 75-day wait with no new order starts the win-back email.

Build and QA covered the Placed Order trigger, fulfillment wait, review request, win-back split and hand-coded HTML checked in Gmail, Outlook, Apple Mail and iOS Mail. No revenue or review-rate claim is made.

Related pages: <a href="/klaviyo-flow-setup/">Klaviyo flow setup</a>, <a href="/blog/klaviyo-flows-shopify-ecommerce-setup/">Klaviyo flows for Shopify</a> and the <a href="/portfolio/klaviyo-abandoned-cart-recovery-flow/">abandoned cart recovery flow</a>.`,
        whatWasIncluded: "Placed Order trigger\nFulfillment wait\nOrder follow-up email\nCross-sell after delivery\nReview request\n75-day win-back path\nOutlook-safe HTML",
    },
    "klaviyo-seasonal-campaign-segmentation": {
        fullDescription: `This MailStora studio build shows a Klaviyo seasonal campaign sent to an engaged segment. It is a planning and template sample, not a client revenue report.

The brief was a seasonal send that did not go to the whole list. The audience is profiles who opened or clicked in the last 90 days. Unengaged profiles are excluded. A follow-up can go to engaged non-openers after the first send.

The template is modular: hero, two product rows and a closing note. HTML is table-based for Outlook, with a preheader and unsubscribe line. QA covered segment definition, exclusion of unengaged profiles, mobile stacking and inbox checks in Gmail, Outlook and Apple Mail. No campaign revenue is claimed.

Related pages: <a href="/klaviyo-campaign-management/">Klaviyo campaign management</a>, <a href="/klaviyo-account-audit/">Klaviyo account audit</a> and the <a href="/tools/klaviyo-roi-calculator/">Klaviyo email revenue calculator</a>.`,
        whatWasIncluded: "Engaged 90-day segment\nUnengaged exclusion\nModular campaign template\nOutlook-safe HTML\nNon-opener follow-up plan",
    },
    "klaviyo-welcome-series-automation": {
        fullDescription: `This MailStora studio build shows a Klaviyo welcome series for an apparel brand. It is a flow-structure sample, not a client performance case.

The brief was a short welcome path: greet the subscriber, tell the brand story, give a first-order reason to buy, then show starting products. The flow starts when a profile joins the list and has not placed an order. If a purchase happens, the profile exits so a new customer does not keep getting first-order mail.

Email 1 tells the brand story and gives a first-order code. Email 2 introduces three starting products. Email 3 covers care and process. The sample email is hand-coded HTML, checked in Gmail, Outlook, Apple Mail and iOS Mail. No performance claim is made.

Related pages: <a href="/klaviyo-flow-setup/">Klaviyo flow setup</a>, <a href="/blog/klaviyo-welcome-series/">Klaviyo welcome series guide</a> and <a href="/klaviyo-signup-forms/">sign-up forms</a>.`,
        whatWasIncluded: "List-join trigger\nPurchase exit split\nBrand story email\nFirst-order incentive\nProduct discovery row\nEditable Klaviyo sections",
    },
};

export function applyPortfolioSeo<T extends { slug?: string; metaTitle?: string; metaDescription?: string; shortDescription?: string; fullDescription?: string; whatWasIncluded?: string }>(item: T): T {
    const seo = item.slug ? PORTFOLIO_SEO[item.slug] : undefined;
    if (!seo) return item;
    return {
        ...item,
        metaTitle: seo.metaTitle || item.metaTitle,
        metaDescription: seo.metaDescription || item.metaDescription,
        shortDescription: seo.shortDescription || item.shortDescription,
        fullDescription: seo.fullDescription || item.fullDescription,
        whatWasIncluded: seo.whatWasIncluded || item.whatWasIncluded,
    };
}
