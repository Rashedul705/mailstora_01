import Link from "next/link";

const MOMENTS = [
    {
        title: "Welcome series",
        text: "A new subscriber is most likely to buy in the first days. A short welcome flow introduces the brand, answers objections and gives a clear first-order path.",
        href: "/klaviyo-flow-setup/",
    },
    {
        title: "Abandoned cart and checkout",
        text: "Shoppers who start checkout and leave are still close to buying. Timed reminders show the exact products left behind and send them back to finish the order.",
        href: "/klaviyo-flow-setup/",
    },
    {
        title: "Browse abandonment",
        text: "Some visitors view a product and never add it to cart. A follow-up keeps that product in front of them while the interest is still fresh.",
        href: "/klaviyo-flow-setup/",
    },
    {
        title: "Post-purchase and win-back",
        text: "After the first order, the next sale is cheaper than finding a new customer. Follow-ups, review requests and win-back emails bring past buyers back.",
        href: "/klaviyo-flow-setup/",
    },
    {
        title: "Segmented campaigns",
        text: "Launches and offers work better when they reach engaged buyers, recent customers or VIP segments, instead of the whole list by default.",
        href: "/klaviyo-campaign-management/",
    },
    {
        title: "Deliverable custom templates",
        text: "A flow cannot recover a sale if the email breaks in Outlook or lands poorly. Custom Klaviyo templates keep products, offers and checkout links visible.",
        href: "/klaviyo-email-templates/",
    },
];

/** Homepage section: how Klaviyo work supports ecommerce sales, without invented revenue claims. */
export default function HomeKlaviyoRevenue() {
    return (
        <section className="hs-section home-klaviyo-revenue" aria-labelledby="klaviyo-revenue-title">
            <div className="container">
                <header className="hs-header">
                    <p className="home-eyebrow">Ecommerce revenue from Klaviyo</p>
                    <h2 id="klaviyo-revenue-title" className="hs-title">
                        Recover lost sales. <span>Bring buyers back.</span>
                    </h2>
                    <p className="hs-subtitle">
                        MailStora builds the Klaviyo system behind those moments: flows, segments, campaigns and templates, set up in your account and tested so the emails still work in Outlook.
                        Start with <a href="/klaviyo-account-setup/">Klaviyo account setup</a>, review the account with a <a href="/klaviyo-account-audit/">Klaviyo audit</a>,
                        capture subscribers with <a href="/klaviyo-signup-forms/">sign-up forms</a>, and add <a href="/klaviyo-sms-campaigns/">SMS campaigns</a> where a short reminder fits.
                        Inbox placement depends on <a href="/email-deliverability/">email deliverability</a>, and lifecycle sequences can also be built as <a href="/email-automations/">email automations</a>.
                    </p>
                </header>
                <ul className="home-klaviyo-grid">
                    {MOMENTS.map((item) => (
                        <li key={item.title}>
                            <Link href={item.href} className="home-klaviyo-card">
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                                <span>See how it is built →</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
