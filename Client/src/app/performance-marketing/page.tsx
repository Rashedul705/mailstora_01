import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import ServicePage from "../components/service/ServicePage";
import { serviceMetadata } from "../components/service/seoMeta";

const SLUG = "performance-marketing";

const baseMetadata: Metadata = serviceMetadata(SLUG);

export async function generateMetadata(): Promise<Metadata> {
    const meta = await withSeo(baseMetadata);
    const description = "Performance marketing for ecommerce and service brands: Meta, TikTok, Google and ChatGPT ads with pixel tracking, creative testing and ROAS reporting.";
    return { ...meta, description, openGraph: { ...(meta.openGraph || {}), description } };
}

export default function Page() {
    return <ServicePage slug={SLUG} />;
}
