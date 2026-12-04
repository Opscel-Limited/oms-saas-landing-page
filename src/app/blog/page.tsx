import { Metadata } from 'next';
import { getAllPosts } from '@/lib/blog';
import { siteDetails } from '@/data/siteDetails';
import Container from '@/components/Container';
import BlogIndex from '@/components/blog/BlogIndex';
import { CtaPair } from '@/components/CtaButtons';
import { generateBreadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
    title: `Blog | ${siteDetails.siteName}`,
    description: 'Guides, compliance updates, and practical advice for fire safety and electrical contractors. BS 7671, BS 5839, digital certificates, and operations management.',
    alternates: {
        canonical: '/blog',
        types: {
            'application/rss+xml': '/rss.xml',
        },
    },
};

export default function BlogIndexPage() {
    const posts = getAllPosts();

    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: 'Home', url: siteDetails.siteUrl },
        { name: 'Blog', url: `${siteDetails.siteUrl}/blog` },
    ]);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <section className="pt-28 pb-16 md:pt-36 md:pb-24">
                <Container>
                    <header className="mb-10 flex flex-col gap-3">
                        <p className="font-heading text-sm font-bold uppercase tracking-[0.1em] text-secondary">Guides for fire safety and electrical contractors</p>
                        <h1 className="text-foreground">Blog</h1>
                        <p className="max-w-2xl text-lg text-foreground/75">Compliance guides, product updates, and practical advice for fire safety and electrical contractors.</p>
                    </header>
                    {posts.length === 0 ? (
                        <p className="text-center text-foreground/70 text-lg">Posts coming soon. Check back shortly.</p>
                    ) : (
                        <BlogIndex posts={posts} />
                    )}
                    <div className="mt-16 flex flex-col gap-6 rounded-3xl bg-foreground px-6 py-8 text-background md:flex-row md:items-center md:justify-between md:px-10">
                        <p className="font-heading text-2xl font-extrabold text-white md:text-3xl">Stop doing paperwork at 9pm.</p>
                        <CtaPair placement="blog_index" tone="dark" className="flex-none" />
                    </div>
                </Container>
            </section>
        </>
    );
}
