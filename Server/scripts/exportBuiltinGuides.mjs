#!/usr/bin/env node
// Snapshot the Client hardcoded guides into Server/src/data/builtinGuides.json
// so the admin "Import built-in guides" action can insert them without a code deploy of post bodies.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const clientLib = join(root, 'Client/src/lib');

const { AEO_GUIDES } = await import(pathToFileURL(join(clientLib, 'aeoGuides.ts')).href);
const { BOFU_GUIDES } = await import(pathToFileURL(join(clientLib, 'bofuGuides.ts')).href);
const { BUYER_GUIDES } = await import(pathToFileURL(join(clientLib, 'buyerGuides.ts')).href);

function extractFaq(html) {
  if (!html) return [];
  const start = html.search(/<h2[^>]*>[^<]*(Frequently Asked|FAQ)[^<]*<\/h2>/i);
  if (start < 0) return [];
  const rest = html.slice(start);
  const nextH2 = rest.slice(1).search(/<h2/i);
  const part = nextH2 >= 0 ? rest.slice(0, nextH2 + 1) : rest;
  const out = [];
  part.replace(/<h3[^>]*>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h3|$)/gi, (_m, q, a) => {
    const question = String(q).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    const answer = String(a).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (question && answer) out.push({ question, answer });
    return '';
  });
  return out;
}

const guides = [...AEO_GUIDES, ...BOFU_GUIDES, ...BUYER_GUIDES].map((g) => ({
  title: g.title,
  slug: g.slug,
  excerpt: g.excerpt,
  content: g.content,
  coverImage: g.coverImage,
  category: g.category,
  tags: g.tags,
  author: g.author,
  status: 'published',
  publishedAt: g.publishedAt,
  updatedAt: g.updatedAt,
  metaTitle: g.metaTitle,
  metaDescription: g.metaDescription,
  canonical: `https://mailstora.com/blog/${g.slug}/`,
  ogImage: g.coverImage,
  readingTime: g.readingTime,
  faqItems: extractFaq(g.content),
  relatedSlugs: [],
}));

const outDir = join(root, 'Server/src/data');
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'builtinGuides.json');
writeFileSync(outFile, JSON.stringify(guides, null, 2));
console.log(`Wrote ${guides.length} guides to ${outFile}`);
