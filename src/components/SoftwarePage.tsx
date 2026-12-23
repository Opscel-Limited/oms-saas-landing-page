import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiCheck, FiX } from 'react-icons/fi';

import Container from '@/components/Container';
import CTA from '@/components/CTA';
import CustomerLogos from '@/components/CustomerLogos';
import DataTable from '@/components/DataTable';
import FAQAccordion from '@/components/FAQAccordion';
import SitePhoto from '@/components/SitePhoto';
import FeatureMock from '@/components/features/FeatureMock';
import { CtaPair } from '@/components/CtaButtons';
import DocVideo from '@/components/docs/DocVideo';
import type { ISoftwarePage } from '@/data/softwarePages';
import { MOST_POPULAR_TIER, EXTRA_USER_GBP, launchPromo, tiers } from '@/data/pricing';
import { siteDetails } from '@/data/siteDetails';
import { generateBreadcrumbSchema, generateFAQSchema } from '@/lib/schema';

/** Landing page for people comparing software: product, proof, price, honest fit. */
const SoftwarePage: React.FC<{ page: ISoftwarePage }> = ({ page }) => (
    <article>
        {[
            generateFAQSchema(page.faqs),
            generateBreadcrumbSchema([
                { name: 'Home', url: siteDetails.siteUrl },
                { name: page.title, url: `${siteDetails.siteUrl}${page.path}` },
            ]),
        ].map((schema, i) => (
            <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        ))}

        <Container className="pb-16 pt-28 md:pb-20 md:pt-36">
            <div className="grid items-center gap-12 lg:grid-cols-2">
                <div className="min-w-0">
                    <h1 className="text-balance text-foreground" style={{ fontSize: 'clamp(2rem, 2.6vw + 1rem, 3.25rem)' }}>{page.title}</h1>
                    <p className="mt-5 text-lg leading-relaxed text-foreground/80">{page.intro}</p>
                    <CtaPair placement="software_hero" className="mt-8" />
                    <p className="mt-3 text-sm text-foreground/70">From £{tiers[0].priceGBP} a month + VAT. Card needed to start the trial.</p>
                </div>
                {'mock' in page.hero
                    ? <FeatureMock mock={page.hero.mock} label={page.hero.label} className="min-w-0" />
                    : <SitePhoto {...page.hero.image} status={page.hero.status} priority />}
            </div>
        </Container>

        <CustomerLogos />

        <Container className="py-16 md:py-24">
            <h2 className="text-foreground">{page.blocksTitle}</h2>
            <ul className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {page.blocks.map((b) => (
                    <li key={b.title}>
                        <h3 className="font-heading text-xl font-bold text-foreground">{b.title}</h3>
                        <p className="mt-2 leading-relaxed text-foreground/80">{b.body}</p>
                        {b.href && (
                            <Link href={b.href} className="mt-1 inline-flex min-h-[44px] items-center gap-2 font-semibold text-secondary hover:underline">
                                {b.link} <FiArrowRight aria-hidden="true" />
                            </Link>
                        )}
                    </li>
                ))}
            </ul>
        </Container>

        <section className="bg-hero-background py-16 md:py-24">
            <Container>
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-foreground">{page.table.title}</h2>
                    <p className="mt-3 text-lg text-foreground/80">{page.table.intro}</p>
                    <div className="[&>div]:bg-card"><DataTable head={page.table.head} rows={page.table.rows} /></div>
                </div>
            </Container>
        </section>

        {page.samples && (
            <Container className={page.video ? 'pt-16 md:pt-24' : 'py-16 md:py-24'}>
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-foreground">{page.samples.title}</h2>
                    <p className="mt-3 text-lg text-foreground/80">{page.samples.intro}</p>
                    {page.samples.images.map(({ caption, alt, ...img }) => (
                        <figure key={img.src} className="mt-8">
                            <Image {...img} alt={alt} sizes="(min-width: 960px) 896px, 100vw" className="h-auto w-full rounded-xl border border-border" />
                            <figcaption className="mt-3 text-foreground/70">{caption}</figcaption>
                        </figure>
                    ))}
                    {page.samples.pdf && (
                        <a href={page.samples.pdf} target="_blank" rel="noopener" data-cta="sample_certificate" className="mt-6 inline-flex min-h-[44px] items-center gap-2 font-semibold text-secondary hover:underline">
                            Open the full sample certificate (PDF) <FiArrowRight aria-hidden="true" />
                        </a>
                    )}
                </div>
            </Container>
        )}

        {page.video && (
            <Container className="py-16 md:py-24">
                <div className="mx-auto max-w-4xl">
                    <h2 className="mb-8 text-foreground">{page.video.title}</h2>
                    <DocVideo clip={page.video.clip} />
                </div>
            </Container>
        )}

        <section className="bg-hero-background py-16 md:py-24">
            <Container>
                <h2 className="text-foreground">What it costs</h2>
                <p className="mt-3 text-lg text-foreground/80">Prices are per month, plus VAT. {launchPromo.headline}. Extra users are £{EXTRA_USER_GBP} each.</p>
                <ul className="mt-8 grid gap-5 md:grid-cols-3">
                    {tiers.map((t) => (
                        <li key={t.name} className="rounded-2xl border border-border bg-card p-6">
                            <h3 className="font-heading text-lg font-bold text-foreground">
                                {t.name}{t.name === MOST_POPULAR_TIER && <span className="ml-2 text-sm font-semibold text-foreground/70">Most popular</span>}
                            </h3>
                            <p className="mt-2 font-heading text-3xl font-bold text-foreground">£{t.priceGBP}</p>
                            <p className="mt-1 text-foreground/80">{t.usersIncluded} {t.usersIncluded === 1 ? 'user' : 'users'} included</p>
                        </li>
                    ))}
                </ul>
                <Link href="/#pricing" className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-semibold text-secondary hover:underline">
                    Compare what is in each plan <FiArrowRight aria-hidden="true" />
                </Link>
            </Container>
        </section>

        <Container className="py-16 md:py-24">
            <h2 className="text-foreground">{page.fit.title}</h2>
            <div className="mt-8 grid gap-10 md:grid-cols-2">
                {([['A good fit if', page.fit.yes, true], ['Look elsewhere if', page.fit.no, false]] as const).map(([label, items, good]) => (
                    <div key={label}>
                        <h3 className="font-heading text-xl font-bold text-foreground">{label}</h3>
                        <ul className="mt-4 space-y-3">
                            {items.map((item) => (
                                <li key={item} className="flex gap-3 leading-relaxed text-foreground/80">
                                    {good
                                        ? <FiCheck aria-hidden="true" className="mt-1 flex-none text-success" />
                                        : <FiX aria-hidden="true" className="mt-1 flex-none text-foreground/60" />}
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <div className="mt-14 rounded-2xl border border-border p-6 md:p-8">
                <h2 className="text-2xl text-foreground">{page.template.title}</h2>
                <p className="mt-2 text-foreground/80">{page.template.body}</p>
                <Link href={page.template.href} className="mt-2 inline-flex min-h-[44px] items-center gap-2 font-semibold text-secondary hover:underline">
                    {page.template.link} <FiArrowRight aria-hidden="true" />
                </Link>
            </div>
        </Container>

        <Container className="pb-16">
            <div className="mx-auto max-w-3xl">
                <h2 className="mb-6 text-foreground">Questions</h2>
                <FAQAccordion faqs={page.faqs} />
                <h2 className="mt-14 text-foreground">Related</h2>
                <ul className="mt-4 space-y-1">
                    {page.related.map((r) => (
                        <li key={r.href}><Link href={r.href} className="inline-flex min-h-[44px] items-center text-secondary hover:underline">{r.label}</Link></li>
                    ))}
                </ul>
            </div>
        </Container>
        <Container><CTA /></Container>
    </article>
);

export default SoftwarePage;
