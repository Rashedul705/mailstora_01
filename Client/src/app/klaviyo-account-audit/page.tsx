import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import ServicePage from "../components/service/ServicePage";
import { serviceMetadata } from "../components/service/seoMeta";

const SLUG = "klaviyo-account-audit";

export async function generateMetadata(): Promise<Metadata> {
    return withSeo(serviceMetadata(SLUG));
}

export default function Page() {
    return <ServicePage slug={SLUG} />;
}
