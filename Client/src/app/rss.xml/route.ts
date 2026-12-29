import { fetchAllBlogPosts, escapeXml } from "@/lib/blogPosts";
import { getCaseStudies, headlineOf } from "@/app/case-studies/data";

export const revalidate = 3600;

export async function GET() {
    const posts = await fetchAllBlogPosts();
    const studies = await getCaseStudies();
    const toolItems = [
        { title: "Free Email and Klaviyo Tools", path: "/tools/", description: "MailStora free tools index: Gmail HTML email size checker and Klaviyo email revenue calculator." },
        { title: "Gmail Clipping and HTML Email Size Checker", path: "/tools/email-size-checker/", description: "Paste HTML or upload a file to measure size against Gmail's 102 KB clipping limit." },
        { title: "Klaviyo Email Revenue and Flow ROI Calculator", path: "/tools/klaviyo-roi-calculator/", description: "Estimate email revenue opportunity from store revenue, list size, AOV and current email share." },
    ]
        .map((tool) => {
            const url = `https://mailstora.com${tool.path}`;
            return `    <item>
      <title>${escapeXml(tool.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date("2026-12-28T12:00:00.000Z").toUTCString()}</pubDate>
      <description>${escapeXml(tool.description)}</description>
    </item>`;
        })
        .join("\n");
    const caseItems = studies
        .map((study) => {
            const url = `https://mailstora.com/case-studies/${study.slug}/`;
            const date = new Date(study.updatedAt || study.createdAt || "2026-12-29T12:00:00.000Z").toUTCString();
            return `    <item>
      <title>${escapeXml(headlineOf(study))}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${date}</pubDate>
      <description>${escapeXml(study.caseStudy.summary || study.title)}</description>
    </item>`;
        })
        .join("\n");
    const postItems = posts
        .map((post) => {
            const url = `https://mailstora.com/blog/${post.slug}/`;
            const date = new Date(post.publishedAt || post.updatedAt || Date.now()).toUTCString();
            return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${date}</pubDate>
      <description>${escapeXml(post.excerpt || post.title)}</description>
    </item>`;
        })
        .join("\n");
    const items = `${toolItems}
${caseItems}
${postItems}`;

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>MailStora Blog</title>
    <link>https://mailstora.com/blog/</link>
    <description>Klaviyo, HTML email and deliverability guides from MailStora.</description>
    <language>en-us</language>
${items}
  </channel>
</rss>
`;

    return new Response(xml, {
        headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
        },
    });
}
