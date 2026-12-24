import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowRight, FiCheck } from 'react-icons/fi';

import CompareTable from '@/components/CompareTable';
import Container from '@/components/Container';
import CTA from '@/components/CTA';
import CustomerLogos from '@/components/CustomerLogos';
import FAQAccordion from '@/components/FAQAccordion';
import FeatureMock from '@/components/features/FeatureMock';
import { CtaPair } from '@/components/CtaButtons';
import { comparisons, getComparison } from '@/data/comparisons';
import { siteDetails } from '@/data/siteDetails';
import { pageTitle } from '@/lib/pageTitle';
import { generateBreadcrumbSchema, generateFAQSchema } from '@/lib/schema';

interface Props {
    params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
    return comparisons.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
    const c = getComparison(params.slug);
    if (!c) return {};
    return {
        alternates: { canonical: `/compare/${c.slug}` },
        title: pageTitle(c.metaTitle),
        description: c.metaDescription,
        openGraph: { title: c.metaTitle, description: c.metaDescription, images: ['/images/og-image.jpg'] },
    };
}

const linkClass = 'inline-flex min-h-[44px] items-center gap-2 font-semibold text-secondary hover:underline';

const ComparePage: React.FC<Props> = ({ params }) => {
    const c = getComparison(params.slug);
    if (!c) notFound();
    const checked = new Date(c.checked).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

    return (
        <article>
            {[
                generateFAQSchema(c.faqs),
                generateBreadcrumbSchema([
                    { name: 'Home', url: siteDetails.siteUrl },
                    { name: 'Compare', url: `${siteDetails.siteUrl}/compare` },
                    { name: c.name, url: `${siteDetails.siteUrl}/compare/${c.slug}` },
                ]),
            ].map((schema, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            ))}

            <Container className="pb-16 pt-28 md:pb-20 md:pt-36">
                <div className="grid items-center gap-12 lg:grid-cols-2">
                    <div className="min-w-0">
                        <Link href="/compare" className="inline-flex min-h-[44px] items-center text-sm text-foreground/70 hover:text-foreground">All comparisons</Link>
                        <h1 className="mt-2 text-balance text-foreground" style={{ fontSize: 'clamp(2rem, 2.6vw + 1rem, 3.25rem)' }}>{c.title}</h1>
                        <p className="mt-5 text-lg leading-relaxed text-foreground/80">{c.intro}</p>
                        <CtaPair placement="compare_hero" className="mt-8" />
                        <p className="mt-5 text-sm text-foreground/70">We make Opscel. Facts about {c.name} come from its own website, checked on {checked}.</p>
                    </div>
                    <FeatureMock mock={c.mock} label={c.mockLabel} className="min-w-0" />
                </div>
            </Container>

            <section className="bg-hero-background py-16 md:py-24">
                <Container>
                    <h2 className="text-foreground">The short answer</h2>
                    <div className="mt-8 grid gap-5 md:grid-cols-2">
                        {([['Opscel', c.pickOpscel, true], [c.name, c.pickThem, false]] as const).map(([name, items, ours]) => (
                            <div key={name} className={`rounded-2xl bg-card p-6 md:p-8 ${ours ? 'border-2 border-secondary' : 'border border-border'}`}>
                                <h3 className="font-heading text-xl font-bold text-foreground">Pick {name} if</h3>
                                <ul className="mt-4 space-y-3">
                                    {items.map((item) => (
                                        <li key={item} className="flex gap-3 leading-relaxed text-foreground/80">
                                            <FiCheck aria-hidden="true" className={`mt-1 flex-none ${ours ? 'text-secondary' : 'text-foreground/60'}`} />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            <Container className="py-16 md:py-24">
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-foreground">What it costs</h2>
                    <p className="mt-3 text-lg text-foreground/80">{c.cost.intro}</p>
                    <CompareTable caption={`Monthly price of Opscel and ${c.name}`} them={c.name} rows={c.cost.rows} />
                    <p className="mt-4 text-sm leading-relaxed text-foreground/70">{c.cost.note}</p>
                    <Link href="/#pricing" className={`mt-3 ${linkClass}`}>See what is in each Opscel plan <FiArrowRight aria-hidden="true" /></Link>

                    <h2 className="mt-16 text-foreground">What you get</h2>
                    <p className="mt-3 text-lg text-foreground/80">{c.features.intro}</p>
                    <CompareTable caption={`Features of Opscel and ${c.name}`} them={c.name} rows={c.features.rows} />
                </div>
            </Container>

            <CustomerLogos />

            <Container className="py-16 md:py-24">
                <div className="mx-auto max-w-3xl">
                    <h2 className="text-foreground">Thinking of switching?</h2>
                    <p className="mt-3 text-lg leading-relaxed text-foreground/80">Get your data out before you cancel anything, then try both systems with one real job.</p>
                    <ul className="mt-3">
                        <li><Link href="/blog/export-data-before-switching-job-software-uk" className={linkClass}>What to export before you switch <FiArrowRight aria-hidden="true" /></Link></li>
                        <li><Link href="/features/data-import" className={linkClass}>How importing into Opscel works <FiArrowRight aria-hidden="true" /></Link></li>
                    </ul>

                    <h2 className="mb-6 mt-14 text-foreground">Questions</h2>
                    <FAQAccordion faqs={c.faqs} />

                    <h2 className="mt-14 text-foreground">How we checked</h2>
                    <p className="mt-3 leading-relaxed text-foreground/80">
                        We read these pages on {checked}. Prices and features change, so check them before you decide. Something out of date? Email{' '}
                        <a href="mailto:hello@opscel.com" className="text-secondary hover:underline">hello@opscel.com</a> and we will correct it.
                    </p>
                    <ul className="mt-3">
                        {c.sources.map((s) => (
                            <li key={s.href}><a href={s.href} target="_blank" rel="noopener nofollow" className="inline-flex min-h-[44px] items-center text-secondary hover:underline">{s.label}</a></li>
                        ))}
                    </ul>
                    <p className="mt-4 text-sm text-foreground/70">The {c.name} name belongs to its owner. Opscel is not connected with {c.name}.</p>
                </div>
            </Container>
            <Container><CTA /></Container>
        </article>
    );
};

export default ComparePage;
