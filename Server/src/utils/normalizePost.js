const { extractFaqFromHtml, normalizeFaqItems } = require('./blogFaq');

const CATEGORIES = new Set(['Email Marketing', 'Digital Marketing', 'Business Growth', 'Tutorial', 'Case Study']);

function asDate(value) {
  if (!value) return undefined;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

function normalizeAuthor(author) {
  if (!author) return { name: 'Rashedul Islam' };
  if (typeof author === 'string') return { name: author.trim() || 'Rashedul Islam' };
  return { name: String(author.name || 'Rashedul Islam').trim() || 'Rashedul Islam' };
}

function normalizeRelated(slugs) {
  if (!Array.isArray(slugs)) return [];
  return [...new Set(slugs.map((s) => String(s || '').trim().toLowerCase()).filter(Boolean))];
}

/** Shape admin/import payloads so existing posts keep working and new fields persist. */
function normalizePostPayload(raw = {}, { extractFaq = false } = {}) {
  const data = { ...raw };
  delete data._id;
  delete data.__v;
  delete data.views;
  delete data.createdAt;
  delete data.updatedAt;

  if (data.slug) data.slug = String(data.slug).trim().toLowerCase();
  if (data.author !== undefined) data.author = normalizeAuthor(data.author);
  if (data.category && !CATEGORIES.has(data.category)) {
    if (data.category === 'Tutorials') data.category = 'Tutorial';
    else if (data.category === 'Case Studies') data.category = 'Case Study';
  }
  if (data.tags && !Array.isArray(data.tags)) data.tags = [];
  if (data.canonical !== undefined) data.canonical = String(data.canonical || '').trim();
  if (data.ogImage !== undefined) data.ogImage = String(data.ogImage || '').trim();
  if (data.coverImage !== undefined) data.coverImage = String(data.coverImage || '').trim();

  if (data.faqItems !== undefined) data.faqItems = normalizeFaqItems(data.faqItems);
  else if (extractFaq && data.content) data.faqItems = extractFaqFromHtml(data.content);

  if (data.relatedSlugs !== undefined) data.relatedSlugs = normalizeRelated(data.relatedSlugs);

  if (data.publishedAt !== undefined) data.publishedAt = asDate(data.publishedAt);
  if (data.scheduledAt !== undefined) data.scheduledAt = asDate(data.scheduledAt);

  if (data.status === 'scheduled' && data.scheduledAt && !data.publishedAt) {
    data.publishedAt = data.scheduledAt;
  }
  if (data.status === 'published' && !data.publishedAt) {
    data.publishedAt = new Date();
  }

  return data;
}

module.exports = { normalizePostPayload, CATEGORIES };
