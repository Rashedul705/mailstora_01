import { rewriteInternalLinks } from "./internalLinks";
import { hostedSrc, rewriteHostedText } from "./hostedImages";

type OverlayPost = {
    slug: string;
    title: string;
    excerpt?: string;
    content?: string;
    coverImage?: string;
    metaTitle?: string;
    metaDescription?: string;
    readingTime?: number;
};

/** Older duplicate spam URL consolidated into the stronger guide. */
export const REDIRECTED_BLOG_SLUGS = new Set(["why-your-emails-land-in-spam-and-what-to-do-about-it"]);

export const BLOG_META_OVERRIDES: Record<string, { title?: string; metaTitle?: string; metaDescription?: string; excerpt?: string }> = {
    "email-deliverability-spf-dkim-dmarc-klaviyo": {
        metaTitle: "Klaviyo SPF, DKIM & DMARC Deliverability Guide | MailStora",
    },
    "why-email-looks-broken-in-outlook": {
        title: "Why Outlook Breaks Email Layouts: Causes and Symptoms",
        metaTitle: "Why Outlook Breaks Email Layouts | MailStora",
        metaDescription: "Why classic Outlook breaks HTML email: Word rendering, image gaps, missing backgrounds, font swaps and spacing bugs, plus how to test before you send.",
        excerpt: "Classic Outlook uses Microsoft Word to draw HTML email, so layouts that look fine in Gmail can show gaps, missing backgrounds and swapped fonts. This guide explains the symptoms and causes.",
    },
    "fix-html-emails-breaking-in-outlook": {
        title: "How to Fix HTML Emails That Break in Outlook (2026 Guide)",
        metaTitle: "Fix HTML Emails Breaking in Outlook (2026) | MailStora",
    },
    "hubspot-custom-coded-email-template": {
        metaTitle: "HubSpot Email Templates: Custom Coded Guide | MailStora",
        metaDescription: "HubSpot email templates with custom coded modules and HubL. Tested in Outlook and Gmail so marketers can edit content without breaking the layout.",
    },
    "klaviyo-sending-domain-warm-up": {
        metaTitle: "Klaviyo Sending Domain: Warm-Up Guide | MailStora",
        metaDescription: "Warm up a new Klaviyo branded sending domain over 4 to 6 weeks: start with engaged subscribers, grow volume slowly, and watch bounce and spam rates.",
    },
    "hire-email-developer-vs-agency": {
        metaTitle: "Hire an Email Developer: Freelance or Agency | MailStora",
        metaDescription: "Hire an email developer as a freelancer or agency. Compare cost, speed, Outlook testing and risk for Mailchimp, Klaviyo and custom HTML email work.",
    },
};

const FAQ_BLOCKS: Record<string, string> = {
    "why-email-looks-broken-in-outlook": `
<h2>Frequently Asked Questions</h2>
<h3>Why does Outlook break emails that look fine in Gmail?</h3>
<p>Classic Outlook for Windows draws HTML with Microsoft Word. Word ignores much of the CSS that Gmail and Apple Mail support, so tables, images, fonts and spacing can shift.</p>
<h3>Is this the same as the Outlook fix guide?</h3>
<p>This page explains the symptoms and causes. The step-by-step repairs are in <a href="/blog/fix-html-emails-breaking-in-outlook/">how to fix HTML emails that break in Outlook</a>.</p>
<h3>Does new Outlook have the same problems?</h3>
<p>New Outlook and Outlook on the web use a different engine and usually behave more like a browser. Classic desktop Outlook is still the strictest test.</p>
<h3>Can MailStora repair a broken Outlook template?</h3>
<p>Yes. Outlook rendering fixes are a custom quote. See <a href="/outlook-email-rendering-fix/">Outlook email rendering fix</a> or <a href="/contact/">contact MailStora</a>.</p>
`.trim(),
    "how-to-write-an-html-email-from-scratch-the-right-way-": `
<h2>Frequently Asked Questions</h2>
<h3>Should an HTML email use tables or divs?</h3>
<p>Use tables for the layout. Divs, flexbox and CSS grid are unreliable in classic Outlook, which still renders mail with Microsoft Word.</p>
<h3>How wide should an HTML email be?</h3>
<p>Most templates use a 600 to 640 pixel content width, with a fluid outer table so the email can shrink on a phone.</p>
<h3>Do I need inline CSS?</h3>
<p>Yes. Many clients strip or ignore stylesheet rules, so the styles that control layout, colour and type should be inline.</p>
<h3>Where can I get a production HTML email built?</h3>
<p>MailStora hand-codes templates for Outlook, Gmail and Apple Mail. See <a href="/html-email-template-development/">HTML email template development</a> or <a href="/contact/">contact us</a>.</p>
`.trim(),
};

const PREPEND: Record<string, string> = {
    "why-email-looks-broken-in-outlook": `<p><strong>Short answer:</strong> classic Outlook for Windows draws email with Microsoft Word, so image gaps, missing backgrounds, swapped fonts and odd spacing are symptoms of that engine. This page explains those causes. For the repair steps, use <a href="/blog/fix-html-emails-breaking-in-outlook/">how to fix HTML emails that break in Outlook</a>.</p>`,
    "fix-html-emails-breaking-in-outlook": `<p>If you first need the symptoms and causes, read <a href="/blog/why-email-looks-broken-in-outlook/">why Outlook breaks email layouts</a>. This guide is the 2026 repair checklist.</p>`,
    "gmail-clipping-102kb-limit": `<p>Check a template before you send it with the free <a href="/tools/email-size-checker/">Gmail clipping and HTML email size checker</a>.</p>`,
    "klaviyo-welcome-series": `<p>For a public welcome-flow example, see the <a href="/portfolio/klaviyo-welcome-series-automation/">Klaviyo welcome series automation</a>.</p>`,
};

const HTML_FROM_SCRATCH_LINK = `<p>If you are coding a template yourself, start with <a href="/blog/how-to-write-an-html-email-from-scratch-the-right-way-/">how to write an HTML email from scratch</a>.</p>`;

const HTML_FROM_SCRATCH_SOURCES = new Set([
    "klaviyo-custom-html-template",
    "ai-generated-email-templates",
    "email-testing-checklist",
    "gmail-clipping-102kb-limit",
    "figma-to-html-email-handoff-checklist",
    "bulletproof-email-buttons",
    "dark-mode-email-design",
    "responsive-email-not-working-mobile",
    "accessible-email-design",
    "import-custom-html-template-mailchimp",
    "hubspot-custom-coded-email-template",
]);

function hasFaq(html: string) {
    return /<h2[^>]*>[^<]*(Frequently Asked|FAQ)[^<]*<\/h2>/i.test(html);
}

function wordCount(html: string) {
    return html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
}

/** Apply public SEO overlays so live API content picks up link, FAQ and title fixes. */
export function prepareBlogPost<T extends OverlayPost>(post: T): T {
    const overlay = BLOG_META_OVERRIDES[post.slug] || {};
    let content = rewriteInternalLinks(post.content || "");
    const prepend = PREPEND[post.slug];
    if (prepend && !content.includes(prepend.slice(0, 40))) content = `${prepend}\n${content}`;
    if (HTML_FROM_SCRATCH_SOURCES.has(post.slug) && !content.includes("/blog/how-to-write-an-html-email-from-scratch-the-right-way-/")) {
        content = `${content}\n${HTML_FROM_SCRATCH_LINK}`;
    }
    const faq = FAQ_BLOCKS[post.slug];
    if (faq && !hasFaq(content)) content = `${content}\n${faq}`;
    const readingTime = post.readingTime && post.readingTime > 1 ? post.readingTime : Math.max(1, Math.round(wordCount(content) / 220));
    const excerpt = overlay.excerpt || post.excerpt;
    return {
        ...post,
        ...overlay,
        content: rewriteHostedText(content),
        readingTime,
        title: overlay.title || post.title,
        metaTitle: overlay.metaTitle || post.metaTitle,
        metaDescription: overlay.metaDescription || post.metaDescription,
        excerpt: excerpt ? rewriteHostedText(excerpt) : excerpt,
        coverImage: post.coverImage ? hostedSrc(post.coverImage) || post.coverImage : post.coverImage,
    };
}

export function isPublicBlogSlug(slug: string) {
    return Boolean(slug) && !REDIRECTED_BLOG_SLUGS.has(slug);
}
