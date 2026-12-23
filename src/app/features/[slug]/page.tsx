import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';

import FAQAccordion from '@/components/FAQAccordion';
import Container from '@/components/Container';
import CTA from '@/components/CTA';
import FeatureHero from '@/components/features/FeatureHero';
import RelatedFeatures from '@/components/features/RelatedFeatures';
import DocVideo from '@/components/docs/DocVideo';
import SectionHeading from '@/components/SectionHeading';
import FeatureSpotlight from '@/components/FeatureSpotlight';
import CustomerPortalShowcase from '@/components/showcase/CustomerPortalShowcase';
import { getFeatureBySlug, getAllFeatureSlugs } from '@/data/featureDetails';
import { featureShowcase } from '@/data/featureShowcase';
import { siteDetails } from '@/data/siteDetails';
import { pageTitle } from '@/lib/pageTitle';
import { generateFAQSchema, generateBreadcrumbSchema } from '@/lib/schema';

interface FeatureDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const slugs = getAllFeatureSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: FeatureDetailPageProps): Promise<Metadata> {
  const feature = getFeatureBySlug(params.slug);

  if (!feature) {
    return {};
  }

  const title = pageTitle(feature.metaTitle ?? feature.title);
  const description = feature.metaDescription ?? feature.heroDescription;

  return {
    title,
    description,
    alternates: { canonical: `/features/${feature.slug}` },
    openGraph: {
      title,
      description,
    },
  };
}

const FeatureDetailPage: React.FC<FeatureDetailPageProps> = ({ params }) => {
  const feature = getFeatureBySlug(params.slug);

  if (!feature) {
    notFound();
  }

  // Every feature page needs a showcase entry (mock, plan, menu group): fail the build, not the visitor.
  const showcase = featureShowcase[feature.slug];
  if (!showcase) throw new Error(`featureShowcase.ts has no entry for "${feature.slug}"`);

  const siteUrl = siteDetails.siteUrl.replace(/\/$/, '');
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: siteUrl },
    { name: 'Features', url: `${siteUrl}/features` },
    { name: feature.title, url: `${siteUrl}/features/${feature.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {feature.faq && feature.faq.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(feature.faq)) }}
        />
      )}
      <FeatureHero feature={feature} showcase={showcase} />

      {/* ── STATS BAR ── */}
      {feature.stats && feature.stats.length > 0 && (
        <div className="bg-white border-b border-border py-8">
          <div className="mx-auto px-5 w-full" style={{ maxWidth: '80rem' }}>
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border">
              {feature.stats.map((stat, i) => (
                <div key={i} className="px-8 py-3">
                  <div
                    className="font-heading font-extrabold leading-tight tracking-[-0.02em] text-[color:var(--secondary)]"
                    style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1 leading-[1.4]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── PRODUCT VIDEO ── the support videos that show this feature; click to load */}
      {showcase.videos && (
        <section className="bg-white" style={{ padding: 'clamp(3.5rem, 6vw, 6rem) 0' }}>
          <Container>
            <h2 className="text-center text-foreground">Watch it in the app</h2>
            <div className={showcase.videos.length > 1 ? 'mt-8 grid gap-8 md:grid-cols-2' : 'mx-auto mt-8 max-w-4xl'}>
              {showcase.videos.map((v) => (
                <DocVideo key={v.video} clip={v} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ── SHOWCASE (hand-built UI illustration, opt-in per feature) ── */}
      {feature.showcase === 'customer-portal' && (
        <section className="bg-white" style={{ padding: 'clamp(3.5rem, 6vw, 6rem) 0' }}>
          <div className="mx-auto px-5 w-full" style={{ maxWidth: '80rem' }}>
            <SectionHeading eyebrow="See it" title="What your customers see" />
            <CustomerPortalShowcase />
          </div>
        </section>
      )}

      {/* ── GALLERY (real screenshots) ── */}
      {feature.gallery && feature.gallery.length > 0 && (
        <section style={{ padding: 'clamp(3.5rem, 6vw, 6rem) 0', background: 'var(--muted)' }}>
          <div className="mx-auto px-5 w-full" style={{ maxWidth: '80rem' }}>
            <SectionHeading eyebrow="Screenshots" title="The real thing" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {feature.gallery.map((image, i) => (
                <div key={i}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    className="rounded-xl border border-border shadow-sm h-auto w-full"
                  />
                  <p className="mt-3 text-sm text-muted-foreground leading-[1.6]">
                    {image.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── HOW IT WORKS ── */}
      {feature.howItWorksSteps && feature.howItWorksSteps.length > 0 && (
        <section style={{ padding: 'clamp(3.5rem, 6vw, 6rem) 0', background: 'var(--muted)' }}>
          <div className="mx-auto px-5 w-full" style={{ maxWidth: '80rem' }}>
            <SectionHeading eyebrow="Process" title="How it works" />

            <div className="flex flex-col max-w-[52rem] mx-auto">
              {feature.howItWorksSteps.map((step, i) => (
                <div
                  key={i}
                  className="flex gap-6 py-7 border-b border-border last:border-b-0"
                >
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-heading font-extrabold text-sm text-white"
                    style={{ background: 'var(--secondary)' }}
                  >
                    {step.stepNumber}
                  </div>
                  <div>
                    <div className="font-heading font-bold text-base text-foreground mb-1.5">
                      {step.title}
                    </div>
                    <div className="text-[0.9375rem] text-muted-foreground leading-[1.6]">
                      {step.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── PERSONA BENEFITS ── */}
      {feature.personaBenefits && feature.personaBenefits.length > 0 && (
        <section className="bg-white" style={{ padding: 'clamp(3.5rem, 6vw, 6rem) 0' }}>
          <div className="mx-auto px-5 w-full" style={{ maxWidth: '80rem' }}>
            <SectionHeading eyebrow="Benefits" title="Who it's for" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {feature.personaBenefits.map((persona, i) => (
                <div
                  key={i}
                  className="border border-border rounded-[0.75rem] p-6"
                  style={{ background: 'var(--muted)' }}
                >
                  <div className="font-heading font-extrabold text-[0.8125rem] uppercase tracking-[0.06em] text-[color:var(--secondary)] mb-3.5">
                    {persona.persona}
                  </div>
                  <ul className="space-y-2 mt-2">
                    {persona.benefits.map((benefit, j) => (
                      <li key={j} className="text-sm text-muted-foreground leading-[1.6]">{benefit}</li>
                    ))}
                  </ul>
                </div>
              ))}
              </div>
            </div>
          </section>
      )}

      {/* ── PRODUCT SPOTLIGHT ── */}
      {feature.sections && feature.sections.length > 0 && (
        <FeatureSpotlight sections={feature.sections} />
      )}

      {/* ── HIGHLIGHTS / CAPABILITIES ── */}
      {feature.featureHighlights && feature.featureHighlights.length > 0 && (
        <section className="bg-white border-t border-border" style={{ padding: 'clamp(3.5rem, 6vw, 6rem) 0' }}>
          <div className="mx-auto px-5 w-full" style={{ maxWidth: '80rem' }}>
            <SectionHeading eyebrow="Capabilities" title="What it does" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {feature.featureHighlights.map((highlight, i) => (
                <div
                  key={i}
                  className="bg-white border border-border rounded-[0.75rem] p-6 hover:shadow-[0_8px_24px_rgba(0,0,0,0.09)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div
                    className="w-10 h-10 rounded-[0.625rem] flex items-center justify-center mb-3.5"
                    style={{ background: 'rgba(2,128,196,0.1)' }}
                  >
                    <svg width="24" height="24" viewBox="0 0 200 200">
                      <use href={`/icons/features-sprite.svg#${highlight.iconId}`} />
                    </svg>
                  </div>
                  <div className="font-heading font-bold text-[0.9375rem] text-foreground mb-1.5">
                    {highlight.title}
                  </div>
                  <div className="text-sm text-muted-foreground leading-[1.6]">
                    {highlight.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── COMPARISON ── */}
      {feature.comparison && feature.comparison.length > 0 && (
        <section style={{ padding: 'clamp(3.5rem, 6vw, 6rem) 0', background: 'var(--muted)' }}>
          <div className="mx-auto px-5 w-full" style={{ maxWidth: '80rem' }}>
            <SectionHeading eyebrow="Comparison" title="Opscel vs. the rest" />

            <div className="overflow-x-auto">
              <table className="w-full border-collapse rounded-[0.75rem] overflow-hidden border border-border">
                <thead>
                  <tr>
                    <th
                      className="text-left py-[0.875rem] px-5 font-heading text-sm font-bold text-white"
                      style={{ background: 'var(--foreground)' }}
                    >
                      Feature
                    </th>
                    <th
                      className="text-center py-[0.875rem] px-5 font-heading text-sm font-bold text-white w-[120px]"
                      style={{ background: 'var(--secondary)' }}
                    >
                      Opscel
                    </th>
                    <th
                      className="text-center py-[0.875rem] px-5 font-heading text-sm font-bold text-white w-[120px]"
                      style={{ background: 'var(--foreground)' }}
                    >
                      Others
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {feature.comparison.map((row, i) => (
                    <tr key={i}>
                      <td
                        className="py-3 px-5 border-b border-border text-sm text-muted-foreground"
                        style={{ background: i % 2 === 0 ? '#fff' : 'var(--muted)' }}
                      >
                        {row.feature}
                      </td>
                      <td
                        className="py-3 px-5 border-b border-border text-center"
                        style={{ background: i % 2 === 0 ? '#fff' : 'var(--muted)' }}
                      >
                        {row.opscel ? (
                          <span className="text-[1.125rem] font-bold" style={{ color: 'var(--success)' }}>
                            ✓
                          </span>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
                        )}
                      </td>
                      <td
                        className="py-3 px-5 border-b border-border text-center"
                        style={{ background: i % 2 === 0 ? '#fff' : 'var(--muted)' }}
                      >
                        {typeof row.others === 'boolean' ? (
                          row.others ? (
                            <span className="text-[1.125rem] font-bold" style={{ color: 'var(--success)' }}>
                              ✓
                            </span>
                          ) : (
                            <span className="text-xs text-muted-foreground">No</span>
                          )
                        ) : (
                          <span className="text-xs text-muted-foreground">{row.others}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ ── */}
      {feature.faq && feature.faq.length > 0 && (
        <section className="bg-white" style={{ padding: 'clamp(3.5rem, 6vw, 6rem) 0' }}>
          <div className="mx-auto px-5 w-full" style={{ maxWidth: '80rem' }}>
            <SectionHeading eyebrow="FAQ" title={`${feature.subtitle} — common questions`} />
            <div className="max-w-[52rem] mx-auto">
              <FAQAccordion faqs={feature.faq} />
            </div>
          </div>
        </section>
      )}

      <RelatedFeatures slug={feature.slug} />

      <Container>
        <CTA />
      </Container>
    </>
  );
};

export default FeatureDetailPage;
