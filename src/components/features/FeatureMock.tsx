'use client';

import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

import type { IFeatureMock, MockTone } from '@/data/featureShowcase';

// Device screens use the PRODUCT's colours, like WorkflowProof.
const TONE: Record<MockTone, string> = {
    ok: 'bg-[#dcf5e4] text-[#0e6b31]',
    warn: 'bg-[#fef3dc] text-[#8a5a00]',
    info: 'bg-[#e1f1fa] text-[#035e90]',
};
const STEP_MS = 850;
const HOLD_STEPS = 5; // finished state stays up this many steps before replaying

/**
 * One feature doing its job: rows complete one by one, the status flips and a
 * notification lands, then it replays. The finished state is what the server
 * renders and what reduced-motion visitors see. Plays only while on screen.
 */
const FeatureMock: React.FC<{ mock: IFeatureMock; label: string; className?: string }> = ({ mock, label, className }) => {
    const last = mock.rows.length + 1; // rows, then the pill + toast
    const [step, setStep] = useState(last);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let inView = false;
        let n = 0;
        const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; }, { threshold: 0.3 });
        io.observe(el);
        setStep(0);
        const t = window.setInterval(() => {
            if (!inView || document.hidden) return;
            n = (n + 1) % (last + HOLD_STEPS);
            setStep(Math.min(n, last));
        }, STEP_MS);
        return () => { window.clearInterval(t); io.disconnect(); };
    }, [mock, last]);

    const finished = step >= last;

    return (
        <div ref={ref} role="img" aria-label={`Example of ${label} in Opscel: ${mock.heading}, ${mock.pill[1]}`} className={clsx('relative leading-tight', className)}>
            <div aria-hidden="true" className="overflow-hidden rounded-2xl bg-white text-left text-[#141619] shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_40px_90px_-30px_rgba(0,0,0,0.8),0_18px_50px_-20px_rgba(48,79,255,0.5)]">
                <div className="flex h-9 items-center gap-1.5 border-b border-[#e3e8ee] bg-[#edf1f5] px-3.5">
                    <i className="h-2.5 w-2.5 rounded-full bg-[#d5dbe1]" /><i className="h-2.5 w-2.5 rounded-full bg-[#d5dbe1]" /><i className="h-2.5 w-2.5 rounded-full bg-[#d5dbe1]" />
                    <span className="ml-3 truncate rounded-md border border-[#e3e8ee] bg-white px-2.5 py-0.5 font-mono text-[0.7rem] text-[#5b6472]">app.opscel.com/{mock.path}</span>
                </div>
                <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                            <p className="truncate font-mono text-[0.7rem] text-[#5b6472]">{mock.crumb}</p>
                            <p className="mt-0.5 font-heading text-lg font-extrabold leading-tight sm:text-xl">{mock.heading}</p>
                        </div>
                        <span className={clsx('flex-none whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold transition-colors duration-500', finished ? TONE.ok : TONE.warn)}>
                            {finished ? mock.pill[1] : mock.pill[0]}
                        </span>
                    </div>
                    <ul className="mt-4 rounded-xl border border-[#e3e8ee]">
                        {mock.rows.map((r, i) => {
                            const done = step > i;
                            return (
                                <li key={r.label} className="flex min-h-[52px] items-center gap-3 border-b border-[#eef1f4] px-3.5 py-2.5 last:border-0">
                                    <span className={clsx('flex h-5 w-5 flex-none items-center justify-center rounded-full border-2 transition-all duration-300', done ? 'border-[#0280c4] bg-[#0280c4]' : 'border-[#d5dbe1]')}>
                                        <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" className={clsx('transition-opacity duration-300', done ? 'opacity-100' : 'opacity-0')}><path d="M3 8.5l3 3 7-7" /></svg>
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block truncate text-[0.9rem] font-semibold leading-tight">{r.label}</span>
                                        <span className="block truncate text-[0.78rem] text-[#5b6472]">{r.detail}</span>
                                    </span>
                                    <span className={clsx('flex-none whitespace-nowrap rounded-full px-2.5 py-1 text-[0.72rem] font-bold tabular-nums transition-all duration-300', TONE[r.tone], done ? 'opacity-100' : 'translate-y-1 opacity-0')}>
                                        {r.status}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                    <p className="mt-3 h-8 text-[0.7rem] text-[#5b6472]">Example data</p>
                </div>
            </div>
            <div
                aria-hidden="true"
                className={clsx(
                    'absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-left text-[#141619] shadow-[0_24px_50px_-18px_rgba(0,0,0,0.65)] ring-1 ring-black/5 transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] sm:right-6',
                    finished ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
                )}
            >
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-[10px] bg-success text-white">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8.5l3 3 7-7" /></svg>
                </span>
                <span className="flex flex-col">
                    <span className="text-[0.92rem] font-semibold leading-tight">{mock.toast.title}</span>
                    <span className="text-[0.78rem] text-[#5b6472]">{mock.toast.meta}</span>
                </span>
            </div>
        </div>
    );
};

export default FeatureMock;
