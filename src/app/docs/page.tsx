import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowRight, FiPlay } from 'react-icons/fi';

import Container from '@/components/Container';
import HelpSearch from '@/components/HelpSearch';
import { CtaPair } from '@/components/CtaButtons';
import { documentationGuides, documentationCategories as categories } from '@/data/documentationGuides';
import { docGuides } from '@/data/docs';
import { buildSearchIndex } from '@/lib/searchIndex';
import { getDocsVideos } from '@/lib/docsVideos';

export const metadata = {
    alternates: { canonical: '/docs' },
    title: 'Help centre - Opscel',
    description: 'Guides and short videos for setting up and using Opscel: jobs, certificates, quotes, invoicing, the field app and integrations.',
};

const QUICK_LINKS = [
    { label: 'Issue a certificate', href: '/docs/certificates' },
    { label: 'Plan your week', href: '/docs/planner' },
    { label: 'Connect Xero or QuickBooks', href: '/docs/accounting-integration' },
    { label: 'Work offline', href: '/docs/offline-sync' },
];

const START_HERE = [
    { title: 'Set up your account', body: 'Branding, numbering and your team, in the order that matters.', link: 'Onboarding checklist', href: '/docs/onboarding' },
    { title: 'Learn the engineer’s day', body: 'What your engineers see on site, from first job to sign-off, even offline.', link: 'Field service app', href: '/docs/field-service' },
    { title: 'Run a job end to end', body: 'From an accepted quote to a job on the planner, done on site and invoiced.', link: 'Quote to invoice', href: '/docs/quote-to-invoice-workflow' },
];

const anchor = (c: string) => c.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export default function DocumentationPage() {
    const searchRecords = buildSearchIndex(docGuides);
    const videos = getDocsVideos();

    return (
        <>
            {/* hero: search first */}
            <section
                className="relative overflow-hidden pt-28 pb-14 md:pt-36 md:pb-20 text-white"
                style={{
                    background:
                        'radial-gradient(800px 420px at 50% 0%, rgba(48,79,255,0.35), transparent 70%), linear-gradient(rgba(169,176,214,0.06) 1px, transparent 1px) 0 0 / 32px 32px, linear-gradient(90deg, rgba(169,176,214,0.06) 1px, transparent 1px) 0 0 / 32px 32px, #0b1030',
                }}
            >
                {/* decorative: what the guides lead to */}
                <div aria-hidden="true" className="docs-float-a absolute left-[6%] top-36 hidden xl:flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 text-sm text-[#141619] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.7)]">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-success font-bold text-white">✓</span>
                    <span className="flex flex-col"><b>Certificate issued</b><span className="text-xs text-[#5b6472]">BS 5839-1 · 14:41</span></span>
                </div>
                <div aria-hidden="true" className="docs-float-b absolute right-[6%] top-44 hidden xl:flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 text-sm text-[#141619] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.7)]">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0280c4] font-bold text-white">J</span>
                    <span className="flex flex-col"><b>Job J-3088 booked</b><span className="text-xs text-[#5b6472]">Priya S. · Thu 13:00</span></span>
                </div>

                <Container>
                    <div className="relative mx-auto max-w-3xl text-center">
                        <p className="font-heading text-sm font-bold uppercase tracking-[0.12em] text-primary">
                            Help centre · {documentationGuides.length} guides · {videos.length} videos
                        </p>
                        <h1 className="mt-4 text-white">How can we help?</h1>
                        <div className="docs-search mt-8 text-left text-foreground">
                            <HelpSearch records={searchRecords} />
                        </div>
                        <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
                            {QUICK_LINKS.map((q) => (
                                <li key={q.href}>
                                    <Link href={q.href} className="inline-flex h-10 items-center rounded-full border border-white/15 bg-white/10 px-4 text-[0.95rem] text-white/90 transition-colors duration-mechanical hover:border-white/40 hover:bg-white/15">
                                        {q.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Container>
            </section>

            <Container>
                <div className="py-14 md:py-20 flex flex-col gap-16 md:gap-20">
                    {/* start here */}
                    <section aria-labelledby="start-here">
                        <div className="mb-6 flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                            <h2 id="start-here" className="text-foreground">New here? Start with these three</h2>
                            <p className="text-foreground/70">Sign-up to first job scheduled in under 60 minutes</p>
                        </div>
                        <ol className="grid gap-4 md:grid-cols-3">
                            {START_HERE.map((s, i) => (
                                <li key={s.href}>
                                    <Link href={s.href} className="group flex h-full flex-col gap-2 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,0.35)]">
                                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-heading font-extrabold text-primary-foreground">{i + 1}</span>
                                        <span className="mt-1 font-heading text-xl font-bold text-foreground">{s.title}</span>
                                        <span className="text-foreground/70 leading-relaxed">{s.body}</span>
                                        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 font-semibold text-secondary">
                                            {s.link} <FiArrowRight className="transition-transform duration-mechanical group-hover:translate-x-0.5" aria-hidden="true" />
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ol>
                    </section>

                    {/* videos */}
                    {videos.length > 0 && (
                        <section aria-labelledby="watch">
                            <div className="mb-6 flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                                <h2 id="watch" className="text-foreground">Watch how it works</h2>
                                <p className="text-foreground/70">Short videos, each inside the guide it belongs to</p>
                            </div>
                            <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
                                {videos.slice(0, 10).map((v) => (
                                    <li key={v.video}>
                                        <Link href={v.href} className="group flex flex-col gap-2.5">
                                            <span className="relative block aspect-video overflow-hidden rounded-xl bg-[#0b1030]">
                                                <Image src={v.poster} alt="" fill sizes="(max-width: 768px) 50vw, 20vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                                                <span className="absolute inset-0 flex items-center justify-center">
                                                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_6px_20px_rgba(254,216,53,0.5)] transition-transform duration-300 group-hover:scale-110">
                                                        <FiPlay className="ml-0.5" aria-hidden="true" />
                                                    </span>
                                                </span>
                                                <span className="absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 font-mono text-xs font-bold text-white">{v.length}</span>
                                            </span>
                                            <span className="font-heading font-bold leading-snug text-foreground group-hover:text-secondary">{v.title}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {/* topics */}
                    <section aria-labelledby="topics">
                        <h2 id="topics" className="mb-6 text-foreground">Browse by topic</h2>
                        <nav aria-label="Topics" className="mb-12 flex flex-wrap gap-2">
                            {categories.map((c) => (
                                <a key={c} href={`#${anchor(c)}`} className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-[0.95rem] text-foreground transition-colors duration-mechanical hover:border-foreground">
                                    {c}
                                    <span className="rounded-full bg-muted px-2 text-xs font-bold text-foreground/70">{documentationGuides.filter((g) => g.category === c).length}</span>
                                </a>
                            ))}
                        </nav>

                        <div className="flex flex-col gap-12">
                            {categories.map((category) => (
                                <div key={category} id={anchor(category)} className="scroll-mt-28">
                                    <h3 className="mb-4 text-xl font-bold text-foreground">{category}</h3>
                                    <div className="grid gap-4 md:grid-cols-2">
                                        {documentationGuides
                                            .filter((guide) => guide.category === category)
                                            .map((guide) => (
                                                <Link
                                                    key={guide.url}
                                                    href={guide.url}
                                                    className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:border-foreground/30 hover:shadow-[0_16px_32px_-24px_rgba(0,0,0,0.35)]"
                                                >
                                                    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--primary)_22%,transparent)] transition-colors group-hover:bg-primary">
                                                        <svg className="h-6 w-6" aria-hidden="true">
                                                            <use href={`/icons/features-sprite.svg#${guide.icon}`} />
                                                        </svg>
                                                    </span>
                                                    <span className="flex-1">
                                                        <span className="block font-heading text-lg font-bold text-foreground group-hover:text-secondary">{guide.title}</span>
                                                        <span className="mt-1 block text-[0.975rem] leading-relaxed text-foreground/70">{guide.description}</span>
                                                    </span>
                                                </Link>
                                            ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* conversion band */}
                    <section className="flex flex-col gap-6 rounded-3xl bg-foreground px-6 py-8 text-background md:flex-row md:items-center md:justify-between md:px-10">
                        <div>
                            <h2 className="text-2xl md:text-3xl text-white">Reading up before you buy? Everything here works in the trial.</h2>
                            <p className="mt-2 text-white/70">
                                Can&apos;t find what you need? Email{' '}
                                <a href="mailto:support@opscel.com" className="underline underline-offset-2 hover:text-white">support@opscel.com</a>.
                            </p>
                        </div>
                        <CtaPair placement="docs_index" tone="dark" className="flex-none" />
                    </section>
                </div>
            </Container>
        </>
    );
}
