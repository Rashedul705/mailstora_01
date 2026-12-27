#!/usr/bin/env node
// Ping IndexNow (Bing, Yandex, Seznam, Naver) with new or updated MailStora URLs.
// Usage:
//   node scripts/indexnow-ping.mjs https://mailstora.com/blog/example/
//   node scripts/indexnow-ping.mjs --sitemap
// Google does not use IndexNow. Submit those URLs in Search Console.

const KEY = process.env.INDEXNOW_KEY || "0595cdf30114699ca8b6e3fc3a09ac6c";
const HOST = "mailstora.com";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

async function urlsFromSitemap() {
    const res = await fetch(`https://${HOST}/sitemap.xml`);
    if (!res.ok) throw new Error(`Could not read sitemap: ${res.status}`);
    const xml = await res.text();
    return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).filter((u) => u.startsWith(`https://${HOST}/`));
}

const args = process.argv.slice(2);
const urls = args.includes("--sitemap") ? await urlsFromSitemap() : args.filter((u) => u.startsWith(`https://${HOST}/`));

if (!urls.length) {
    console.error("Add one or more https://mailstora.com URLs, or pass --sitemap.");
    process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls.slice(0, 10000) }),
});

console.log(`IndexNow ${res.status}: submitted ${Math.min(urls.length, 10000)} URL(s)`);
if (!res.ok) process.exit(1);
