import React from 'react';
import Image from 'next/image';
import clsx from 'clsx';

import { customersWithLogos, MIN_LOGOS } from '@/data/customers';

// Same visual weight for every logo: height comes from a target area, so a
// tall mark and a wide wordmark read equally big. Clamped to stay tidy.
const SIZE = {
    dark: { area: 4200, min: 36, max: 60 },
    light: { area: 1900, min: 24, max: 40 },
};
const heightFor = (w: number, h: number, t: 'dark' | 'light') => {
    const { area, min, max } = SIZE[t];
    return Math.round(Math.min(max, Math.max(min, Math.sqrt(area / (w / h)))));
};

/**
 * "Trusted by" strip: customer logos as one flat colour on a quiet band.
 * `dark` is the full-width homepage band; `light` is a compact row for
 * /demo. Renders nothing until MIN_LOGOS customers have logos.
 */
const CustomerLogos: React.FC<{ tone?: 'dark' | 'light'; title?: string; className?: string }> = ({
    tone = 'dark', title = 'Trusted by UK fire safety contractors', className,
}) => {
    if (customersWithLogos.length < MIN_LOGOS) return null;
    const dark = tone === 'dark';

    return (
        <section aria-label={title} className={clsx(dark ? 'bg-[#121212] py-12 md:py-14' : 'py-2', className)}>
            <div className={clsx(dark && 'mx-auto max-w-7xl px-5')}>
                <div className="flex items-center gap-5">
                    <span className={clsx('hidden h-px flex-1 sm:block', dark ? 'bg-gradient-to-r from-transparent to-white/25' : 'bg-gradient-to-r from-transparent to-border')} aria-hidden="true" />
                    <h2 className={clsx('text-center font-heading font-bold uppercase sm:whitespace-nowrap', dark ? 'text-xs tracking-[0.16em] text-white/85 sm:text-sm sm:tracking-[0.22em] md:text-base' : 'text-xs tracking-[0.18em] text-foreground/60')}>
                        {title}
                    </h2>
                    <span className={clsx('hidden h-px flex-1 sm:block', dark ? 'bg-gradient-to-l from-transparent to-white/25' : 'bg-gradient-to-l from-transparent to-border')} aria-hidden="true" />
                </div>
                <ul className={clsx('flex flex-wrap items-center justify-center', dark ? 'mt-10 gap-x-14 gap-y-8 md:gap-x-20' : 'mt-5 gap-x-8 gap-y-4')}>
                    {customersWithLogos.map((c) => {
                        const t = dark ? 'dark' : 'light';
                        const h = heightFor(c.w, c.h, t) * (c.label ? 0.7 : 1);
                        return (
                            <li key={c.name} className={clsx('flex items-center gap-2.5 transition-opacity duration-300 hover:opacity-100', dark ? 'opacity-70' : 'opacity-75')}>
                                <Image
                                    src={`${c.logo}-${dark ? 'white' : 'grey'}.webp`}
                                    alt={c.label ? '' : c.name}
                                    width={c.w}
                                    height={c.h}
                                    style={{ height: h, width: Math.round((h * c.w) / c.h) }}
                                    className="object-contain"
                                />
                                {c.label && (
                                    <span className={clsx('whitespace-nowrap font-heading font-bold uppercase tracking-[0.14em]', dark ? 'text-sm text-white' : 'text-[0.7rem] text-[#5a5a5a]')}>
                                        {c.label}
                                    </span>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
};

export default CustomerLogos;
