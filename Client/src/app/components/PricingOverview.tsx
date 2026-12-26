import Link from "next/link";

type Feature = { text: string; included?: boolean; order?: number };
type Plan = {
    _id: string;
    name: string;
    label?: string;
    badgeText?: string;
    description?: string;
    price: string;
    priceUnit?: string;
    currency?: string;
    isPopular?: boolean;
    popular?: boolean;
    features?: Feature[];
};
type PricingData = { settings?: { sectionTitle?: string; sectionSubtitle?: string }; template?: Plan[]; signature?: Plan[] };

const check = (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill="currentColor" />
        <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

/** Short pricing overview: plan names from the pricing API, with every price shown as a custom quote. */
export default function PricingOverview({ data }: { data?: PricingData }) {
    const seen = new Set<string>();
    const plans = (data?.template ?? [])
        .filter((p) => {
            const key = p.name.trim().toLowerCase();
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        })
        .slice(0, 3);
    if (plans.length === 0) return null;

    return (
        <section className="hs-section hs-pricing" aria-labelledby="pricing-title">
            <div className="container">
                <header className="hs-header">
                    <p className="home-eyebrow">Pricing</p>
                    <h2 id="pricing-title" className="hs-title">
                        Custom quote, <span>discussed per project</span>
                    </h2>
                    <p className="hs-subtitle">
                        Pricing for HTML email templates, signatures and Klaviyo work is discussed per project. No subscriptions and no hidden fees.
                    </p>
                </header>

                <ul className="hs-pricing-grid">
                    {plans.map((plan) => {
                        const popular = Boolean(plan.isPopular || plan.popular || plan.badgeText);
                        const features = (plan.features ?? [])
                            .filter((f) => f.included !== false)
                            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
                            .slice(0, 4);
                        return (
                            <li key={plan._id} className={`hs-plan${popular ? " hs-plan--popular" : ""}`}>
                                {popular && <span className="hs-plan-badge">{plan.badgeText || "Most Popular"}</span>}
                                <p className="hs-plan-label">{plan.label || plan.name}</p>
                                <h3 className="hs-plan-name">{plan.name}</h3>
                                <p className="hs-plan-price">Custom quote</p>
                                {plan.description && <p className="hs-plan-desc">{plan.description}</p>}
                                <ul className="hs-plan-features">
                                    {features.map((f) => (
                                        <li key={f.text}>
                                            {check}
                                            {f.text.replace(/tested in (20|30|90)\+ email clients/i, "Tested in 50+ email clients")}
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        );
                    })}
                </ul>

                <div className="hs-pricing-footer">
                    <p>
                        HTML email signatures, Klaviyo flows, Shopify and social media are a <strong>custom quote</strong>. Pricing is discussed per project.
                    </p>
                    <Link href="/quote/" className="home-btn-primary">
                        Discuss your project
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}
