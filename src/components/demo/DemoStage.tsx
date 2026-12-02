'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

import './demo-stage.css';

// Example data only: the same fictional job as WorkflowProof and ActivityFeed.
const SCENES = [
    { id: 'quote', label: 'Quote accepted, job booked', detail: 'The customer accepts online. One tap turns it into a job on the schedule.' },
    { id: 'site', label: 'Engineer on site, even offline', detail: 'Devices are tested and ticked off on the phone, with or without signal.' },
    { id: 'cert', label: 'Certificate signed and sent', detail: 'The customer signs on the phone and the certificate is emailed before the van leaves.' },
    { id: 'paid', label: 'Invoice out, paid, in Xero', detail: 'The invoice goes the same day, and the follow-on work is already quoted.' },
] as const;

const SCENE_MS = 4200;
const PHASE_MS = 1300; // phases 0,1,2 inside a scene

const Check: React.FC<{ size?: number; color?: string }> = ({ size = 12, color = '#fff' }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 8.5l3 3 7-7" />
    </svg>
);

const DEVICES = [
    ['Smoke detector', 'Lounge'],
    ['Heat detector', 'Kitchen'],
    ['Call point', 'Corridor 2F'],
    ['Sounder', 'Corridor 2F'],
    ['Control panel', 'Reception'],
];

/**
 * Left: the demo agenda (clickable). Right: a phone running the matching step.
 * Plays while on screen, pauses on hover/focus, static under reduced motion.
 */
const DemoStage: React.FC<{ intro?: React.ReactNode }> = ({ intro }) => {
    const [scene, setScene] = useState(0);
    const [phase, setPhase] = useState(2);
    const [playing, setPlaying] = useState(false);
    const elapsed = useRef(0);
    const paused = useRef(false);
    const inView = useRef(false);
    const rootRef = useRef<HTMLDivElement>(null);

    const go = useCallback((i: number) => {
        elapsed.current = 0;
        setScene(i);
        setPhase(playing ? 0 : 2);
    }, [playing]);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        setPlaying(true);
        setPhase(0);
        const io = new IntersectionObserver(([e]) => { inView.current = e.isIntersecting; }, { threshold: 0.3 });
        if (rootRef.current) io.observe(rootRef.current);
        const TICK = 100;
        const t = window.setInterval(() => {
            if (!inView.current || paused.current || document.hidden) return;
            elapsed.current += TICK;
            if (elapsed.current >= SCENE_MS) {
                elapsed.current = 0;
                setScene((s) => (s + 1) % SCENES.length);
                setPhase(0);
                return;
            }
            setPhase(Math.min(2, Math.floor(elapsed.current / PHASE_MS)));
        }, TICK);
        return () => { window.clearInterval(t); io.disconnect(); };
    }, []);

    const on = (i: number) => clsx('ds-view', scene === i && 'ds-on');
    const at = (i: number, p: number) => scene === i && phase >= p;

    return (
        <div
            ref={rootRef}
            className="ds grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-0"
            onMouseEnter={() => { paused.current = true; }}
            onMouseLeave={() => { paused.current = false; }}
            onFocus={() => { paused.current = true; }}
            onBlur={() => { paused.current = false; }}
        >
            {/* intro: above the phone on mobile, top-left on desktop */}
            {intro && <div className="max-lg:order-1 lg:col-start-1 lg:row-start-1">{intro}</div>}

            {/* agenda: below the phone on mobile, under the intro on desktop */}
            <div className="max-lg:order-3 lg:col-start-1 lg:row-start-2">
                {!intro && <p className="mb-4 font-heading text-sm font-bold uppercase tracking-[0.1em] text-white/70">What we&apos;ll walk through</p>}
                <ol className="flex flex-col gap-2">
                    {SCENES.map((s, i) => (
                        <li key={s.id}>
                            <button
                                type="button"
                                onClick={() => go(i)}
                                aria-current={scene === i ? 'step' : undefined}
                                className={clsx(
                                    'w-full rounded-2xl px-4 py-3.5 text-left transition-all duration-300',
                                    scene === i ? 'bg-white/[0.09] ring-1 ring-white/15' : 'hover:bg-white/[0.05]',
                                )}
                            >
                                <span className="flex items-center gap-3">
                                    <span className={clsx(
                                        'flex h-7 w-7 flex-none items-center justify-center rounded-full font-mono text-xs font-bold transition-colors duration-300',
                                        scene === i ? 'bg-primary text-primary-foreground' : 'bg-white/10 text-white/80',
                                    )}>{i + 1}</span>
                                    <span className={clsx('font-heading text-[1.05rem] font-bold transition-colors', scene === i ? 'text-white' : 'text-white/75')}>{s.label}</span>
                                </span>
                                <span className={clsx(
                                    'grid transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
                                    scene === i ? 'mt-2 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                                )}>
                                    <span className="overflow-hidden pl-10 text-[0.95rem] leading-snug text-white/70">{s.detail}</span>
                                </span>
                                <span
                                    key={`${scene}-${i}`}
                                    className={clsx('ds-agenda-bar ml-10 mt-3 block', scene === i && playing && 'ds-run', scene === i && !playing && 'ds-full', scene !== i && 'opacity-0')}
                                    style={{ ['--ds-len' as string]: `${SCENE_MS}ms` }}
                                />
                            </button>
                        </li>
                    ))}
                    <li className="flex items-center gap-3 px-4 py-3 text-white/60">
                        <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full border border-dashed border-white/30 font-mono text-xs">?</span>
                        <span className="font-heading text-[1.05rem] font-bold">Then your questions, about your setup</span>
                    </li>
                </ol>
            </div>

            {/* phone */}
            <div className="relative mx-auto lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-28 max-lg:order-2" role="img" aria-label={`Example: ${SCENES[scene].label}`}>
                <div className="ds-phone" aria-hidden="true">
                    <div className="ds-screen">
                        <div className="ds-notch" />
                        <div className="ds-bar">
                            <span>{['Quotes', 'J-3088', 'Certificate', 'Invoices'][scene]}</span>
                            <small>{['10:42', '14:12', '14:41', '14:42'][scene]}</small>
                        </div>

                        {/* 1 quote → job */}
                        <section className={on(0)}>
                            <div className="ds-card">
                                <div className="flex items-start justify-between gap-2">
                                    <div>
                                        <p className="ds-mono text-[11px] ds-mut">Q-2417</p>
                                        <p className="text-[15px] font-bold">Harbour View Care Home</p>
                                    </div>
                                    <span className="ds-swap">
                                        <span className={clsx('ds-pill ds-amber', at(0, 1) && 'ds-hide')}>Sent</span>
                                        <span className={clsx('ds-pill ds-ok', !at(0, 1) && 'ds-hide')}><Check size={10} color="currentColor" /> Accepted</span>
                                    </span>
                                </div>
                                <div className="mt-2">
                                    <div className="ds-row"><span>Annual BS 5839-1 service</span><span className="ds-mono">£620.00</span></div>
                                    <div className="ds-row"><span>Smoke detector × 2</span><span className="ds-mono">£190.00</span></div>
                                    <div className="ds-row"><span>Labour</span><span className="ds-mono">£260.00</span></div>
                                    <div className="ds-row font-bold"><span>Total inc. VAT</span><span className="ds-mono">£1,284.00</span></div>
                                </div>
                            </div>
                            <div className={clsx('ds-pop ds-card text-[12px] ds-mut', !at(0, 1) && 'ds-hide')}>Accepted online by M. Okafor · 10:42</div>
                            <div className={clsx('ds-btn', at(0, 2) && 'ds-done')}>
                                {at(0, 2) ? <span className="flex items-center gap-1.5"><Check /> Job J-3088 booked · Thu</span> : 'Convert to job'}
                            </div>
                        </section>

                        {/* 2 on site */}
                        <section className={on(1)}>
                            <div className="flex items-center justify-between">
                                <p className="font-bold text-[15px]">Fire alarm service</p>
                                <span className="ds-pill ds-blue">Offline · saved</span>
                            </div>
                            <div className="ds-card">
                                {DEVICES.map(([d, loc], i) => (
                                    <div key={d} className="ds-row items-center">
                                        <span className="flex flex-col"><span className="font-semibold">{d}</span><span className="text-[11px] ds-mut">{loc}</span></span>
                                        <span className={clsx('ds-tick', scene === 1 && (phase > 0 || i < 2) && 'ds-yes')} style={{ transitionDelay: scene === 1 ? `${i * 180}ms` : '0ms' }}>
                                            <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transitionDelay: scene === 1 ? `${i * 180}ms` : '0ms' }}><path d="M3 8.5l3 3 7-7" /></svg>
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <div className="ds-card">
                                <div className="mb-2 flex justify-between text-[12px]"><span className="font-semibold">Devices tested</span><span className="ds-mono">{scene === 1 ? [12, 30, 38][phase] : 38}/38</span></div>
                                <div className="ds-progress"><i style={{ width: scene === 1 ? `${[32, 79, 100][phase]}%` : '100%' }} /></div>
                            </div>
                        </section>

                        {/* 3 certificate */}
                        <section className={on(2)}>
                            <div className="ds-card" style={{ padding: 0, overflow: 'hidden' }}>
                                <div className="px-3 py-2.5 text-white" style={{ background: '#0f1a2e' }}>
                                    <p className="text-[10px] uppercase tracking-wider opacity-80">BS 5839-1</p>
                                    <p className="text-[13px] font-bold leading-tight">Inspection &amp; servicing certificate</p>
                                </div>
                                <div className="px-3 py-2">
                                    <div className="ds-row"><span className="ds-mut">Premises</span><span className="font-semibold">Harbour View Care Home</span></div>
                                    <div className="ds-row"><span className="ds-mut">Devices tested</span><span className="font-semibold">38</span></div>
                                    <div className="ds-row"><span className="ds-mut">Result</span><span className="ds-pill ds-ok">Satisfactory</span></div>
                                    <div className="ds-row"><span className="ds-mut">Engineer</span><span className="font-semibold">Priya S.</span></div>
                                </div>
                                <div className="px-3 pb-3">
                                    <p className="text-[10.5px] ds-mut mb-1">Customer signature</p>
                                    <svg viewBox="0 0 220 56" className={clsx('ds-sign w-full h-14 rounded-lg bg-[#f4f7fa]', at(2, 0) && 'ds-drawn')} aria-hidden="true">
                                        <path d="M14 38c12-22 22-26 24-14s-6 20 2 12 14-24 20-14-4 18 6 10 12-16 18-8 2 10 12 4 16-12 26-6 10 6 22-4 18-6 30-2" fill="none" stroke="#141619" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                            <div className={clsx('ds-pop ds-btn ds-done', !at(2, 2) && 'ds-hide')}>
                                <span className="flex items-center gap-1.5"><Check /> Emailed to M. Okafor</span>
                            </div>
                        </section>

                        {/* 4 invoice */}
                        <section className={on(3)}>
                            <div className="ds-card">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="ds-mono text-[11px] ds-mut">INV-1042</p>
                                        <p className="text-[15px] font-bold">Harbour View Care Home</p>
                                    </div>
                                    <span className="ds-swap">
                                        <span className={clsx('ds-pill ds-blue', at(3, 1) && 'ds-hide')}>Sent</span>
                                        <span className={clsx('ds-pill ds-ok', !at(3, 1) && 'ds-hide')}><Check size={10} color="currentColor" /> Paid</span>
                                    </span>
                                </div>
                                <p className="ds-mono mt-3 text-[28px] font-bold tracking-tight">£1,284.00</p>
                                <p className="text-[12px] ds-mut">Due in 30 days · from job J-3088</p>
                                <div className={clsx('ds-pop mt-3 flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] font-semibold ds-ok', !at(3, 1) && 'ds-hide')}>
                                    <Check size={11} color="currentColor" /> Synced to Xero
                                </div>
                            </div>
                            <div className={clsx('ds-pop ds-card', !at(3, 2) && 'ds-hide')}>
                                <div className="flex items-center justify-between">
                                    <p className="font-bold">Remedial quote Q-2431</p>
                                    <span className="ds-pill ds-amber">Draft</span>
                                </div>
                                <p className="mt-1 text-[12px] ds-mut">2 detectors flagged on site · ready to send</p>
                            </div>
                        </section>
                    </div>
                </div>

                {/* office-side toast beside the phone */}
                <div
                    aria-hidden="true"
                    className={clsx(
                        'ds-float -left-10 bottom-24 hidden sm:flex transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
                        phase >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2',
                    )}
                >
                    <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-[#0280C4]"><Check /></span>
                    <span className="flex flex-col">
                        <span className="font-semibold">{['Schedule updated', 'Synced to the office', 'Certificate filed', 'Payment received'][scene]}</span>
                        <span className="text-[11px] text-[#5b6472]">Office · app.opscel.com</span>
                    </span>
                </div>
                <p className="mt-4 text-center text-xs text-white/50">Example data</p>
            </div>
        </div>
    );
};

export default DemoStage;
