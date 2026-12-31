export type FaqItem = { question: string; answer: string };

export function faqFromHtml(html: string): FaqItem[] {
    if (!html) return [];
    const start = html.search(/<h2[^>]*>[^<]*(Frequently Asked|FAQ)[^<]*<\/h2>/i);
    if (start < 0) return [];
    const rest = html.slice(start);
    const nextH2 = rest.slice(1).search(/<h2/i);
    const part = nextH2 >= 0 ? rest.slice(0, nextH2 + 1) : rest;
    const out: FaqItem[] = [];
    part.replace(/<h3[^>]*>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h3|$)/gi, (_m, q: string, a: string) => {
        const question = q.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
        const answer = a.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
        if (question && answer) out.push({ question, answer });
        return "";
    });
    return out;
}

export function hasFaqHeading(html: string) {
    return /<h2[^>]*>[^<]*(Frequently Asked|FAQ)[^<]*<\/h2>/i.test(html || "");
}

export function faqHtml(items: FaqItem[]) {
    if (!items.length) return "";
    const blocks = items
        .map((item) => `<h3>${escapeHtml(item.question)}</h3>\n<p>${escapeHtml(item.answer)}</p>`)
        .join("\n");
    return `<h2>Frequently Asked Questions</h2>\n${blocks}`;
}

function escapeHtml(value: string) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}
