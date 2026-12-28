/** One review count for the whole site. Use this instead of a second "feedback" number. */
export const REVIEW_COUNT = 152;

export const siteConfig = {
  name: "MailStora",
  url: "https://mailstora.com",
  description: "Klaviyo flows, campaigns and custom templates that help ecommerce brands recover sales and grow revenue, by Rashedul Islam.",
  founder: {
    name: "Rashedul Islam",
    role: "Freelance HTML Email Developer",
    email: "rashedulmr@gmail.com",
    whatsapp: "8801744350705",
    socials: {
      upwork: "https://www.upwork.com/freelancers/rashedul705",
      fiverr: "https://pro.fiverr.com/freelancers/rashedul_mr",
      linkedin: "https://www.linkedin.com/in/rislam05/",
      facebook: "https://www.facebook.com/Rashedul7050",
    },
  },
  // Figures shown on the Upwork profile; update when they change
  upwork: {
    headline: "HTML Email Dev | Klaviyo Flows & Campaigns | Instagram Growth - 13 Yrs",
    jobSuccess: "100%",
    badge: "Top Rated",
    rating: "4.8",
    reviews: REVIEW_COUNT,
    feedbackCount: REVIEW_COUNT, // kept equal to reviews so the two numbers cannot drift
    totalJobs: "200+",
    totalHours: "16K",
    location: "Rajshahi, Bangladesh",
  },
  stats: {
    yearsExperience: "13+",
    templatesBuilt: "1,000+",
    clientsServed: "200+",
    upworkHours: "16,000+",
    turnaround: "24–48h",
  },
  links: {
    quote: "/quote/",
    contact: "/contact/",
    schedule: "/schedule/",
  }
};
