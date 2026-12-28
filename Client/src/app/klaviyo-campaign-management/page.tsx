import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import ServicePage from "../components/service/ServicePage";
import { serviceMetadata } from "../components/service/seoMeta";

const SLUG = "klaviyo-campaign-management";

const baseMetadata: Metadata = serviceMetadata(SLUG);

export async function generateMetadata(): Promise<Metadata> {
    const meta = await withSeo(baseMetadata);
    const description = "Klaviyo campaign management for stores: segmented sends, engaged audiences, subject-line tests, QA and reporting that protect deliverability.";
    return { ...meta, description, openGraph: { ...(meta.openGraph || {}), description } };
}

export default function Page() {
    return <ServicePage slug={SLUG} />;
}
