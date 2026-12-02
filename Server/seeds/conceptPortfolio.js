// Upserts the six fictional concept emails. Safe to re-run.
// Usage (from the Server folder): node seeds/conceptPortfolio.js
require('dotenv').config();
const mongoose = require('mongoose');
const PortfolioItem = require('../src/models/Portfolio');

const items = [
    ['brindlemark-black-friday', 'Brindlemark Black Friday Sale Email', 'Brindlemark', 'Klaviyo', 'Outdoor', 'Promotional campaign', true, -30],
    ['tessarine-order-confirmation', 'Tessarine Order Confirmation Email', 'Tessarine', 'Shopify', 'Home', 'Transactional', true, -29],
    ['saffrowe-beauty-welcome', 'Saffrowe Beauty Welcome Email', 'Saffrowe', 'Klaviyo', 'Beauty', 'Welcome', true, -28],
    ['ardentyne-abandoned-cart', 'Ardentyne Abandoned Cart Email', 'Ardentyne', 'Klaviyo', 'Audio', 'Abandoned cart', false, -27],
    ['orsolane-fashion-launch', 'Orsolane Winter Capsule Launch Email', 'Orsolane', 'Klaviyo', 'Fashion', 'Product launch', false, -26],
    ['pallimar-saas-newsletter', 'Pallimar SaaS Newsletter Email', 'Pallimar', 'HubSpot', 'SaaS', 'Newsletter', false, -25],
].map(([slug, title, clientName, esp, industry, emailType, featuredOnLanding, sortOrder]) => ({
    title,
    slug,
    clientName,
    type: 'Email Template',
    esp,
    industry,
    year: '2026',
    shortDescription: `Concept design. ${emailType} for ${clientName}, hand-coded as a 600px table email with bulletproof buttons.`,
    fullDescription: `Concept design for ${clientName}. Not a client project. Table-based HTML, VML bulletproof buttons, and a layout that stacks on mobile.`,
    whatWasIncluded: '600px table-based HTML\nVML bulletproof buttons\nMobile stacking\nConcept design, not a client project',
    coverImage: `/portfolio/concept/${slug}/thumb.webp`,
    desktopImages: [`/portfolio/concept/${slug}/desktop.webp`],
    mobileImages: [`/portfolio/concept/${slug}/mobile.webp`],
    fullTemplateFile: `/portfolio/concept/${slug}/email.html`,
    compatibility: ['Gmail', 'Outlook', 'Apple Mail'],
    tags: [industry.toLowerCase(), emailType.toLowerCase(), `${esp}-ready`, 'concept design'],
    status: 'published',
    featuredOnLanding,
    sortOrder,
    metaTitle: `${title.replace(' Email', '')} | MailStora`,
    metaDescription: `Concept ${emailType.toLowerCase()} email for ${clientName}: table-based HTML, bulletproof buttons, and a mobile-stacked layout.`,
}));

(async () => {
    await mongoose.connect(process.env.MONGODB_URI);
    for (const item of items) {
        await PortfolioItem.updateOne({ slug: item.slug }, { $set: item }, { upsert: true });
        console.log('Upserted', item.slug);
    }
    await mongoose.disconnect();
})().catch((err) => {
    console.error(err);
    process.exit(1);
});
