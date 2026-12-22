import React from 'react';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

import Container from '@/components/Container';
import { featureDetails } from '@/data/featureDetails';
import { featureGroups, featureShowcase } from '@/data/featureShowcase';

/** What this feature works with: the others in its group, so no feature page is a dead end. */
const RelatedFeatures: React.FC<{ slug: string }> = ({ slug }) => {
    const group = featureGroups.find((g) => g.slugs.includes(slug));
    if (!group) return null;
    const others = group.slugs.filter((s) => s !== slug).slice(0, 3);

    return (
        <section className="bg-hero-background py-16 md:py-20">
            <Container>
                <h2 className="text-foreground">Works with</h2>
                <ul className="mt-8 grid gap-4 md:grid-cols-3">
                    {others.map((s) => (
                        <li key={s}>
                            <Link href={`/features/${s}`} className="group flex h-full flex-col gap-2 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-28px_rgba(0,0,0,0.4)]">
                                <span className="flex items-center justify-between gap-3 font-heading text-lg font-bold text-foreground group-hover:text-secondary">
                                    {featureShowcase[s].name}
                                    <FiArrowRight aria-hidden="true" className="flex-none text-secondary" />
                                </span>
                                <span className="leading-relaxed text-foreground/75">{featureDetails.find((f) => f.slug === s)?.title}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </Container>
        </section>
    );
};

export default RelatedFeatures;
