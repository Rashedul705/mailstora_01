/** Canonical robots.txt: allow search and AI crawlers, keep private paths closed. */
export const ROBOTS_TXT = `# MailStora robots.txt
# Search engines and AI assistants may crawl public pages.
# Private admin, API and utility paths stay closed.

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/
Disallow: /Email_Template/
Disallow: /Email_Template_Index/
Disallow: /checkout/

Sitemap: https://mailstora.com/sitemap.xml
`;

const REQUIRED_AGENTS = [
    "Googlebot",
    "Bingbot",
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "PerplexityBot",
    "ClaudeBot",
    "Google-Extended",
];

/** Keep admin-edited robots.txt, but always allow the major search and AI crawlers. */
export function withAiCrawlerAllows(body: string): string {
    const text = body.trim() || ROBOTS_TXT.trim();
    const missing = REQUIRED_AGENTS.filter((agent) => !new RegExp(`User-agent:\\s*${agent}\\b`, "i").test(text));
    const blocks = missing.map((agent) => `User-agent: ${agent}\nAllow: /`).join("\n\n");
    const sitemap = /Sitemap:\s*https:\/\/mailstora\.com\/sitemap\.xml/i.test(text)
        ? ""
        : "\n\nSitemap: https://mailstora.com/sitemap.xml";
    return `${blocks ? `${blocks}\n\n` : ""}${text}${sitemap}\n`;
}
