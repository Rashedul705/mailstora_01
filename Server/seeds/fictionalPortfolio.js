// Upserts the six fictional-brand portfolio templates stored in seeds/content/portfolioItems.json.
// Safe to re-run: matches by slug, leaves every other portfolio item alone, and does not reset view counts.
// Usage (from the Server folder, with MONGODB_URI set): node seeds/fictionalPortfolio.js
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const { BSON } = require('mongodb');
const PortfolioItem = require('../src/models/Portfolio');

const SLUGS = [
    'orsolane-fashion-launch',
    'saffrowe-beauty-welcome',
    'brindlemark-black-friday',
    'ardentyne-abandoned-cart',
    'pallimar-saas-newsletter',
    'tessarine-order-confirmation',
];

(async () => {
    if (!process.env.MONGODB_URI) throw new Error('Set MONGODB_URI in Server/.env first.');
    const docs = BSON.EJSON.parse(
        fs.readFileSync(path.join(__dirname, 'content/portfolioItems.json'), 'utf8'),
        { relaxed: true }
    );
    const items = SLUGS.map((slug) => docs.find((d) => d.slug === slug));
    if (items.some((d) => !d)) {
        throw new Error(`Expected all of: ${SLUGS.join(', ')}`);
    }

    await mongoose.connect(process.env.MONGODB_URI);
    for (const doc of items) {
        const id = doc._id;
        const item = { ...doc };
        delete item._id;
        delete item.__v;
        delete item.views;
        await PortfolioItem.updateOne(
            { slug: item.slug },
            { $set: item, $setOnInsert: { _id: id, views: 0 } },
            { upsert: true }
        );
        console.log('Upserted:', item.slug);
    }
    await mongoose.disconnect();
})().catch((err) => {
    console.error(err);
    process.exit(1);
});
