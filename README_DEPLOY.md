# 🚀 Deployment Guide — MailStora

This project is structured as a Monorepo with a **Next.js Client** and an **Express Server**.

## 1. Backend Deployment (Express)
**Recommended Platform:** [Render.com](https://render.com) or [Railway.app](https://railway.app)

1. Create a new **Web Service** on Render.
2. Point it to your repository.
3. Set the **Root Directory** to `Server`.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Add the following **Environment Variables** (see `.env.example` for details):
   - `MONGODB_URI`
   - `REDIS_URL`
   - `JWT_SECRET`
   - `FRONTEND_URL` (Your Netlify URL, e.g., `https://mailstora.netlify.app`)
   - ... (Email and ImgBB keys)

## 2. Frontend Deployment (Next.js)
**Recommended Platform:** [Netlify](https://netlify.com)

1. Create a new site from Git.
2. The `netlify.toml` in the root will automatically configure the build:
   - **Base directory:** `Client`
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
3. Add the following **Environment Variable** in Netlify's Site Settings:
   - `NEXT_PUBLIC_API_URL`: The URL of your deployed backend (e.g., `https://mailstora-server.onrender.com`)

## Blog posts from the admin panel
Every public blog post can be created and edited at `/admin/blog`. After the first deploy of this change:

1. Redeploy **Server** and **Client**.
2. Optional but recommended: set the same `REVALIDATE_SECRET` on Server and Client so a save refreshes `/blog`, the post URL, `sitemap.xml`, `rss.xml`, `llms.txt` and `llms-full.txt` without waiting for the hourly ISR window.
3. Open `/admin/blog` and click **Import built-in guides**. Existing slugs are skipped. URLs stay the same.
4. Confirm the imported posts open in the editor and on `/blog/`.
5. After every built-in slug is in the database, `Client/src/lib/aeoGuides.ts`, `bofuGuides.ts` and `buyerGuides.ts` can be deleted. Until then those files remain a fallback for slugs that are not in MongoDB yet.

MongoDB adds the new post fields (`canonical`, `ogImage`, `faqItems`, `relatedSlugs`) automatically. No separate migration command is required.

Publishing or updating a live post also pings IndexNow from the server. Google still needs Search Console for important URLs.

## IndexNow after a deploy
Bing and other IndexNow partners can be told about new or updated URLs after a deploy:

1. Confirm the key file is live at `https://mailstora.com/0595cdf30114699ca8b6e3fc3a09ac6c.txt`.
2. From the `Client` folder, ping the changed URLs:
   `node scripts/indexnow-ping.mjs https://mailstora.com/blog/klaviyo-flows-shopify-ecommerce-setup/`
3. Or ping every URL in the live sitemap:
   `node scripts/indexnow-ping.mjs --sitemap`

Google does not use IndexNow. Submit important URLs in Google Search Console.

## 3. Connecting the Two
- Make sure `FRONTEND_URL` on the backend matches your Netlify domain.
- Make sure `NEXT_PUBLIC_API_URL` on the frontend matches your Render domain.

## ⚠️ Important Note on the "File Manager" Feature
The new **Admin File Manager** allows you to upload and delete files in the `public/Email_Template` directory dynamically.
- **cPanel / VPS Deployment:** If you run this project on a traditional VPS, cPanel Node.js app, or Railway (with a persistent volume), the File Manager will work perfectly.
- **Netlify / Vercel Deployment:** These platforms are "Serverless" and their file systems are **read-only** at runtime. If you deploy the frontend to Netlify, the File Manager **will fail** when trying to create folders or upload files because it cannot write to the disk.
  - If you *must* use Netlify, you will need to upload your Email Template files manually via Git rather than using the Admin Panel File Manager.

---
**Note:** The `netlify.toml` includes a redirect that proxies `/api/*` to your backend. You can use this for cleaner URLs if desired.
