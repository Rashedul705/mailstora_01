const CONCEPT_SLUGS = [
    'brindlemark-black-friday',
    'tessarine-order-confirmation',
    'saffrowe-beauty-welcome',
    'ardentyne-abandoned-cart',
    'orsolane-fashion-launch',
    'pallimar-saas-newsletter',
];

function isHiddenConceptItem(item) {
    if (!item) return false;
    if (item.concept) return true;
    if (item.slug && CONCEPT_SLUGS.includes(item.slug)) return true;
    if (/^concept design$/i.test(String(item.clientName || '').trim())) return true;
    return (item.tags || []).some((tag) => /concept design/i.test(String(tag)));
}

function publicPortfolioFilter(extra = {}) {
    return {
        ...extra,
        slug: extra.slug || { $nin: CONCEPT_SLUGS },
        clientName: extra.clientName || { $not: /^concept design$/i },
        tags: extra.tags || { $nin: ['concept design'] },
        concept: { $ne: true },
    };
}

module.exports = { CONCEPT_SLUGS, isHiddenConceptItem, publicPortfolioFilter };
