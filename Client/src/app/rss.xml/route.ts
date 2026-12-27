import { fetchAllBlogPosts, escapeXml } from "@/lib/blogPosts";

export const revalidate = 3600;

export async function GET() {
    const posts = await fetchAllBlogPosts();
    const items = posts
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
