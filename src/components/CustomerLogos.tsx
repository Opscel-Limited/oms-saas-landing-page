import React from 'react';
import Image from 'next/image';
import clsx from 'clsx';

import { customersWithLogos, MIN_LOGOS } from '@/data/customers';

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
                    <span className={clsx('h-px flex-1', dark ? 'bg-gradient-to-r from-transparent to-white/25' : 'bg-gradient-to-r from-transparent to-border')} aria-hidden="true" />
                    <h2 className={clsx('whitespace-nowrap font-heading font-bold uppercase', dark ? 'text-sm tracking-[0.22em] text-white/85 md:text-base' : 'text-xs tracking-[0.18em] text-foreground/60')}>
                        {title}
                    </h2>
                    <span className={clsx('h-px flex-1', dark ? 'bg-gradient-to-l from-transparent to-white/25' : 'bg-gradient-to-l from-transparent to-border')} aria-hidden="true" />
                </div>
                <ul className={clsx('flex flex-wrap items-center justify-center', dark ? 'mt-10 gap-x-14 gap-y-8 md:gap-x-20' : 'mt-5 gap-x-8 gap-y-4')}>
                    {customersWithLogos.map((c) => (
                        <li key={c.name}>
                            <Image
                                src={`${c.logo}-${dark ? 'white' : 'grey'}.webp`}
                                alt={c.name}
                                width={180}
                                height={60}
                                className={clsx('w-auto object-contain transition-opacity duration-300', dark ? 'h-10 opacity-60 hover:opacity-100 md:h-12' : 'h-7 opacity-70 hover:opacity-100')}
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default CustomerLogos;
