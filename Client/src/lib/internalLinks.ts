/** Broken or redirected internal URLs rewritten to the live destination. */
export const INTERNAL_LINK_REWRITES: Record<string, string> = {
    "/portfolio/black-friday-sale-email/": "/portfolio/e-commerce-seasonal-promo/",
    "/portfolio/black-friday-sale-email": "/portfolio/e-commerce-seasonal-promo/",
    "/portfolio/fashion-new-collection-launch-email/": "/portfolio/e-commerce-seasonal-promo/",
    "/portfolio/fashion-new-collection-launch-email": "/portfolio/e-commerce-seasonal-promo/",
    "/portfolio/professional-html-email-signature/": "/portfolio/professional-html-email-signature-for-insurance-agent/",
    "/portfolio/professional-html-email-signature": "/portfolio/professional-html-email-signature-for-insurance-agent/",
    "/portfolio/abandoned-cart-recovery-email/": "/portfolio/klaviyo-abandoned-cart-recovery-flow/",
    "/portfolio/abandoned-cart-recovery-email": "/portfolio/klaviyo-abandoned-cart-recovery-flow/",
    "/portfolio/order-confirmation-transactional-email/": "/portfolio/equipple-transactional-notification-email/",
    "/portfolio/order-confirmation-transactional-email": "/portfolio/equipple-transactional-notification-email/",
    "/portfolio/saas-welcome-onboarding-email/": "/portfolio/klaviyo-welcome-series-automation/",
    "/portfolio/saas-welcome-onboarding-email": "/portfolio/klaviyo-welcome-series-automation/",
    "/portfolio/weekly-marketing-newsletter-email/": "/newsletter-email-templates/",
    "/portfolio/weekly-marketing-newsletter-email": "/newsletter-email-templates/",
    "/portfolio/investment-programes-passport-legacy/": "/portfolio/investment-programs-passport-legacy/",
    "/portfolio/investment-programes-passport-legacy": "/portfolio/investment-programs-passport-legacy/",
    "/portfolio": "/portfolio/",
    "/blog/why-email-looks-broken-in-outlook": "/blog/why-email-looks-broken-in-outlook/",
    "/blog/why-your-emails-land-in-spam-and-what-to-do-about-it/": "/blog/why-emails-go-to-spam/",
    "/blog/why-your-emails-land-in-spam-and-what-to-do-about-it": "/blog/why-emails-go-to-spam/",
};

const HREF_RE = /href=(["'])([^"']+)\1/gi;

/** Rewrite known broken, misspelled or slashless internal hrefs in HTML. */
export function rewriteInternalLinks(html: string): string {
    if (!html) return html;
    return html.replace(HREF_RE, (full, quote: string, href: string) => {
        const next = INTERNAL_LINK_REWRITES[href];
        return next ? `href=${quote}${next}${quote}` : full;
    });
}
