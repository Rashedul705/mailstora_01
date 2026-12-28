import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import ServicePage from "../components/service/ServicePage";
import { serviceMetadata } from "../components/service/seoMeta";

const SLUG = "seo-aeo-geo-services";

const baseMetadata: Metadata = serviceMetadata(SLUG);

export async function generateMetadata(): Promise<Metadata> {
    const meta = await withSeo(baseMetadata);
    const description = "SEO, AEO and GEO services for brands: technical, on-page, local and ecommerce SEO, plus answer engine and AI search optimisation. Custom quote.";
    return { ...meta, description, openGraph: { ...(meta.openGraph || {}), description } };
}

export default function Page() {
    return <ServicePage slug={SLUG} />;
}
