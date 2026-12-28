import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import ServicePage from "../components/service/ServicePage";
import { serviceMetadata } from "../components/service/seoMeta";

const SLUG = "newsletter-email-templates";

const baseMetadata: Metadata = serviceMetadata(SLUG);

export async function generateMetadata(): Promise<Metadata> {
    const meta = await withSeo(baseMetadata);
    const description = "Custom newsletter email templates with modular article, product and event blocks your team can reuse every issue. Tested in 50+ inboxes. Custom quote.";
    return { ...meta, description, openGraph: { ...(meta.openGraph || {}), description } };
}

export default function Page() {
    return <ServicePage slug={SLUG} />;
}
