/** Pull Q&A pairs from a post's FAQ heading block (h3 question + following answer). */
function extractFaqFromHtml(html) {
  if (!html || typeof html !== 'string') return [];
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

function normalizeFaqItems(items) {
  if (!Array.isArray(items)) return [];
  return items
    .map((item) => ({
      question: String(item?.question || item?.q || '').trim(),
      answer: String(item?.answer || item?.a || '').trim(),
    }))
    .filter((item) => item.question && item.answer);
}

module.exports = { extractFaqFromHtml, normalizeFaqItems };
