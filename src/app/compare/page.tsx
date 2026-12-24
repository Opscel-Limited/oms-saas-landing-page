import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

import Container from '@/components/Container';
import CTA from '@/components/CTA';
import PageHero from '@/components/PageHero';
import { comparisons } from '@/data/comparisons';
import { tiers } from '@/data/pricing';
import { pageTitle } from '@/lib/pageTitle';

export const metadata: Metadata = {
    alternates: { canonical: '/compare' },
    title: pageTitle('Compare Job Software for Fire and Electrical'),
    description: 'Honest comparisons of Opscel with FireCert, Joblogic and Commusoft for UK fire and electrical contractors, with prices, sources and when to pick them instead.',
};

const questions = [
    ['What is the total for my whole team?', 'Count the office as well as the engineers, and ask about VAT and set-up fees.'],
    ['How long am I signing up for?', 'Some plans are monthly and some run for a year or more.'],
    ['Are my certificates ready to use?', 'Ask to see the exact ones you issue, on the current edition of the standard.'],
    ['Can I get my data out?', 'Ask to see an export before you sign.'],
];

const CompareIndexPage: React.FC = () => (
    <>
        <PageHero
            title="How Opscel compares"
            description="Three systems UK fire and electrical contractors often look at, and when each one is the better choice."
        />
        <Container className="py-16 md:py-20">
            <ul className="grid gap-5 md:grid-cols-3">
                {comparisons.map((c) => (
                    <li key={c.slug}>
                        <Link href={`/compare/${c.slug}`} className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/30 md:p-8">
                            <h2 className="font-heading text-2xl font-bold text-foreground group-hover:text-secondary">Opscel or {c.name}</h2>
                            <p className="mt-3 leading-relaxed text-foreground/80">{c.summary}</p>
                            <p className="mb-6 mt-4 text-foreground/80"><span className="block text-sm font-semibold text-foreground/70">{c.name} price</span>{c.priceFrom}</p>
                            <span className="mt-auto inline-flex items-center gap-2 font-semibold text-secondary">
                                Read the comparison <FiArrowRight aria-hidden="true" />
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
            <p className="mt-6 text-foreground/80">Opscel starts at £{tiers[0].priceGBP} a month plus VAT for 1 user, with every certificate type included.</p>
        </Container>
        <section className="bg-hero-background py-16 md:py-24">
            <Container>
                <h2 className="text-foreground">Four things to ask any supplier</h2>
                <ol className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                    {questions.map(([q, why]) => (
                        <li key={q}>
                            <h3 className="font-heading text-xl font-bold text-foreground">{q}</h3>
                            <p className="mt-2 leading-relaxed text-foreground/80">{why}</p>
                        </li>
                    ))}
                </ol>
            </Container>
        </section>
        <Container className="pt-16"><CTA /></Container>
    </>
);

export default CompareIndexPage;
