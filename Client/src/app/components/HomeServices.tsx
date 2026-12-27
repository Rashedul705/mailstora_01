import Link from "next/link";
import type { CSSProperties } from "react";
import { EMAIL_SERVICES, KLAVIYO_SERVICES, OTHER_SERVICES } from "@/lib/serviceCatalog";

const ALSO = [
    { label: "Klaviyo HTML Templates", href: "/klaviyo-email-templates/", desc: "Custom editable Klaviyo templates" },
    { label: "Figma & PSD to HTML", href: "/figma-to-html-email/", desc: "Designs converted to HTML email" },
    { label: "Email Testing & Outlook Fixes", href: "/outlook-email-rendering-fix/", desc: "Tested in 50+ email clients" },
    { label: "HTML Email Signatures", href: "/html-email-signature-design/", desc: "Clickable, on-brand signatures" },
    { label: "White-Label Email Development", href: "/white-label-email-development/", desc: "Email production for agencies" },
    { label: "Performance Marketing", href: "/performance-marketing/", desc: "Meta, TikTok, Google and ChatGPT ads" },
];

function Arrow({ size = 16 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
    );
}

export default function HomeServices() {
    return (
        <section className="home-services" id="services" aria-labelledby="home-services-title">
            <div className="container">
                <header className="home-services-header">
                    <p className="home-services-eyebrow">Our Services</p>
                    <h2 id="home-services-title" className="home-services-title">
                        Klaviyo Management <span>and Email Marketing</span>
                    </h2>
                    <p className="home-services-subtitle">
                        Ten core services across account setup, flows, campaigns, design, development and deliverability.
                        Shopify, social media and SEO are available as other services. Every project is a custom quote.
                    </p>
                </header>

                <div className="home-services-groups">
                    {[
                        { title: "Klaviyo Management", items: KLAVIYO_SERVICES },
                        { title: "Email Marketing", items: EMAIL_SERVICES },
                    ].map((group) => (
                        <section key={group.title} className="home-services-group" aria-labelledby={`home-${group.title.replace(/\s+/g, "-").toLowerCase()}`}>
                            <h3 id={`home-${group.title.replace(/\s+/g, "-").toLowerCase()}`}>{group.title}</h3>
                            <ul>
                                {group.items.map((item, i) => (
                                    <li key={item.href} style={{ "--i": i } as CSSProperties}>
                                        <Link href={item.href} className="home-services-group-card">
                                            <strong>{item.label}</strong>
                                            <span>{item.desc}</span>
                                            <em>Custom quote</em>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>

                <div className="home-services-extra">
                    <h3 className="home-services-extra-title">Other Services</h3>
                    <p className="home-services-extra-note">Shopify store development, social media management and SEO. Custom quote.</p>
                    <ul className="home-services-extra-grid home-services-extra-grid--three">
                        {OTHER_SERVICES.map((service) => (
                            <li key={service.href}>
                                <article className="home-services-card home-services-card--compact home-services-card--green">
                                    <span className="home-services-body">
                                        <h4 className="home-services-card-title">{service.label}</h4>
                                        <p className="home-services-card-text">{service.desc}</p>
                                        <p className="home-services-quote">Custom quote</p>
                                        <span className="home-services-actions">
                                            <Link href={`/quote/?service=${encodeURIComponent(service.label)}`} className="home-services-btn home-services-btn--primary">
                                                Get a Quote
                                                <Arrow size={16} />
                                            </Link>
                                            <Link href={service.href} className="home-services-btn home-services-btn--ghost">
                                                View Service
                                            </Link>
                                        </span>
                                    </span>
                                </article>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="home-services-also">
                    <h3>Also available</h3>
                    <ul>
                        {ALSO.map((item) => (
                            <li key={item.href}>
                                <Link href={item.href}>
                                    <strong>{item.label}</strong>
                                    <span>{item.desc}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
