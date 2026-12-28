import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import ServicePage from "../components/service/ServicePage";
import { serviceMetadata } from "../components/service/seoMeta";

const SLUG = "klaviyo-flow-setup";

const baseMetadata: Metadata = serviceMetadata(SLUG);

export async function generateMetadata(): Promise<Metadata> {
    const meta = await withSeo(baseMetadata);
    const description = "Klaviyo flow setup for ecommerce stores: welcome, abandoned cart, browse, post-purchase and win-back flows built in your account. Custom quote.";
    return { ...meta, description, openGraph: { ...(meta.openGraph || {}), description } };
}

export default function Page() {
    return <ServicePage slug={SLUG} />;
}
