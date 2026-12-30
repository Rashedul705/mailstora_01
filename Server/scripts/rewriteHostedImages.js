// Rewrites live database records that still point at i.ibb.co.
// The image files are already in Client/public/images/portfolio/hosted.
// Also changes a leftover project result of "40+ email clients" to "50+ email clients".
//
// The older Equipple, Canadian Choice flow, and Insurance Agent records are stored
// in MongoDB (collection portfolioItems) and are not in the seed files, so this
// script is what updates them. Seed files in this repo no longer contain i.ibb.co URLs.
//
// Usage, from the Server folder, with MONGODB_URI set in the environment or .env:
//   node scripts/rewriteHostedImages.js
//
// Safe to re-run. ImgBB filenames that are not in the hosted folder are printed and left unchanged.
require('dotenv').config();
const mongoose = require('mongoose');

const KNOWN = new Set([
    '03448b48b881.jpg', '060063c4730f.png', '1a461a0a0e47.png', '1f5fe7fb5422.png',
    '266be2be8bb2.png', '3f3d52bd7ad0.png', '4c4926408f03.png', '525dd88c7bde.png',
    '5312e73ad12d.png', '5cb5770eae9e.png', '5fa80f379083.png', '86f2a3c4faa5.png',
    '9ae4d7aa00b2.png', '9d78ad0059b7.png', 'aa450a35d879.png', 'b1db1a032cf8.png',
    'b42d8ad4fadd.png', 'bdd1c4de9b79.png', 'cf5ee0d10dde.png', 'e460bb46abd9.png',
    'efccc46f73e5.png', 'f6f715ee6bbe.png', 'fa4abaa9b223.png',
]);

const unknown = new Set();

function rewriteString(value) {
    const next = value.replace(/https?:\/\/i\.ibb\.co\/[^/\s"'\\]+\/([^/\s"'\\?]+)/g, (full, file) => {
        const name = decodeURIComponent(file);
        if (!KNOWN.has(name)) {
            unknown.add(full);
            return full;
        }
        return `/images/portfolio/hosted/${name}`;
    });
    return next.replace(/40\+ email clients/gi, '50+ email clients');
}

function rewrite(value) {
    if (typeof value === 'string') return rewriteString(value);
    if (Array.isArray(value)) return value.map(rewrite);
    if (value && typeof value === 'object' && !(value instanceof Date) && !value._bsontype) {
        const out = {};
        for (const [key, child] of Object.entries(value)) {
            out[key] = key === '_id' ? child : rewrite(child);
        }
        return out;
    }
    return value;
}

(async () => {
    if (!process.env.MONGODB_URI) {
        console.error('Set MONGODB_URI before running this script.');
        process.exit(1);
    }
    await mongoose.connect(process.env.MONGODB_URI);
    const db = mongoose.connection.db;
    const collections = (await db.listCollections().toArray()).map((c) => c.name);
    let changed = 0;
    for (const name of collections) {
        const col = db.collection(name);
        const docs = await col.find({}).toArray();
        for (const doc of docs) {
            const next = rewrite(doc);
            if (JSON.stringify(next) === JSON.stringify(doc)) continue;
            await col.replaceOne({ _id: doc._id }, next);
            changed += 1;
            console.log('updated', name, String(doc._id), doc.slug || doc.path || doc.name || '');
        }
    }
    console.log(`Updated ${changed} documents across ${collections.length} collections.`);
    if (unknown.size) {
        console.log('Left unchanged (file not in /public/images/portfolio/hosted):');
        for (const url of unknown) console.log(' ', url);
    }
    await mongoose.disconnect();
})().catch((err) => {
    console.error(err);
    process.exit(1);
});
