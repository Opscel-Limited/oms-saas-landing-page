import { Metadata } from 'next';
import Link from 'next/link';
import { FiArrowRight, FiChevronDown, FiPlay } from 'react-icons/fi';

import Container from '@/components/Container';
import CTA from '@/components/CTA';
import CustomerLogos from '@/components/CustomerLogos';
import { CtaPair } from '@/components/CtaButtons';
import FeatureTour from '@/components/features/FeatureTour';
import { inkBand } from '@/components/features/FeatureHero';
import { siteDetails } from '@/data/siteDetails';
import { featureCategories } from '@/data/featuresPage';
import { featureDetails } from '@/data/featureDetails';
import { alsoInOpscel, featureGroups, featureShowcase } from '@/data/featureShowcase';

export const metadata: Metadata = {
  alternates: { canonical: '/features' },
  title: `Features | ${siteDetails.siteName}`,
  description:
    'Discover all the features that make Opscel the complete job management solution for UK trade contractors. Mobile field service, instant certificates, team management, and more.',
};

const titleOf = (slug: string) => featureDetails.find((f) => f.slug === slug)?.title ?? '';

const FeaturesPage: React.FC = () => (
  <>
    {/* the tour: product first */}
    <section className="overflow-hidden pt-28 pb-20 text-white md:pt-36 md:pb-24" style={inkBand}>
      <Container>
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-white text-balance">Follow one job from quote to paid.</h1>
            <p className="mt-5 text-lg leading-relaxed text-white/80 md:text-xl">
              Six stops, one job, nothing typed twice. Pick a stop to see it happen.
            </p>
          </div>
          <CtaPair placement="features_hero" tone="dark" className="flex-none" />
        </div>
        <FeatureTour />
      </Container>
    </section>

    <CustomerLogos />

    {/* every feature page, grouped by when you need it */}
    <section className="bg-background py-16 md:py-24">
      <Container>
        <h2 className="max-w-2xl text-foreground text-balance">Every feature, by when you need it</h2>
        <div className="mt-12 flex flex-col gap-14">
          {featureGroups.map((group) => (
            <div key={group.title} className="grid gap-5 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-10">
              <h3 className="font-heading text-xl font-bold text-foreground lg:pt-5">{group.title}</h3>
              <ul className="grid gap-4 sm:grid-cols-2">
                {group.slugs.map((slug) => {
                  const s = featureShowcase[slug];
                  return (
                    <li key={slug}>
                      <Link href={`/features/${slug}`} className="group flex h-full flex-col gap-2 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/30 hover:shadow-[0_20px_40px_-28px_rgba(0,0,0,0.4)]">
                        <span className="flex items-center justify-between gap-3">
                          <span className="font-heading text-lg font-bold text-foreground transition-colors group-hover:text-secondary">{s.name}</span>
                          <FiArrowRight aria-hidden="true" className="flex-none text-secondary transition-transform duration-mechanical group-hover:translate-x-0.5" />
                        </span>
                        <span className="text-[0.975rem] leading-relaxed text-foreground/75">{titleOf(slug)}</span>
                        <span className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 text-sm text-foreground/70">
                          <span>{s.plan}</span>
                          {s.videos && <span className="inline-flex items-center gap-1.5"><FiPlay size={13} aria-hidden="true" /> Video</span>}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>

    {/* built, but without a feature page of their own */}
    <section className="bg-hero-background py-16 md:py-24">
      <Container>
        <h2 className="text-foreground">Also in Opscel</h2>
        <ul className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {alsoInOpscel.map((a) => (
            <li key={a.href}>
              <Link href={a.href} className="group flex flex-col gap-1.5">
                <span className="inline-flex items-center gap-2 font-heading text-lg font-bold text-foreground transition-colors group-hover:text-secondary">
                  {a.name}
                  <FiArrowRight aria-hidden="true" className="text-secondary transition-transform duration-mechanical group-hover:translate-x-0.5" />
                </span>
                <span className="leading-relaxed text-foreground/75">{a.body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>

    {/* the full list, for anyone checking a detail */}
    <section className="bg-background py-16 md:py-24">
      <Container>
        <div className="mx-auto max-w-4xl">
          <h2 className="text-foreground">Check the detail</h2>
          <div className="mt-8 border-t border-border">
            {featureCategories.map((category) => (
              <details key={category.title} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                  <span>
                    <h3 className="font-heading text-lg font-bold text-foreground">{category.title}</h3>
                    <span className="mt-0.5 block text-[0.975rem] text-foreground/70">{category.description}</span>
                  </span>
                  <FiChevronDown aria-hidden="true" className="mt-1.5 flex-none transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <dl className="grid gap-x-10 gap-y-6 pb-8 pt-2 sm:grid-cols-2">
                  {category.features.map((f) => (
                    <div key={f.title}>
                      <dt className="font-semibold text-foreground">{f.title}</dt>
                      <dd className="mt-1 text-[0.95rem] leading-relaxed text-foreground/75">{f.description}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>

    <Container>
      <CTA />
    </Container>
  </>
);

export default FeaturesPage;
