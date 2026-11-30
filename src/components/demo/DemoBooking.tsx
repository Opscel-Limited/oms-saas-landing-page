'use client';

import React, { useState } from 'react';
import clsx from 'clsx';

import { ctaLinks } from '@/data/cta';
import { trackEvent } from '@/lib/track';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

/**
 * The Google appointment scheduler, embedded on our page. It loads only when
 * the visitor asks for times (Google's page sets its own cookies, so nothing
 * from Google loads before that click), behind a preview of the calendar.
 */
const DemoBooking: React.FC = () => {
    const [open, setOpen] = useState(false);
    const [loaded, setLoaded] = useState(false);

    const show = () => {
        setOpen(true);
        trackEvent('demo_scheduler_open', { page: window.location.pathname });
    };

    return (
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
            {!open || !loaded ? (
                <div className={clsx('p-6 sm:p-8 transition-opacity duration-300', open && 'opacity-60')}>
                    <div className="flex items-center justify-between">
                        <p className="font-heading text-xl font-bold text-foreground">Pick a time</p>
                        <span className="rounded-full bg-muted px-3 py-1 text-sm font-semibold text-foreground/80">15 minutes</span>
                    </div>
                    {/* preview of the scheduler: shape only, no real availability */}
                    <div className="mt-6 grid grid-cols-5 gap-2" aria-hidden="true">
                        {DAYS.map((d, i) => (
                            <div key={d} className={clsx('flex flex-col items-center gap-1 rounded-xl py-3', i === 1 ? 'bg-foreground text-background' : 'bg-muted text-foreground')}>
                                <span className="text-xs font-semibold">{d}</span>
                                <span className={clsx('h-4 w-6 rounded', i === 1 ? 'bg-white/30' : 'bg-foreground/10')} />
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-2" aria-hidden="true">
                        {Array.from({ length: 6 }, (_, i) => (
                            <div key={i} className="h-11 rounded-xl border border-border bg-[linear-gradient(90deg,var(--muted),#fff,var(--muted))] bg-[length:200%_100%] motion-safe:animate-[ds-shimmer_1.6s_linear_infinite]" style={{ animationDelay: `${i * 90}ms` }} />
                        ))}
                    </div>
                    <button
                        type="button"
                        onClick={show}
                        disabled={open}
                        className="group mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary font-heading text-base font-bold text-primary-foreground transition-all duration-mechanical ease-mechanical hover:bg-primary-accent disabled:cursor-wait"
                    >
                        {open ? (
                            <>
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" aria-hidden="true" />
                                Loading available times…
                            </>
                        ) : 'Show available times'}
                    </button>
                    <p className="mt-3 text-center text-sm text-foreground/70">
                        Times load from Google Calendar.{' '}
                        <a href={ctaLinks.demoSchedulerDirect} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">
                            Open it in a new tab
                        </a>
                    </p>
                </div>
            ) : null}
            {open && (
                <iframe
                    src={ctaLinks.demoScheduler}
                    title="Book a 15-minute Opscel demo"
                    onLoad={() => setLoaded(true)}
                    className={clsx('w-full border-0 transition-opacity duration-500', loaded ? 'h-[720px] opacity-100' : 'absolute inset-0 h-full opacity-0')}
                />
            )}
        </div>
    );
};

export default DemoBooking;
