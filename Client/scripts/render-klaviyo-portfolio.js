const fs = require("fs");
const path = require("path");
const puppeteer = require("puppeteer");

const ROOT = path.join(__dirname, "..", "public", "portfolio", "klaviyo");

const FLOWS = {
  "abandoned-cart-recovery-flow": {
    title: "Abandoned cart recovery",
    steps: [
      ["Trigger", "Started Checkout, and Placed Order is zero"],
      ["Wait", "1 hour"],
      ["Email 1", "Cart reminder with the saved items"],
      ["Split", "Placed Order since flow start?"],
      ["Wait", "20 hours if no order"],
      ["Email 2", "Shipping, returns, and one objection"],
      ["Wait", "2 days if still no order"],
      ["Email 3", "Last note, cart still saved"],
    ],
  },
  "welcome-series-automation": {
    title: "Welcome series automation",
    steps: [
      ["Trigger", "Added to the newsletter list"],
      ["Filter", "Has not placed an order"],
      ["Email 1", "Brand story and first-order code"],
      ["Wait", "2 days"],
      ["Split", "Placed Order? Yes exits the series"],
      ["Email 2", "Product discovery, three starting pieces"],
      ["Wait", "3 days"],
      ["Email 3", "Care notes and workshop process"],
    ],
  },
  "post-purchase-win-back-flow": {
    title: "Post-purchase and win-back",
    steps: [
      ["Trigger", "Placed Order"],
      ["Email 1", "Order follow-up, no cross-sell yet"],
      ["Wait", "Until Fulfilled Order, max 5 days"],
      ["Email 2", "Care notes and one matching product"],
      ["Wait", "12 days"],
      ["Email 3", "Review request"],
      ["Wait", "75 days with no new order"],
      ["Email 4", "Win-back for the lapsed buyer"],
    ],
  },
  "seasonal-campaign-segmentation": {
    title: "Seasonal campaign segmentation",
    steps: [
      ["Segment", "Opened or clicked in the last 90 days"],
      ["Exclude", "Unengaged and recent purchasers of the same edit"],
      ["Template", "Hero, two product rows, closing note"],
      ["QA", "Outlook, Gmail, Apple Mail, dark mode"],
      ["Send", "Scheduled campaign to the engaged segment"],
      ["Follow-up", "Resend to engaged non-openers after 2 days"],
    ],
  },
};

function flowHtml(spec) {
  const rows = spec.steps.map(([k, v], i) => `
    <div style="display:flex;gap:16px;align-items:flex-start;margin:0 0 14px;">
      <div style="width:34px;height:34px;border-radius:50%;background:#1b1740;color:#fff;font:700 13px/34px Arial;text-align:center;">${i + 1}</div>
      <div>
        <div style="font:700 12px/16px Arial;letter-spacing:.08em;text-transform:uppercase;color:#8a6a45;">${k}</div>
        <div style="font:400 18px/26px Georgia,serif;color:#1b1740;">${v}</div>
      </div>
    </div>`).join("");
  return `<!DOCTYPE html><html><body style="margin:0;background:#f6f4fb;">
    <div style="width:900px;padding:48px 56px;box-sizing:border-box;">
      <div style="font:700 12px/16px Arial;letter-spacing:.14em;text-transform:uppercase;color:#4338ca;">Klaviyo flow map</div>
      <h1 style="margin:10px 0 28px;font:400 36px/42px Georgia,serif;color:#1b1740;">${spec.title}</h1>
      ${rows}
      <p style="margin:18px 0 0;font:400 13px/20px Arial;color:#64748b;">MailStora studio build. Structure only — no performance claims.</p>
    </div>
  </body></html>`;
}

async function shot(page, file, width, height) {
  await page.setViewport({ width, height, deviceScaleFactor: 2 });
  await page.screenshot({ path: file, type: "webp", fullPage: true });
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "/usr/local/bin/google-chrome",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();
  for (const [slug, spec] of Object.entries(FLOWS)) {
    const dir = path.join(ROOT, slug);
    const email = "file://" + path.join(dir, "email.html");
    await page.goto(email, { waitUntil: "networkidle0" });
    await shot(page, path.join(dir, "desktop.webp"), 640, 900);
    await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
    await page.screenshot({ path: path.join(dir, "mobile.webp"), type: "webp", fullPage: true });
    await page.setViewport({ width: 640, height: 900, deviceScaleFactor: 2 });
    await page.screenshot({ path: path.join(dir, "thumb.webp"), type: "webp", fullPage: true });

    const flowPath = path.join(dir, "flow.html");
    fs.writeFileSync(flowPath, flowHtml(spec));
    await page.goto("file://" + flowPath, { waitUntil: "networkidle0" });
    await page.setViewport({ width: 900, height: 800, deviceScaleFactor: 2 });
    await page.screenshot({ path: path.join(dir, "flow.webp"), type: "webp", fullPage: true });

    await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
    await page.screenshot({ path: path.join(dir, "og.jpg"), type: "jpeg", quality: 86, clip: { x: 0, y: 0, width: 900, height: 630 } });
    console.log("rendered", slug);
  }
  await browser.close();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
