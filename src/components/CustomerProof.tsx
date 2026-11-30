import React from 'react';
import Image from 'next/image';

import Container from '@/components/Container';
import { testimonials } from '@/data/testimonials';

const initials = (name: string) => name.split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase();

/**
 * "From contractors using Opscel": named quotes, right after the product proof.
 * Renders nothing until src/data/testimonials.ts has a real entry.
 */
const CustomerProof: React.FC = () => {
    if (testimonials.length === 0) return null;

    return (
        <section id="testimonials" aria-labelledby="proof-heading" className="bg-hero-background py-16 md:py-20">
            <Container>
                <div className="mb-10 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                    <h2 id="proof-heading" className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
                        From contractors using Opscel
                    </h2>
                </div>
                <div className={`grid gap-5 ${testimonials.length >= 3 ? 'lg:grid-cols-3' : testimonials.length === 2 ? 'md:grid-cols-2' : 'max-w-3xl'}`}>
                    {testimonials.map((t) => (
                        <figure key={t.name} className="flex flex-col justify-between gap-8 rounded-2xl bg-card p-7 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.4)] transition-transform duration-300 hover:-translate-y-1">
                            <blockquote className="text-lg md:text-xl leading-relaxed text-foreground">
                                <span aria-hidden="true" className="mb-2 block font-heading text-5xl leading-none text-primary-accent">&ldquo;</span>
                                {t.message}
                            </blockquote>
                            <figcaption className="flex items-center gap-3.5">
                                {t.avatar ? (
                                    <Image src={t.avatar} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
                                ) : (
                                    <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-heading font-bold text-primary-foreground">{initials(t.name)}</span>
                                )}
                                <span className="flex flex-col">
                                    <span className="font-semibold text-foreground">{t.name}</span>
                                    <span className="text-sm text-foreground/70">{t.role}, {t.company}</span>
                                    {t.accreditation && <span className="mt-1 w-fit rounded-full border border-border px-2 py-0.5 text-xs font-semibold text-foreground/80">{t.accreditation}</span>}
                                </span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default CustomerProof;
