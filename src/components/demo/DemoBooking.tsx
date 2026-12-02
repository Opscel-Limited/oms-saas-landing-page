'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { FiCalendar, FiClock, FiExternalLink } from 'react-icons/fi';

import { ctaLinks } from '@/data/cta';
import { trackEvent } from '@/lib/track';

const SLOW_MS = 8000;

/**
 * The Google appointment scheduler, embedded on our page. Google's page sets
 * its own cookies, so it loads only when the visitor asks to book: the
 * "Show available times" button, or arriving at /demo#book (the page's
 * "Pick a time" button and any shared link to it).
 */
const DemoBooking: React.FC = () => {
    const [open, setOpen] = useState(false);
    const [loaded, setLoaded] = useState(false);
    const [slow, setSlow] = useState(false);

    const opened = useRef(false);

    const show = useCallback((via: string) => {
        if (opened.current) return;
        opened.current = true;
        setOpen(true);
        trackEvent('demo_scheduler_open', { page: window.location.pathname, via });
    }, []);

    // "Pick a time" links to #book: treat arriving there as the request to book.
    useEffect(() => {
        const check = () => { if (window.location.hash === '#book') show('book_link'); };
        check();
        window.addEventListener('hashchange', check);
        return () => window.removeEventListener('hashchange', check);
    }, [show]);

    // If Google is slow (or blocked by an extension), offer the new-tab route.
    useEffect(() => {
        if (!open || loaded) return;
        const t = window.setTimeout(() => setSlow(true), SLOW_MS);
        return () => window.clearTimeout(t);
    }, [open, loaded]);

    return (
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
            {!open && (
                <div className="flex flex-col items-center px-6 py-12 text-center sm:px-10">
                    <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground" aria-hidden="true">
                        <FiCalendar size={28} />
                    </span>
                    <p className="mt-5 font-heading text-2xl font-bold text-foreground">Pick a time that suits you</p>
                    <p className="mt-2 flex items-center gap-1.5 text-foreground/70"><FiClock aria-hidden="true" /> 15 minutes</p>
                    <button
                        type="button"
                        onClick={() => show('button')}
                        className="mt-8 inline-flex h-12 w-full max-w-sm items-center justify-center gap-2 rounded-full bg-primary font-heading text-base font-bold text-primary-foreground transition-all duration-mechanical ease-mechanical hover:bg-primary-accent"
                    >
                        Show available times
                    </button>
                    <p className="mt-3 text-sm text-foreground/70">
                        Times load from Google Calendar.{' '}
                        <a href={ctaLinks.demoSchedulerDirect} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">
                            Open it in a new tab
                        </a>
                    </p>
                </div>
            )}

            {open && !loaded && (
                <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 px-6 text-center" role="status">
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

            {open && (
                <iframe
                    src={ctaLinks.demoScheduler}
                    title="Book a 15-minute Opscel demo"
                    onLoad={() => setLoaded(true)}
                    className={clsx('w-full border-0 transition-opacity duration-500', loaded ? 'h-[720px] opacity-100' : 'absolute inset-0 h-full opacity-0 pointer-events-none')}
                />
            )}
        </div>
    );
};

export default DemoBooking;
