import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowRight, FiDownload } from 'react-icons/fi';

import Container from '@/components/Container';
import CustomerLogos from '@/components/CustomerLogos';
import FAQAccordion from '@/components/FAQAccordion';
import DataTable from '@/components/DataTable';
import { CtaPair } from '@/components/CtaButtons';
import { inkBand } from '@/components/features/FeatureHero';
import ZonePlanMaker from '@/components/tools/ZonePlanMaker';
import { getTemplate, previewOf, templates } from '@/data/templates';
import { siteDetails } from '@/data/siteDetails';
import { pageTitle } from '@/lib/pageTitle';
import { generateBreadcrumbSchema, generateFAQSchema } from '@/lib/schema';

interface Props {
    params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
    return templates.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
    const t = getTemplate(params.slug);
    if (!t) return {};
    return {
        alternates: { canonical: `/templates/${t.slug}` },
        title: pageTitle(t.metaTitle),
        description: t.metaDescription,
        openGraph: { title: t.metaTitle, description: t.metaDescription, images: ['/images/og-image.jpg'] },
    };
}

const TemplatePage: React.FC<Props> = ({ params }) => {
    const t = getTemplate(params.slug);
    if (!t) notFound();
    const updated = new Date(t.updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    const download = (
        <a
            href={t.file}
            download
            data-cta="template_download"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-secondary px-7 font-heading font-bold text-white transition-opacity hover:opacity-90"
        >
            <FiDownload aria-hidden="true" /> {t.tool ? 'Download the blank PDF' : 'Download the PDF'}
        </a>
    );

    return (
        <article>
            {[
                generateFAQSchema(t.faqs),
                generateBreadcrumbSchema([
                    { name: 'Home', url: siteDetails.siteUrl },
                    { name: 'Templates', url: `${siteDetails.siteUrl}/templates` },
                    { name: t.name, url: `${siteDetails.siteUrl}/templates/${t.slug}` },
                ]),
            ].map((schema, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            ))}

            <Container className="pt-28 md:pt-36">
                <div className="mx-auto max-w-3xl">
                    <Link href="/templates" className="inline-flex min-h-[44px] items-center text-sm text-foreground/70 hover:text-foreground">All templates</Link>
                    <h1 className="mt-2 text-balance text-foreground" style={{ fontSize: 'clamp(2rem, 2.6vw + 1rem, 3.25rem)' }}>{t.name}</h1>
                    <p className="mt-5 text-lg leading-relaxed text-foreground/80">{t.intro}</p>
                    <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                        {download}
                        <span className="text-sm text-foreground/70">Free · {t.standard} · Updated {updated}</span>
                    </div>
                </div>

                {t.tool === 'zone-plan' && <div className="mx-auto mt-10 max-w-6xl"><ZonePlanMaker /></div>}

                <div className="mx-auto max-w-3xl">
                    <h2 className="mt-16 text-foreground">{t.tool ? 'What’s in the blank PDF' : 'What to fill in'}</h2>
                    <div className="mt-6 grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_15rem]">
                    <a href={t.file} target="_blank" rel="noopener" data-cta="template_preview" className="group block w-60 max-w-full overflow-hidden rounded-xl border border-border shadow-md transition-shadow hover:shadow-lg md:order-last">
                        <Image src={previewOf(t)} alt={`Page 1 of the ${t.name.toLowerCase()}`} width={720} height={1018} sizes="240px" className="h-auto w-full" />
                        <span className="flex min-h-[44px] items-center justify-center border-t border-border text-sm font-semibold text-secondary group-hover:underline">Preview the PDF</span>
                    </a>
                    <ol className="divide-y divide-border border-y border-border">
                        {t.parts.map((p, i) => (
                            <li key={p.title} className="flex gap-5 py-5">
                                <span className="font-heading text-lg font-bold text-secondary">{i + 1}</span>
                                <div>
                                    <h3 className="font-heading text-lg font-bold text-foreground">{p.title}</h3>
                                    <p className="mt-1 leading-relaxed text-foreground/80">{p.body}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    </div>

                    {t.sections.map((s) => (
                        <section key={s.title} className="mt-14">
                            <h2 className="text-foreground">{s.title}</h2>
                            {s.paragraphs.map((p) => <p key={p} className="mt-4 text-lg leading-relaxed text-foreground/80">{p}</p>)}
                            {s.table && <DataTable {...s.table} />}
                        </section>
                    ))}
                </div>
            </Container>

            <section className="mt-16 py-16 text-white md:py-20" style={inkBand}>
                <Container>
                    <div className={t.product.image ? 'grid items-center gap-10 lg:grid-cols-2' : 'mx-auto max-w-3xl'}>
                        <div>
                            <h2 className="text-white text-balance">{t.product.title}</h2>
                            <p className="mt-4 text-lg leading-relaxed text-white/80">{t.product.body}</p>
                            <Link href={t.product.href} className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-semibold text-primary hover:underline">
                                {t.product.label} <FiArrowRight aria-hidden="true" />
                            </Link>
                            {t.product.samplePdf && (
                                <a href={t.product.samplePdf} target="_blank" rel="noopener" data-cta="sample_certificate" className="flex min-h-[44px] items-center gap-2 font-semibold text-white hover:underline">
                                    Open a sample certificate from Opscel (PDF) <FiArrowRight aria-hidden="true" />
                                </a>
                            )}
                            <CtaPair placement="template_product" tone="dark" className="mt-5" />
                        </div>
                        {t.product.image && (
                            <figure>
                                <Image src={t.product.image.src} alt={t.product.image.alt} width={t.product.image.width} height={t.product.image.height} sizes="(min-width: 1024px) 600px, 100vw" className="h-auto w-full rounded-xl bg-white" />
                                <figcaption className="mt-3 text-sm text-white/70">{t.product.image.caption}</figcaption>
                            </figure>
                        )}
                    </div>
                </Container>
            </section>
            <CustomerLogos />

            <Container className="py-16 md:py-20">
                <div className="mx-auto max-w-3xl">
                    <h2 className="mb-6 text-foreground">Questions</h2>
                    <FAQAccordion faqs={t.faqs} />
                    <h2 className="mt-14 text-foreground">Related</h2>
                    <ul className="mt-4 space-y-1">
                        {t.related.map((r) => (
                            <li key={r.href}><Link href={r.href} className="inline-flex min-h-[44px] items-center text-secondary hover:underline">{r.label}</Link></li>
                        ))}
                    </ul>
                    <h2 className="mt-12 text-foreground">Sources</h2>
                    <ul className="mt-4 space-y-1 text-[0.95rem]">
                        {t.sources.map((s) => (
                            <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-secondary hover:underline">{s.label}</a></li>
                        ))}
                    </ul>
                    <p className="mt-8 text-sm leading-relaxed text-foreground/70">
                        This page is general information, not legal or technical advice. Always work to the published standard and your certification body&apos;s requirements.
                    </p>
                </div>
            </Container>
        </article>
    );
};

export default TemplatePage;
