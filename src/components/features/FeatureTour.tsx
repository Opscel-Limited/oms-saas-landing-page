'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { FiArrowRight } from 'react-icons/fi';

import FeatureMock from './FeatureMock';
import { featureShowcase, tourStops } from '@/data/featureShowcase';
import { trackEvent } from '@/lib/track';

/** /features: one job, six stops. Pick a stop and the screen shows it happening. */
const FeatureTour: React.FC = () => {
    const [active, setActive] = useState(0);
    const tabs = useRef<(HTMLButtonElement | null)[]>([]);
    const stop = tourStops[active];
    const showcase = featureShowcase[stop.slug];

    const pick = (i: number, focus = false) => {
        setActive(i);
        if (focus) tabs.current[i]?.focus();
        trackEvent('feature_tour', { feature: tourStops[i].slug });
    };
    const onKey = (e: React.KeyboardEvent) => {
        const n = tourStops.length;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); pick((active + 1) % n, true); }
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); pick((active - 1 + n) % n, true); }
    };

    return (
        <div className="grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-14">
            <div role="tablist" aria-label="Follow one job through Opscel" aria-orientation="vertical" onKeyDown={onKey} className="-mx-5 flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
                {tourStops.map((t, i) => {
                    const on = i === active;
                    return (
                        <button
                            key={t.slug}
                            ref={(el) => { tabs.current[i] = el; }}
                            type="button"
                            role="tab"
                            id={`tour-tab-${t.slug}`}
                            aria-selected={on}
                            aria-controls="tour-panel"
                            tabIndex={on ? 0 : -1}
                            onClick={() => pick(i)}
                            className={clsx(
                                'flex-none snap-start rounded-2xl px-4 py-3 text-left transition-all duration-300 lg:px-5 lg:py-3.5',
                                on ? 'bg-white/10 ring-1 ring-white/20' : 'hover:bg-white/5',
                            )}
                        >
                            <span className="flex items-center gap-3">
                                <span className={clsx('flex h-7 w-7 flex-none items-center justify-center rounded-full font-mono text-xs font-bold transition-colors duration-300', on ? 'bg-primary text-primary-foreground' : 'bg-white/10 text-white/80')}>{i + 1}</span>
                                <span className={clsx('whitespace-nowrap font-heading text-[1.05rem] font-bold', on ? 'text-white' : 'text-white/75')}>{featureShowcase[t.slug].name}</span>
                            </span>
                            <span className="mt-1 hidden pl-10 text-[0.92rem] leading-snug text-white/65 lg:block">{t.line}</span>
                        </button>
                    );
                })}
            </div>

            <div role="tabpanel" id="tour-panel" aria-labelledby={`tour-tab-${stop.slug}`} className="min-w-0">
                <p className="mb-5 text-white/80 lg:hidden">{stop.line}</p>
                <FeatureMock key={stop.slug} mock={showcase.mock} label={showcase.name} />
                <Link href={`/features/${stop.slug}`} className="group mt-10 inline-flex min-h-[44px] items-center gap-2 font-semibold text-primary">
                    More on {showcase.name.toLowerCase()}
                    <FiArrowRight aria-hidden="true" className="transition-transform duration-mechanical group-hover:translate-x-0.5" />
                </Link>
            </div>
        </div>
    );
};

export default FeatureTour;
