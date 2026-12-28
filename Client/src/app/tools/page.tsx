import { pageMeta } from "@/lib/pageMeta";
import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";
import PageDecor from "../components/PageDecor";
import MidCTA from "../components/MidCTA";
import HomeContact from "../components/HomeContact";
import "./tools.css";

const PATH = "/tools/";

export async function generateMetadata(): Promise<Metadata> {
    return withSeo(pageMeta(PATH), PATH);
}

const TOOLS = [
    {
        href: "/tools/email-size-checker/",
        kicker: "HTML email",
        title: "Gmail Clipping & HTML Email Size Checker",
        text: "Paste HTML or upload a file to measure UTF-8 size against Gmail’s 102 KB clipping limit, with a Safe / Warning / Clipped gauge.",
    },
    {
        href: "/tools/klaviyo-roi-calculator/",
        kicker: "Klaviyo",
        title: "Klaviyo Email Revenue & Flow ROI Calculator",
        text: "Estimate monthly and annual email revenue opportunity from store revenue, list size, AOV and current email share.",
    },
];

export default function ToolsIndexPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CollectionPage",
                name: "Free Email and Klaviyo Tools",
                url: "https://mailstora.com/tools/",
                description: "Free client-side tools from MailStora for HTML email size checks and Klaviyo revenue estimates.",
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: "https://mailstora.com/" },
                    { "@type": "ListItem", position: 2, name: "Tools", item: "https://mailstora.com/tools/" },
                ],
            },
            {
                "@type": "FAQPage",
                mainEntity: [
                    { "@type": "Question", name: "Are MailStora tools free?", acceptedAnswer: { "@type": "Answer", text: "Yes. The email size checker and Klaviyo ROI calculator run in the browser and do not require an account." } },
                    { "@type": "Question", name: "Do the tools upload my HTML or store data?", acceptedAnswer: { "@type": "Answer", text: "No. Both tools run client-side. Pasted HTML and calculator inputs stay in the browser." } },
                ],
            },
        ],
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
            <Navbar />
            <main id="main-content" className="main tools-page">
                <PageDecor />
                <PageHero
                    eyebrow="Free tools"
                    title="Email and Klaviyo tools"
                    lead="Two fast, client-side tools for HTML email QA and Klaviyo revenue planning. No account required."
                    crumbs={[{ label: "Home", url: "/" }, { label: "Tools", url: "/tools/" }]}
                />
                <div className="container tools-grid">
                    {TOOLS.map((tool) => (
                        <Link key={tool.href} href={tool.href} className="tools-card">
                            <span className="tools-kicker">{tool.kicker}</span>
                            <h2>{tool.title}</h2>
                            <p>{tool.text}</p>
                        </Link>
                    ))}
                </div>
                <MidCTA eyebrow="Need the work done?" title="Get a custom quote for templates or Klaviyo flows" text="Share the store or HTML and get a scoped quote within 24 hours." cta="Get a Free Quote" />
                <HomeContact />
            </main>
            <Footer />
        </>
    );
}
