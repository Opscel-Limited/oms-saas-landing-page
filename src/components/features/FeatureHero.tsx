import React from 'react';
import Link from 'next/link';
import { FiArrowLeft } from 'react-icons/fi';

import Container from '@/components/Container';
import { CtaPair } from '@/components/CtaButtons';
import FeatureMock from './FeatureMock';
import type { IFeatureDetail } from '@/types';
import type { IFeatureShowcase } from '@/data/featureShowcase';

export const inkBand: React.CSSProperties = {
    background:
        'radial-gradient(900px 500px at 75% 40%, rgba(48,79,255,0.32), transparent 70%), linear-gradient(rgba(169,176,214,0.06) 1px, transparent 1px) 0 0 / 32px 32px, linear-gradient(90deg, rgba(169,176,214,0.06) 1px, transparent 1px) 0 0 / 32px 32px, #0b1030',
};

/** A feature page opens on the promise and the feature doing its job, side by side. */
const FeatureHero: React.FC<{ feature: IFeatureDetail; showcase: IFeatureShowcase }> = ({ feature, showcase }) => (
    <section className="overflow-hidden pt-28 pb-20 text-white md:pt-36 md:pb-24" style={inkBand}>
        <Container>
            <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
                <div className="min-w-0">
                    <Link href="/features" className="inline-flex min-h-[44px] items-center gap-2 text-sm text-white/70 transition-colors hover:text-white">
                        <FiArrowLeft aria-hidden="true" /> All features
                    </Link>
                    <p className="mt-2 flex flex-wrap items-center gap-2.5">
                        <span className="font-heading text-sm font-bold uppercase tracking-[0.1em] text-primary">{showcase.name}</span>
                        <span className="rounded-full border border-white/20 px-2.5 py-0.5 text-xs font-semibold text-white/80">{showcase.plan}</span>
                    </p>
                    <h1 className="mt-4 text-white text-balance" style={{ fontSize: 'clamp(2rem, 2.6vw + 1rem, 3.25rem)' }}>{feature.title}</h1>
                    <p className="mt-5 text-lg leading-relaxed text-white/80">{feature.heroDescription}</p>
                    <CtaPair placement="feature_hero" tone="dark" className="mt-8" />
                </div>
                <FeatureMock mock={showcase.mock} label={showcase.name} className="min-w-0" />
            </div>
        </Container>
    </section>
);

export default FeatureHero;
