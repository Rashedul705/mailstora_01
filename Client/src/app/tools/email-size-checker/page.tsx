import { pageMeta } from "@/lib/pageMeta";
import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import PageDecor from "../../components/PageDecor";
import MidCTA from "../../components/MidCTA";
import HomeContact from "../../components/HomeContact";
import EmailSizeChecker from "./EmailSizeChecker";
import "../tools.css";

const PATH = "/tools/email-size-checker/";

export async function generateMetadata(): Promise<Metadata> {
    return withSeo(pageMeta(PATH), PATH);
}

export default function EmailSizeCheckerPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebApplication",
                name: "Gmail Clipping & HTML Email Size Checker",
                url: "https://mailstora.com/tools/email-size-checker/",
                applicationCategory: "UtilitiesApplication",
                operatingSystem: "Any",
                offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
                description: "Paste HTML or upload a file to measure UTF-8 size against Gmail’s 102 KB clipping limit.",
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: "https://mailstora.com/" },
                    { "@type": "ListItem", position: 2, name: "Tools", item: "https://mailstora.com/tools/" },
                    { "@type": "ListItem", position: 3, name: "Email Size Checker", item: "https://mailstora.com/tools/email-size-checker/" },
                ],
            },
            {
                "@type": "FAQPage",
                mainEntity: [
                    { "@type": "Question", name: "What size does Gmail clip emails?", acceptedAnswer: { "@type": "Answer", text: "Gmail clips emails when the HTML is larger than about 102 KB. Hosted images do not count toward that HTML limit." } },
                    { "@type": "Question", name: "Does this checker upload my HTML?", acceptedAnswer: { "@type": "Answer", text: "No. The calculation runs in the browser with TextEncoder and does not send the file to a server." } },
                    { "@type": "Question", name: "What usually makes an email too large?", acceptedAnswer: { "@type": "Answer", text: "Embedded base64 images, huge style blocks, comments and repeated inline CSS are the usual causes." } },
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
                    title="Gmail clipping and HTML email size checker"
                    lead="Paste HTML or upload a file. The tool measures exact UTF-8 bytes against Gmail’s 102 KB clipping limit and flags the usual bloat."
                    crumbs={[{ label: "Home", url: "/" }, { label: "Tools", url: "/tools/" }, { label: "Email size checker", url: PATH }]}
                />
                <EmailSizeChecker />
                <MidCTA eyebrow="Need a lean template?" title="Get HTML that stays under Gmail’s clipping limit" text="MailStora hand-codes templates and quotes each project. No public fixed price." cta="Get a Free Quote" href="/quote/" />
                <HomeContact />
            </main>
            <Footer />
        </>
    );
}
