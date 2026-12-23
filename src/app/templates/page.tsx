import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

import Container from '@/components/Container';
import CTA from '@/components/CTA';
import PageHero from '@/components/PageHero';
import { templates } from '@/data/templates';
import { pageTitle } from '@/lib/pageTitle';

export const metadata: Metadata = {
    alternates: { canonical: '/templates' },
    title: pageTitle('Free Fire Safety Certificate Templates (PDF)'),
    description: 'Free fillable PDF certificate templates for UK fire safety contractors: fire alarm servicing and smoke control (AOV). Download without giving an email.',
};

const TemplatesPage: React.FC = () => (
    <>
        <PageHero
            title="Free certificate templates"
            description="Fillable PDFs for UK fire safety contractors. Download them, use them, no email needed."
        />
        <Container className="py-16 md:py-20">
            <ul className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
                {templates.map((t) => (
                    <li key={t.slug}>
                        <Link href={`/templates/${t.slug}`} className="group flex h-full flex-col gap-2 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/30">
                            <span className="text-sm text-foreground/70">{t.standard}</span>
                            <h2 className="font-heading text-xl font-bold text-foreground group-hover:text-secondary">{t.name}</h2>
                            <span className="mt-auto inline-flex items-center gap-2 pt-3 font-semibold text-secondary">
                                Open the template <FiArrowRight aria-hidden="true" />
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </Container>
        <Container><CTA /></Container>
    </>
);

export default TemplatesPage;
