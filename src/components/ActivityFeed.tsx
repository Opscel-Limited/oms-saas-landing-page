'use client';

import React, { useEffect, useState } from 'react';
import clsx from 'clsx';

// Example data only: the same fictional job WorkflowProof follows
// (Harbour View Care Home, J-3088, Priya S.).
export type Tone = 'blue' | 'green' | 'amber';
export interface IFeedEvent { title: string; meta: string; time: string; tone: Tone }
const EVENTS: IFeedEvent[] = [
    { title: 'Quote Q-2417 accepted online', meta: 'Harbour View Care Home · £1,284.00', time: '10:42', tone: 'green' },
    { title: 'Job J-3088 scheduled', meta: 'Priya S. · Thu 13:00', time: '10:43', tone: 'blue' },
    { title: '38 devices tested on site', meta: 'BS 5839-1 annual service', time: '14:12', tone: 'blue' },
    { title: 'Certificate signed and emailed', meta: 'Customer signed on the phone', time: '14:41', tone: 'green' },
    { title: 'Invoice INV-1042 sent', meta: '£1,284.00 · posted to Xero', time: '14:42', tone: 'blue' },
    { title: 'Remedial quote Q-2431 drafted', meta: '2 detectors flagged on site', time: '14:45', tone: 'amber' },
    { title: 'Invoice INV-1042 paid', meta: '£1,284.00 received', time: '16:05', tone: 'green' },
];
const VISIBLE = 4;
const EVERY = 2400;

const dot: Record<Tone, string> = {
    blue: 'bg-[#0280C4]',
    green: 'bg-success',
    amber: 'bg-warning',
};

const Icon: React.FC<{ tone: Tone }> = ({ tone }) => (
    <span className={clsx('flex h-9 w-9 flex-none items-center justify-center rounded-[10px] text-white', dot[tone])} aria-hidden="true">
        {tone === 'green' ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8.5l3 3 7-7" /></svg>
        ) : tone === 'amber' ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M8 4v5M8 11.5v.5" /></svg>
        ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="10" height="10" rx="2" /><path d="M6 8h4" /></svg>
        )}
    </span>
);

/**
 * A phone-notification style stream of one job moving through Opscel. The newest
 * event slides in on top; older ones step back. Static under reduced motion.
 */
const ActivityFeed: React.FC<{ className?: string; events?: IFeedEvent[] }> = ({ className, events = EVENTS }) => {
    const [head, setHead] = useState(VISIBLE - 1);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let inView = false;
        const el = document.getElementById('activity-feed');
        const io = el ? new IntersectionObserver(([e]) => { inView = e.isIntersecting; }) : null;
        if (el && io) io.observe(el);
        const t = window.setInterval(() => {
            if (inView && !document.hidden) setHead((h) => h + 1);
        }, EVERY);
        return () => { window.clearInterval(t); io?.disconnect(); };
    }, []);

    const items = Array.from({ length: VISIBLE }, (_, i) => {
        const n = head - i;
        return { n, ...events[((n % events.length) + events.length) % events.length] };
    });

    return (
        <div id="activity-feed" className={clsx('relative', className)} aria-label="Example: one job moving through Opscel" role="img">
            <div className="flex flex-col gap-2.5" aria-hidden="true">
                {items.map((it, i) => (
                    <div
                        key={it.n}
                        className={clsx(
                            'flex items-center gap-3 rounded-2xl bg-white/[0.97] px-3.5 py-3 text-left text-[#141619] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.8)]',
                            'transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
                            i === 0 && 'motion-safe:animate-[feed-in_0.55s_cubic-bezier(0.2,0.8,0.2,1)]',
                        )}
                        style={{ opacity: [1, 0.85, 0.62, 0.4][i], transform: `scale(${1 - i * 0.035})`, transformOrigin: 'top center' }}
                    >
                        <Icon tone={it.tone} />
                        <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-3">
                                <span className="truncate text-[0.95rem] font-semibold leading-tight">{it.title}</span>
                                <span className="flex-none font-mono text-[0.72rem] text-[#6b7280]">{it.time}</span>
                            </div>
                            <span className="block truncate text-[0.82rem] text-[#4b5563]">{it.meta}</span>
                        </div>
                    </div>
                ))}
            </div>
            <p className="mt-3 text-center text-xs text-white/50">Example data</p>
        </div>
    );
};

export default ActivityFeed;
