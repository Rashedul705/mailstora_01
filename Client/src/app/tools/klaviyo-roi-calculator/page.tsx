import { pageMeta } from "@/lib/pageMeta";
import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import PageDecor from "../../components/PageDecor";
import MidCTA from "../../components/MidCTA";
import HomeContact from "../../components/HomeContact";
import KlaviyoRoiCalculator from "./KlaviyoRoiCalculator";
import "../tools.css";

const PATH = "/tools/klaviyo-roi-calculator/";

export async function generateMetadata(): Promise<Metadata> {
    return withSeo(pageMeta(PATH), PATH);
}

export default function KlaviyoRoiCalculatorPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebApplication",
                name: "Klaviyo Email Revenue & Flow ROI Calculator",
                url: "https://mailstora.com/tools/klaviyo-roi-calculator/",
                applicationCategory: "BusinessApplication",
                operatingSystem: "Any",
                offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
                description: "Estimate Klaviyo email revenue opportunity from store revenue, list size, AOV and current email share.",
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: "https://mailstora.com/" },
                    { "@type": "ListItem", position: 2, name: "Tools", item: "https://mailstora.com/tools/" },
                    { "@type": "ListItem", position: 3, name: "Klaviyo ROI Calculator", item: "https://mailstora.com/tools/klaviyo-roi-calculator/" },
                ],
            },
            {
                "@type": "FAQPage",
                mainEntity: [
                    { "@type": "Question", name: "Is the Klaviyo ROI calculator a revenue guarantee?", acceptedAnswer: { "@type": "Answer", text: "No. It uses store inputs and benchmark email shares for planning. Actual results depend on traffic, offer, list quality and flows." } },
                    { "@type": "Question", name: "Does MailStora publish a fixed Klaviyo management price?", acceptedAnswer: { "@type": "Answer", text: "No. MailStora pricing is a custom quote discussed per project." } },
                    { "@type": "Question", name: "Which flows does the calculator split revenue across?", acceptedAnswer: { "@type": "Answer", text: "Welcome, abandoned cart, browse abandonment, post-purchase or win-back, and campaigns." } },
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
                    eyebrow="Free tool"
                    title="Klaviyo email revenue and flow ROI calculator"
                    lead="Enter store revenue, list size or traffic, AOV and current email share. The calculator estimates a benchmark split across flows and campaigns."
                    crumbs={[{ label: "Home", url: "/" }, { label: "Tools", url: "/tools/" }, { label: "Klaviyo ROI calculator", url: PATH }]}
                />
                <KlaviyoRoiCalculator />
                <MidCTA eyebrow="Want the flows built?" title="Get a custom quote for Klaviyo flow setup or an account audit" text="Share the store URL and current email share. Pricing is discussed per project." cta="Get a Free Quote" href="/quote/" />
                <HomeContact />
            </main>
            <Footer />
        </>
    );
}
