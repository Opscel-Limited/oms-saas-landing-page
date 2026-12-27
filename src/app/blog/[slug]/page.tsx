import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { MDXRemote, type MDXRemoteProps } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import { FiArrowLeft, FiArrowRight, FiCalendar, FiClock } from 'react-icons/fi';

import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/blog';
import { authors } from '@/data/authors';
import { siteDetails } from '@/data/siteDetails';
import { pageTitle } from '@/lib/pageTitle';
import Container from '@/components/Container';
import BlogCard from '@/components/BlogCard';
import BlogCtaLink from '@/components/BlogCtaLink';
import { generateArticleSchema, generateBreadcrumbSchema } from '@/lib/schema';
import ReadingProgress from '@/components/blog/ReadingProgress';
import BlogToc from '@/components/blog/BlogToc';
import BlogProductCard from '@/components/blog/BlogProductCard';
import BlogTemplateCard from '@/components/blog/BlogTemplateCard';
import CertificatePicker from '@/components/blog/CertificatePicker';
import EicrCodeLookup from '@/components/blog/EicrCodeLookup';
import ActivityFeed from '@/components/ActivityFeed';
import { tradeOf, TRADE_LABEL, TRADE_CHIP, pitchFor, ELECTRICAL_FEED, TRADE_PAGE } from '@/lib/blogTrade';
import { templateForPost } from '@/lib/blogTemplates';

// Tables in posts are GitHub-style Markdown, which MDX only draws with this plugin.
// singleTilde off, so "~10 years" can't turn into struck-through text.
const mdxOptions: MDXRemoteProps['options'] = { mdxOptions: { remarkPlugins: [[remarkGfm, { singleTilde: false }]] } };

const slugify = (text: string) =>
    text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const textOf = (node: React.ReactNode): string =>
    typeof node === 'string' || typeof node === 'number'
        ? String(node)
        : Array.isArray(node)
            ? node.map(textOf).join('')
            : React.isValidElement(node)
                ? textOf((node.props as { children?: React.ReactNode }).children)
                : '';

// The post body split before its third H2, so the product card lands after two
// sections. Posts with fewer than three sections get no mid-article card.
function splitForCard(content: string): [string, string | null] {
    const lines = content.split('\n');
    let inCode = false;
    let h2 = 0;
    for (let i = 0; i < lines.length; i++) {
        if (lines[i].startsWith('```')) inCode = !inCode;
        if (!inCode && /^##\s/.test(lines[i]) && ++h2 === 3) {
            return [lines.slice(0, i).join('\n'), lines.slice(i).join('\n')];
        }
    }
    return [content, null];
}

function extractHeadings(content: string): { id: string; text: string; level: number }[] {
    const headingRegex = /^(#{2,3})\s+(.+)$/gm;
    const headings: { id: string; text: string; level: number }[] = [];
    let match;
    while ((match = headingRegex.exec(content)) !== null) {
        const text = match[2].trim();
        const id = slugify(text.replace(/[*_`]/g, ''));
        headings.push({ id, text, level: match[1].length });
    }
    return headings;
}

export function generateStaticParams() {
    return getAllPosts().map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const result = getPostBySlug(params.slug);
    if (!result) return { title: 'Post Not Found' };

    const { meta } = result;
    return {
        title: pageTitle(meta.title),
        description: meta.description,
        // Drafts can be opened by direct link for review, but stay out of search.
        ...(meta.draft && { robots: { index: false, follow: false } }),
        alternates: {
            canonical: `/blog/${params.slug}`,
        },
        openGraph: {
            title: meta.title,
            description: meta.description,
            type: 'article',
            publishedTime: meta.date,
            modifiedTime: meta.lastUpdated ?? meta.date,
            authors: [authors[meta.author]?.name ?? meta.author],
            tags: meta.tags,
            // A post's openGraph replaces the layout's, so fall back to the site card.
            images: [meta.heroImage ? { url: meta.heroImage } : { url: '/images/og-image.jpg', width: 1200, height: 630 }],
        },
        twitter: {
            card: 'summary_large_image',
            title: meta.title,
            description: meta.description,
        },
    };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
    const result = getPostBySlug(params.slug);
    if (!result) notFound();

    const { meta, content } = result;
    const author = authors[meta.author];
    const headings = extractHeadings(content);
    const related = getRelatedPosts(meta.slug, meta.tags);
    const trade = tradeOf(meta);
    const pitch = pitchFor(trade, meta.cta?.href);
    const tradePage = TRADE_PAGE[trade];
    const template = templateForPost(meta.slug);
    const [firstPart, restPart] = splitForCard(content);
    const formattedUpdated = meta.lastUpdated
        ? new Date(meta.lastUpdated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
        : '';

    // Links are tracked as blog CTAs; H2/H3 get the ids the "On this page" list links to.
    const mdxComponents = {
        CertificatePicker,
        EicrCodeLookup,
        a: ({ href = '', children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
            <BlogCtaLink {...rest} href={href} post={meta.slug} cta="link" placement="inline">
                {children}
            </BlogCtaLink>
        ),
        // Wide tables scroll inside their own box on phones, and the keyboard can reach them.
        table: ({ children }: { children?: React.ReactNode }) => (
            <div className="my-8 overflow-x-auto rounded-xl border border-border" role="region" aria-label="Table" tabIndex={0}>
                <table className="my-0 text-base [&_td]:px-3 [&_td]:py-3 sm:[&_td]:px-4 [&_th]:bg-muted [&_th]:px-3 [&_th]:py-3 sm:[&_th]:px-4">{children}</table>
            </div>
        ),
        h2: ({ children }: { children?: React.ReactNode }) => <h2 id={slugify(textOf(children))} className="scroll-mt-28">{children}</h2>,
        h3: ({ children }: { children?: React.ReactNode }) => <h3 id={slugify(textOf(children))} className="scroll-mt-28">{children}</h3>,
    };
    const proseClass = 'min-w-0 prose prose-lg max-w-none prose-headings:font-bold prose-headings:text-foreground prose-h2:text-[1.75rem] prose-h2:mt-14 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-8 prose-p:text-foreground/85 prose-p:leading-relaxed prose-a:text-secondary prose-a:no-underline hover:prose-a:underline prose-strong:text-foreground prose-table:text-sm prose-th:bg-hero-background prose-th:px-4 prose-th:py-2.5 prose-td:px-4 prose-td:py-2.5 prose-td:border-border/50 prose-img:rounded-xl prose-li:text-foreground/85 prose-blockquote:border-l-primary prose-blockquote:text-foreground/80 prose-hr:border-border/30';

    const formattedDate = new Date(meta.date).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    const articleSchema = generateArticleSchema(meta, author);
    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: 'Home', url: siteDetails.siteUrl },
        { name: 'Blog', url: `${siteDetails.siteUrl}/blog` },
        { name: meta.title, url: `${siteDetails.siteUrl}/blog/${meta.slug}` },
    ]);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <ReadingProgress targetId="article-body" />

            <article className="pt-28 md:pt-36 pb-16 md:pb-24">
                <Container>
                    <Link
                        href="/blog"
                        className="inline-flex min-h-[44px] items-center gap-2 text-foreground/70 hover:text-foreground transition-colors mb-4"
                    >
                        <FiArrowLeft size={16} aria-hidden="true" />
                        <span>All guides</span>
                    </Link>

                    <header className="mb-8">
                        <div className="mb-4 flex flex-wrap items-center gap-2">
                            <span className={`rounded-full px-3 py-1 text-xs font-bold ${TRADE_CHIP[trade]}`}>{TRADE_LABEL[trade]}</span>
                            {meta.tags.filter(tag => tag.toLowerCase() !== TRADE_LABEL[trade].toLowerCase()).slice(0, 3).map(tag => (
                                <span key={tag} className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-foreground/70">{tag}</span>
                            ))}
                        </div>
                        <h1 className="max-w-4xl text-foreground text-balance" style={{ fontSize: 'clamp(2rem, 3.2vw + 1rem, 3.25rem)' }}>
                            {meta.title}
                        </h1>
                        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-foreground/70">
                            <span className="flex items-center gap-2.5">
                                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-heading font-extrabold text-primary-foreground" aria-hidden="true">
                                    {(author?.name ?? meta.author).charAt(0)}
                                </span>
                                <span className="font-semibold text-foreground">{author?.name ?? meta.author}</span>
                            </span>
                            <span className="flex items-center gap-1.5">
                                <FiCalendar size={14} aria-hidden="true" />
                                <time dateTime={meta.lastUpdated ?? meta.date}>{meta.lastUpdated ? `Updated ${formattedUpdated}` : formattedDate}</time>
                            </span>
                            <span className="flex items-center gap-1.5">
                                <FiClock size={14} aria-hidden="true" />
                                {meta.readingTime} min read
                            </span>
                        </div>
                    </header>

                    {meta.heroImage && (
                        <div className="mb-12 overflow-hidden rounded-3xl bg-muted">
                            <Image
                                src={meta.heroImage}
                                alt={meta.title}
                                width={1200}
                                height={675}
                                className="h-auto w-full"
                                priority
                            />
                        </div>
                    )}

                    <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
                        <div id="article-body" className={proseClass}>
                            {template && <BlogTemplateCard template={template} post={meta.slug} />}
                            <MDXRemote source={firstPart} options={mdxOptions} components={mdxComponents} />
                            {restPart && <BlogProductCard trade={trade} post={meta.slug} feature={meta.cta} />}
                            {restPart && <MDXRemote source={restPart} options={mdxOptions} components={mdxComponents} />}
                        </div>

                        <aside className="hidden lg:block">
                            <div className="sticky top-28 flex flex-col gap-7">
                                {headings.length > 0 && <BlogToc headings={headings} />}
                                <div className="flex flex-col gap-3 rounded-2xl border border-border p-5">
                                    <p className="font-heading text-[1.05rem] font-extrabold text-foreground">{pitch.title}</p>
                                    <p className="text-sm leading-relaxed text-foreground/70">{pitch.line}</p>
                                    <BlogCtaLink
                                        href="https://app.opscel.com/handler/sign-up"
                                        post={meta.slug}
                                        cta="trial"
                                        placement="sidebar"
                                        className="flex h-11 items-center justify-center rounded-full bg-primary font-heading text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-accent"
                                    >
                                        Start free trial
                                    </BlogCtaLink>
                                    <BlogCtaLink
                                        href="/demo"
                                        post={meta.slug}
                                        cta="demo"
                                        placement="sidebar"
                                        className="flex h-11 items-center justify-center rounded-full border-[1.5px] border-foreground/80 font-heading text-sm font-bold text-foreground transition-colors hover:bg-foreground hover:text-background"
                                    >
                                        Book a demo
                                    </BlogCtaLink>
                                    {tradePage && (
                                        <BlogCtaLink
                                            href={tradePage.href}
                                            post={meta.slug}
                                            cta="feature"
                                            placement="sidebar"
                                            className="inline-flex min-h-[44px] items-center text-sm font-semibold text-secondary hover:underline"
                                        >
                                            {tradePage.label}
                                        </BlogCtaLink>
                                    )}
                                </div>
                            </div>
                        </aside>
                    </div>

                    {/* end band */}
                    <section className="mt-16 grid items-center gap-10 overflow-hidden rounded-3xl bg-[#121212] px-6 py-10 text-white sm:px-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:px-14">
                        <div>
                            <h2 className="text-white text-balance" style={{ fontSize: 'clamp(1.75rem, 2.4vw + 1rem, 2.5rem)' }}>Stop doing paperwork at 9pm.</h2>
                            <p className="mt-3 max-w-xl text-white/75">{pitch.line} 30-day free trial; no charge until day 30.</p>
                            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                                <BlogCtaLink
                                    href="https://app.opscel.com/handler/sign-up"
                                    post={meta.slug}
                                    cta="trial"
                                    placement="bottom"
                                    className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 font-heading font-bold text-primary-foreground transition-colors hover:bg-primary-accent"
                                >
                                    Start free trial
                                </BlogCtaLink>
                                <BlogCtaLink
                                    href="/demo"
                                    post={meta.slug}
                                    cta="demo"
                                    placement="bottom"
                                    className="inline-flex h-12 items-center justify-center rounded-full border-[1.5px] border-white/35 px-7 font-heading font-bold text-white transition-colors hover:border-white hover:bg-white/10"
                                >
                                    Book a demo
                                </BlogCtaLink>
                            </div>
                            {meta.cta && (
                                <BlogCtaLink
                                    href={meta.cta.href}
                                    post={meta.slug}
                                    cta="feature"
                                    placement="bottom"
                                    className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
                                >
                                    Explore {meta.cta.label}
                                    <FiArrowRight size={16} aria-hidden="true" />
                                </BlogCtaLink>
                            )}
                        </div>
                        <ActivityFeed className="mx-auto w-full max-w-[360px]" events={trade === 'electrical' ? ELECTRICAL_FEED : undefined} />
                    </section>

                    {related.length > 0 && (
                        <section className="mt-16">
                            <h2 className="mb-8 text-foreground">Keep reading</h2>
                            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                                {related.map(post => (
                                    <BlogCard key={post.slug} post={post} />
                                ))}
                            </div>
                        </section>
                    )}
                </Container>
            </article>
        </>
    );
}
