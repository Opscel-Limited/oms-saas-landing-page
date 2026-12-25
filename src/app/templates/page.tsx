import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

import Container from '@/components/Container';
import CTA from '@/components/CTA';
import PageHero from '@/components/PageHero';
import { previewOf, templates } from '@/data/templates';
import { pageTitle } from '@/lib/pageTitle';

export const metadata: Metadata = {
    alternates: { canonical: '/templates' },
    title: pageTitle('Free Fire Safety and EICR Templates (PDF)'),
    description: 'Free fillable PDF templates for UK fire safety and electrical contractors: fire alarms, emergency lighting, smoke control (AOV), EICRs and PAT testing. No email needed.',
};

const TemplatesPage: React.FC = () => (
    <>
        <PageHero
            title="Free certificate templates"
            description="Fillable PDFs for UK fire safety and electrical contractors. Download them, use them, no email needed."
        />
        <Container className="py-16 md:py-20">
            <ul className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
                {templates.map((t) => (
                    <li key={t.slug}>
                        <Link href={`/templates/${t.slug}`} className="group flex h-full flex-col gap-2 overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/30">
                            <span className="-mx-6 -mt-6 mb-3 block h-48 overflow-hidden border-b border-border bg-hero-background px-10 pt-6">
                                <Image src={previewOf(t)} alt="" width={720} height={1018} sizes="(min-width: 640px) 360px, 90vw" className="h-auto w-full rounded-t-lg shadow-md transition-transform duration-300 motion-safe:group-hover:-translate-y-1.5" />
                            </span>
                            <span className="text-sm text-foreground/70">{t.standard}</span>
                            <h2 className="font-heading text-xl font-bold text-foreground group-hover:text-secondary">{t.name}</h2>
                            <span className="mt-auto inline-flex items-center gap-2 pt-3 font-semibold text-secondary">
                                Open the template <FiArrowRight aria-hidden="true" />
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
            <Link href="/tools/fire-alarm-false-alarm-rate-calculator" className="group mx-auto mt-5 flex max-w-4xl flex-col gap-2 rounded-2xl border border-border bg-hero-background p-6 transition-colors hover:border-foreground/30">
                <span className="text-sm text-foreground/70">Free tool · BS 5839-1:2025</span>
                <h2 className="font-heading text-xl font-bold text-foreground group-hover:text-secondary">Fire alarm false alarm rate calculator</h2>
                <span className="inline-flex items-center gap-2 font-semibold text-secondary">Work out the rate <FiArrowRight aria-hidden="true" /></span>
            </Link>
        </Container>
        <Container><CTA /></Container>
    </>
);

export default TemplatesPage;
