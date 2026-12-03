'use client';

import React, { useEffect, useId, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import { HiOutlineFire, HiOutlineBolt } from 'react-icons/hi2';
import { FiArrowLeft, FiPlay } from 'react-icons/fi';

import { SECTORS, videoFor, type Sector } from '@/data/demoVideos';
import { trackEvent } from '@/lib/track';

type Step = 'poster' | 'sector' | 'email' | 'playing';

const STORE = 'opscel-demo-video';
const SECTOR_ICON: Record<Sector, React.ReactNode> = {
    fire: <HiOutlineFire size={26} aria-hidden="true" />,
    electrical: <HiOutlineBolt size={26} aria-hidden="true" />,
};

/**
 * "Watch Opscel in 2 minutes": the poster, then the visitor picks their sector
 * and gives an email, then the video plays (youtube-nocookie, nothing from
 * Google before that). The lead goes to /api/lead; the video plays even if
 * that fails. A returning visitor who already unlocked it goes straight to play.
 */
const DemoVideoGate: React.FC<{ placement: string; className?: string }> = ({ placement, className }) => {
    const [step, setStep] = useState<Step>('poster');
    const [sector, setSector] = useState<Sector>('fire');
    const [email, setEmail] = useState('');
    const [unlocked, setUnlocked] = useState(false);
    const [sending, setSending] = useState(false);
    const emailId = useId();

    useEffect(() => {
        try {
            const saved = window.localStorage.getItem(STORE) as Sector | null;
            if (saved && SECTORS[saved]) { setSector(saved); setUnlocked(true); }
        } catch { /* storage blocked: ask again */ }
    }, []);

    const video = videoFor(sector);
    const usingFallback = !SECTORS[sector].video;

    const start = () => {
        trackEvent('video_gate_open', { placement, unlocked });
        setStep(unlocked ? 'playing' : 'sector');
    };

    const pickSector = (s: Sector) => {
        setSector(s);
        trackEvent('video_gate_sector', { placement, sector: s });
        setStep('email');
    };

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSending(true);
        const form = e.target as HTMLFormElement;
        const website = (form.elements.namedItem('website') as HTMLInputElement | null)?.value ?? '';
        try {
            await fetch('/api/lead', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, sector, website, page: window.location.pathname }),
            });
        } catch { /* never block the video on this */ }
        trackEvent('lead', { source: 'demo_video', sector, placement });
        try { window.localStorage.setItem(STORE, sector); } catch { /* fine */ }
        setUnlocked(true);
        setSending(false);
        setStep('playing');
    };

    return (
        <div data-sticky-cta-hide className={clsx('relative aspect-video w-full overflow-hidden rounded-3xl bg-[#0b1030] shadow-[0_40px_80px_-40px_rgba(11,16,48,0.8)] ring-1 ring-black/10', className)}>
            {step === 'playing' && video.youtubeId ? (
                <iframe
                    src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                    title={video.title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                />
            ) : (
                <>
                    <Image
                        src={video.poster}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 100vw, 720px"
                        className={clsx('object-cover transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]', step !== 'poster' && 'scale-105 blur-[3px] brightness-[0.35]')}
                    />

                    {/* poster: big play button */}
                    {step === 'poster' && (
                        <button
                            type="button"
                            onClick={start}
                            className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-t from-[#0b1030]/80 via-[#0b1030]/10 to-transparent text-white"
                            aria-label="Watch Opscel in 2 minutes"
                        >
                            <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_10px_40px_rgba(254,216,53,0.55)] transition-transform duration-300 group-hover:scale-110">
                                <span className="absolute inset-0 rounded-full bg-primary/60 motion-safe:animate-ping" aria-hidden="true" />
                                <FiPlay size={30} className="relative ml-1" aria-hidden="true" />
                            </span>
                            <span className="rounded-full bg-black/40 px-4 py-1.5 font-heading text-base font-bold backdrop-blur-sm">Watch Opscel in 2 minutes</span>
                        </button>
                    )}

                    {/* step 1: sector */}
                    {step === 'sector' && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-5 text-center text-white motion-safe:animate-[feed-in_0.4s_cubic-bezier(0.2,0.8,0.2,1)]">
                            <p className="font-heading text-xl font-bold sm:text-2xl">What work do you do?</p>
                            <div className="grid w-full max-w-md grid-cols-2 gap-3">
                                {(Object.keys(SECTORS) as Sector[]).map((s) => (
                                    <button
                                        key={s}
                                        type="button"
                                        onClick={() => pickSector(s)}
                                        className="flex min-h-[88px] flex-col items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-3 py-4 font-heading text-base font-bold backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                                    >
                                        <span className="text-primary">{SECTOR_ICON[s]}</span>
                                        {SECTORS[s].label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* step 2: email */}
                    {step === 'email' && (
                        <form onSubmit={submit} className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5 text-white motion-safe:animate-[feed-in_0.4s_cubic-bezier(0.2,0.8,0.2,1)]">
                            <button type="button" onClick={() => setStep('sector')} className="absolute left-3 top-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-sm text-white/75 hover:text-white">
                                <FiArrowLeft aria-hidden="true" /> {SECTORS[sector].label}
                            </button>
                            <label htmlFor={emailId} className="font-heading text-xl font-bold sm:text-2xl">Where should we send it?</label>
                            <div className="flex w-full max-w-md flex-col gap-2 sm:flex-row">
                                <input
                                    id={emailId}
                                    type="email"
                                    required
                                    autoComplete="email"
                                    placeholder="you@company.co.uk"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="h-12 flex-1 rounded-full border border-white/25 bg-white px-5 text-base text-foreground outline-none focus:ring-2 focus:ring-primary"
                                />
                                <button type="submit" disabled={sending} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-heading font-bold text-primary-foreground transition-colors hover:bg-primary-accent disabled:opacity-70">
                                    <FiPlay aria-hidden="true" /> Watch now
                                </button>
                            </div>
                            <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                                <label htmlFor={`${emailId}-w`}>Website</label>
                                <input id={`${emailId}-w`} name="website" type="text" tabIndex={-1} autoComplete="off" />
                            </div>
                            <p className="max-w-md text-center text-xs text-white/70">
                                We&apos;ll email you the link and the odd product update. Unsubscribe any time.{' '}
                                <Link href="/privacy" className="underline underline-offset-2 hover:text-white">Privacy policy</Link>
                            </p>
                        </form>
                    )}
                </>
            )}

            {step === 'playing' && usingFallback && (
                <p className="absolute inset-x-0 top-0 bg-black/70 px-4 py-2 text-center text-xs text-white/85">
                    The {SECTORS[sector].label.toLowerCase()} walkthrough is coming soon. This one shows the same workflow on a fire alarm job.
                </p>
            )}
        </div>
    );
};

export default DemoVideoGate;
