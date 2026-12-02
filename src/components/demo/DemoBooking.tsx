'use client';

import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import { FiExternalLink } from 'react-icons/fi';

import { ctaLinks } from '@/data/cta';

const SLOW_MS = 8000;

/**
 * The Google appointment scheduler, embedded and loading straight away: every
 * route to /demo is a "Book a demo" click, so the visitor has already asked
 * for it. A loading state covers Google's load; if it's slow (or blocked by
 * an extension) we offer the calendar in a new tab.
 */
const DemoBooking: React.FC = () => {
    const [loaded, setLoaded] = useState(false);
    const [slow, setSlow] = useState(false);
    // Attach the iframe only after hydration: one rendered on the server can
    // finish loading before React listens, so onLoad would never fire and the
    // spinner would never clear.
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    useEffect(() => {
        if (loaded) return;
        const t = window.setTimeout(() => setSlow(true), SLOW_MS);
        return () => window.clearTimeout(t);
    }, [loaded]);

    return (
        <div className="relative min-h-[640px] overflow-hidden rounded-3xl border border-border bg-card shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
            {!loaded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center" role="status">
                    <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-foreground/15 border-t-foreground" aria-hidden="true" />
                    <p className="font-heading text-lg font-bold text-foreground">Loading available times…</p>
                    <p className={clsx('max-w-xs text-sm text-foreground/70 transition-opacity duration-300', slow ? 'opacity-100' : 'opacity-0')} aria-hidden={!slow}>
                        Taking a while?{' '}
                        <a href={ctaLinks.demoSchedulerDirect} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-foreground underline underline-offset-2">
                            Open the calendar in a new tab <FiExternalLink aria-hidden="true" />
                        </a>
                    </p>
                </div>
            )}
            {mounted && (
                <iframe
                    src={ctaLinks.demoScheduler}
                    title="Book a 15-minute Opscel demo"
                    onLoad={() => setLoaded(true)}
                    className={clsx('block h-[720px] w-full border-0 transition-opacity duration-500', loaded ? 'opacity-100' : 'opacity-0')}
                />
            )}
        </div>
    );
};

export default DemoBooking;
