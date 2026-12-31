import { pageMeta } from "@/lib/pageMeta";
import { withSeo } from "@/lib/seo";
import { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './blog.css';
import BlogClient from './BlogClient';
import PageDecor from '../components/PageDecor';
import MidCTA from '../components/MidCTA';
import HomeContact from '../components/HomeContact';
import HomeLink from "../components/HomeLink";
import { fetchAllBlogPosts } from "@/lib/blogPosts";

export const revalidate = 3600;

const baseMetadata = (): Metadata => pageMeta("/blog/");

export async function generateMetadata(): Promise<Metadata> {
    return withSeo(baseMetadata());
}

async function getBlogData() {
    const posts = await fetchAllBlogPosts();
    const popular = [...posts].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 4);
    return {
        postsData: { posts, total: posts.length, totalPages: 1 },
        popularData: { posts: popular },
    };
}

export default async function BlogHome() {
    const { postsData, popularData } = await getBlogData();
    const posts = (postsData.posts || []) as { slug: string; title: string; excerpt?: string; publishedAt?: string }[];
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Blog",
        "@id": "https://mailstora.com/blog/#blog",
        name: "MailStora Blog",
        description: "Guides on HTML email development, Outlook rendering, Klaviyo flows and email signatures from the MailStora email development team.",
        url: "https://mailstora.com/blog/",
        inLanguage: "en",
        publisher: { "@id": "https://mailstora.com/#mailstora" },
        blogPost: posts.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: `https://mailstora.com/blog/${p.slug}/`,
            ...(p.publishedAt ? { datePublished: p.publishedAt } : {}),
        })),
    };
    const crumbLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://mailstora.com/" },
            { "@type": "ListItem", position: 2, name: "Blog", item: "https://mailstora.com/blog/" },
        ],
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd).replace(/</g, "\\u003c") }} />
            <Navbar />
            <main id="main-content" className="main">
            <PageDecor />
            <BlogClient
                initialPosts={postsData.posts}
                initialTotal={postsData.total}
                initialTotalPages={1}
                initialPopular={popularData.posts.slice(0, 4)}
            />
            <nav className="container" aria-label="All blog guides" style={{ padding: "0 0 2rem" }}>
                <h2>All guides</h2>
                <ul>
                    {posts.map((p) => (
                        <li key={p.slug}><a href={`/blog/${p.slug}/`}>{p.title}</a></li>
                    ))}
                </ul>
            </nav>
            <HomeLink path="/blog/" />
            <MidCTA
                eyebrow="Need help with your emails?"
                title="Get Hand-Coded Emails That Work in Every Inbox"
                text="Turn what you read here into results. Get a free quote within 24 hours."
                cta="Get a Free Quote"
            />
            <HomeContact />
            </main>
            <Footer />
        </>
    );
}
