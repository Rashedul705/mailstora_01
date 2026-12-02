const mongoose = require('mongoose');

const portfolioItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  clientName: { type: String, required: true },
  type: { type: String },
  esp: { type: String },
  industry: { type: String },
  year: { type: String },
  shortDescription: { type: String },
  fullDescription: { type: String },
  whatWasIncluded: { type: String },
  coverImage: { type: String, required: true },
  fullTemplateFile: { type: String },
  // Root-relative URL of the live HTML file, e.g. /Email_Template/slug/email.html
  templateUrl: { type: String, default: '' },
  cardBackground: { type: String },
  desktopImages: [{ type: String }],
  mobileImages: [{ type: String }],
  angleViews: [{
    label: { type: String },
    device: { type: String },
    imageUrl: { type: String }
  }],
  compatibility: [{ type: String }],
  results: {
    openRate: { type: String },
    clickRate: { type: String },
    deliveryTime: { type: String },
    customMetric: { type: String }
  },
  tags: [{ type: String }],
  status: { type: String, default: 'draft' },
  featuredOnLanding: { type: Boolean, default: false },
  sortOrder: { type: Number, default: 0 },
  views: { type: Number, default: 0 },
  metaTitle: { type: String },
  metaDescription: { type: String },
  // Optional long-form case study shown at /case-studies/<slug>/ when enabled
  caseStudy: {
    enabled: { type: Boolean, default: false },
    headline: { type: String, default: '' },
    seoTitle: { type: String, default: '' },   // <= 60 characters, used in search results
    seoDescription: { type: String, default: '' }, // <= 160 characters
    summary: { type: String, default: '' },
    challenge: { type: String, default: '' },
    solution: { type: String, default: '' },
    approach: { type: String, default: '' },   // one step per line
    results: { type: String, default: '' },    // one result per line: "value | label"
    duration: { type: String, default: '' },
    testimonialQuote: { type: String, default: '' },
    testimonialAuthor: { type: String, default: '' },
    testimonialRole: { type: String, default: '' }
  }
}, { timestamps: true, collection: 'portfolioItems' });


portfolioItemSchema.index({ status: 1, sortOrder: 1 });

module.exports = mongoose.models.PortfolioItem || mongoose.model('PortfolioItem', portfolioItemSchema);
