// Upserts the four MailStora Klaviyo studio builds. Safe to re-run.
// Usage (from the Server folder): node seeds/klaviyoPortfolio.js
require('dotenv').config();
const mongoose = require('mongoose');
const PortfolioItem = require('../src/models/Portfolio');

const items = [
    {
        slug: 'klaviyo-abandoned-cart-recovery-flow',
        title: 'Klaviyo Abandoned Cart Recovery Flow',
        type: 'Klaviyo Flow',
        industry: 'Home goods',
        shortDescription: 'A three-email Klaviyo abandoned cart flow with a checkout trigger, timed waits, a placed-order split, and a saved-cart email.',
        fullDescription: 'This MailStora studio build shows how a Klaviyo abandoned cart recovery flow is structured. The flow starts on Started Checkout when Placed Order is zero. Email 1 waits one hour and shows the saved cart. A split then checks whether an order was placed. If not, email 2 answers shipping and returns, and email 3 is the last reminder. The sample email is hand-coded, table-based HTML. No revenue figure is claimed.',
        whatWasIncluded: 'Started Checkout trigger\nPlaced Order split\nThree timed emails\nSaved-cart product rows\nShipping and returns objection handling\nOutlook-safe HTML',
        tags: ['klaviyo', 'abandoned cart flow', 'klaviyo flows', 'klaviyo automation'],
        customMetric: '3-email cart flow',
        sortOrder: -40,
    },
    {
        slug: 'klaviyo-welcome-series-automation',
        title: 'Klaviyo Welcome Series Automation',
        type: 'Klaviyo Flow',
        industry: 'Apparel',
        shortDescription: 'A three-email Klaviyo welcome series with a list trigger, a purchase exit split, brand story, first-order offer, and product discovery.',
        fullDescription: 'This MailStora studio build shows a Klaviyo welcome series automation. The flow starts when a profile joins the list and has not placed an order. Email 1 tells the brand story and gives a first-order code. If a purchase happens, the profile exits. Email 2 introduces three starting products. Email 3 covers care and process. The sample email is hand-coded HTML. No performance claim is made.',
        whatWasIncluded: 'List-join trigger\nPurchase exit split\nBrand story email\nFirst-order incentive\nProduct discovery row\nEditable Klaviyo sections',
        tags: ['klaviyo', 'welcome series', 'klaviyo flows', 'klaviyo automation'],
        customMetric: '3-email welcome series',
        sortOrder: -39,
    },
    {
        slug: 'klaviyo-post-purchase-win-back-flow',
        title: 'Klaviyo Post-Purchase and Win-Back Flow',
        type: 'Klaviyo Flow',
        industry: 'Coffee',
        shortDescription: 'A Klaviyo post-purchase flow for order follow-up and care notes, plus a later win-back path for lapsed buyers.',
        fullDescription: 'This MailStora studio build shows a Klaviyo post-purchase and win-back flow. Email 1 confirms the order and holds any cross-sell until fulfillment. Email 2, after delivery, adds care notes and one matching product. Email 3 asks for a review. A separate wait of 75 days with no new order starts the win-back email. The sample layout is hand-coded HTML. No revenue or review-rate claim is made.',
        whatWasIncluded: 'Placed Order trigger\nFulfillment wait\nOrder follow-up email\nCross-sell after delivery\nReview request\n75-day win-back path',
        tags: ['klaviyo', 'post-purchase', 'win-back', 'klaviyo flows', 'klaviyo automation'],
        customMetric: 'Post-purchase and win-back',
        sortOrder: -38,
    },
    {
        slug: 'klaviyo-seasonal-campaign-segmentation',
        title: 'Klaviyo Seasonal Campaign and Segmentation',
        type: 'Klaviyo Campaign',
        industry: 'Fashion',
        shortDescription: 'A Klaviyo seasonal campaign sent to an engaged segment, built on a modular template and deliverability-safe HTML.',
        fullDescription: 'This MailStora studio build shows a Klaviyo seasonal campaign and segmentation system. The send goes to profiles who opened or clicked in the last 90 days. Unengaged profiles are excluded. The template is modular: hero, two product rows, and a closing note. HTML is table-based for Outlook, with a preheader and unsubscribe line. A follow-up can go to engaged non-openers. No campaign revenue is claimed.',
        whatWasIncluded: 'Engaged 90-day segment\nUnengaged exclusion\nModular campaign template\nOutlook-safe HTML\nNon-opener follow-up plan',
        tags: ['klaviyo', 'klaviyo campaigns', 'segmentation', 'seasonal campaign'],
        customMetric: 'Engaged-segment campaign',
        sortOrder: -37,
    },
].map((item) => {
    const root = `/portfolio/klaviyo/${item.slug.replace(/^klaviyo-/, '')}`;
    return {
        ...item,
        clientName: 'MailStora studio build',
        esp: 'Klaviyo',
        year: '2026',
        coverImage: `${root}/thumb.webp`,
        desktopImages: [`${root}/desktop.webp`],
        mobileImages: [`${root}/mobile.webp`],
        angleViews: [{ label: 'Flow or campaign map', imageUrl: `${root}/flow.webp` }],
        fullTemplateFile: `${root}/email.html`,
        compatibility: ['Gmail', 'Outlook', 'Apple Mail', 'iOS Mail'],
        results: { deliveryTime: 'Studio build', customMetric: item.customMetric },
        featuredOnLanding: true,
        status: 'published',
        metaTitle: `${item.title} | MailStora`,
        metaDescription: item.shortDescription,
    };
});

(async () => {
    await mongoose.connect(process.env.MONGODB_URI);
    for (const item of items) {
        const { customMetric, ...doc } = item;
        await PortfolioItem.updateOne({ slug: doc.slug }, { $set: doc }, { upsert: true });
        console.log('Upserted', doc.slug);
    }
    await mongoose.disconnect();
})().catch((err) => {
    console.error(err);
    process.exit(1);
});
