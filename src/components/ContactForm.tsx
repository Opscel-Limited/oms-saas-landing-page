'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';

import { companyDetails } from '@/data/companyDetails';
import { ctaLinks } from '@/data/cta';
import { trackEvent } from '@/lib/track';

type Status = 'idle' | 'sending' | 'sent' | 'fallback';

const field =
    'w-full px-3.5 py-3 rounded-[0.625rem] border-[1.5px] border-border bg-white text-[0.9375rem] text-foreground outline-none transition-colors duration-mechanical focus:border-secondary focus:ring-2 focus:ring-secondary/15';
const label = 'text-sm font-semibold text-foreground';
const req = <span className="text-error" aria-hidden="true"> *</span>;

const initial = { name: '', email: '', company: '', phone: '', teamSize: '', subject: 'general', message: '' };

const ContactForm: React.FC = () => {
    const [data, setData] = useState(initial);
    const [status, setStatus] = useState<Status>('idle');
    const startedAt = useRef<number>(0);
    const honeypot = useRef<HTMLInputElement>(null);

    const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        if (!startedAt.current) startedAt.current = Date.now();
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const mailto = () => {
        const subject = encodeURIComponent(`[${data.subject}] Contact from ${data.name}`);
        const body = encodeURIComponent(
            `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company}\nPhone: ${data.phone}\nTeam size: ${data.teamSize}\n\n${data.message}`,
        );
        return `mailto:${companyDetails.contact.generalEmail}?subject=${subject}&body=${body}`;
    };

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...data, website: honeypot.current?.value ?? '', startedAt: startedAt.current }),
            });
            if (!res.ok) throw new Error(String(res.status));
            setStatus('sent');
            trackEvent('lead', { source: 'contact_form', topic: data.subject, team_size: data.teamSize || 'unknown' });
        } catch {
            setStatus('fallback');
            trackEvent('lead_fallback', { source: 'contact_form' });
        }
    };

    if (status === 'sent') {
        return (
            <div className="flex flex-col items-center py-8 text-center motion-safe:animate-[feed-in_0.5s_cubic-bezier(0.2,0.8,0.2,1)]" role="status">
                <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true" className="contact-check">
                    <circle cx="36" cy="36" r="33" fill="none" stroke="var(--success)" strokeWidth="4" />
                    <path d="M22 37l10 10 19-21" fill="none" stroke="var(--success)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <h3 className="mt-5 font-heading text-2xl font-bold text-foreground">Thanks {data.name.split(' ')[0]}, it&apos;s with us.</h3>
                <p className="mt-2 max-w-sm text-foreground/75">
                    We usually reply within 24 hours on business days, to <span className="font-semibold text-foreground">{data.email}</span>.
                </p>
                <div className="mt-8 w-full max-w-sm rounded-2xl border border-border p-5 text-left">
                    <p className="text-sm font-semibold text-foreground">Want to see it sooner?</p>
                    <p className="mt-1 text-sm text-foreground/70">Pick a 30-minute slot and we&apos;ll walk through a real job.</p>
                    <Link href={ctaLinks.demo} className="mt-4 inline-flex h-11 items-center rounded-full border-[1.5px] border-foreground/80 px-5 font-heading font-bold text-foreground transition-colors duration-mechanical hover:bg-foreground hover:text-background">
                        Book a demo
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <form onSubmit={submit} className="flex flex-col" noValidate={false}>
            {/* honeypot: hidden from people and screen readers, bots fill it */}
            <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input ref={honeypot} id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className={label}>Full name{req}</label>
                    <input id="name" name="name" type="text" required autoComplete="name" value={data.name} onChange={change} className={field} />
                </div>
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className={label}>Work email{req}</label>
                    <input id="email" name="email" type="email" required autoComplete="email" value={data.email} onChange={change} className={field} />
                </div>
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="company" className={label}>Company</label>
                    <input id="company" name="company" type="text" autoComplete="organization" value={data.company} onChange={change} className={field} />
                </div>
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className={label}>Phone</label>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" value={data.phone} onChange={change} className={field} />
                </div>
            </div>

            <fieldset className="mb-5">
                <legend className={clsx(label, 'mb-2')}>How many engineers in the field?</legend>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {['Just me', '2–5', '6–15', '16+'].map((s) => (
                        <label key={s} className={clsx(
                            'flex h-11 cursor-pointer items-center justify-center rounded-[0.625rem] border-[1.5px] text-[0.9375rem] font-semibold transition-all duration-mechanical',
                            data.teamSize === s ? 'border-foreground bg-foreground text-background' : 'border-border text-foreground hover:border-foreground/50',
                        )}>
                            <input type="radio" name="teamSize" value={s} checked={data.teamSize === s} onChange={change} className="sr-only" />
                            {s}
                        </label>
                    ))}
                </div>
            </fieldset>

            <div className="flex flex-col gap-1.5 mb-5">
                <label htmlFor="subject" className={label}>What can we help with?{req}</label>
                <select id="subject" name="subject" required value={data.subject} onChange={change} className={field}>
                    <option value="general">General enquiry</option>
                    <option value="demo">Request a demo</option>
                    <option value="pricing">Pricing question</option>
                    <option value="support">Technical support</option>
                    <option value="partnership">Partnership opportunity</option>
                </select>
            </div>

            <div className="flex flex-col gap-1.5 mb-6">
                <label htmlFor="message" className={label}>Your message{req}</label>
                <textarea id="message" name="message" required rows={5} value={data.message} onChange={change} className={clsx(field, 'resize-y min-h-[9rem]')} />
            </div>

            {status === 'fallback' && (
                <div role="alert" className="mb-5 rounded-xl border border-[color-mix(in_srgb,var(--warning)_50%,transparent)] bg-[color-mix(in_srgb,var(--warning)_10%,transparent)] p-4 text-[0.9375rem] text-foreground">
                    We couldn&apos;t send that from here. Your message is still in the form.{' '}
                    <a href={mailto()} className="font-semibold underline underline-offset-2">Send it by email instead</a>, or write to{' '}
                    <a href={`mailto:${companyDetails.contact.generalEmail}`} className="font-semibold underline underline-offset-2">{companyDetails.contact.generalEmail}</a>.
                </div>
            )}

            <button
                type="submit"
                disabled={status === 'sending'}
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary font-heading text-base font-bold text-primary-foreground transition-all duration-mechanical ease-mechanical hover:bg-primary-accent disabled:cursor-wait disabled:opacity-70"
            >
                {status === 'sending' ? (
                    <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" aria-hidden="true" />
                        Sending…
                    </>
                ) : 'Send message'}
            </button>
            <p className="text-[0.8125rem] text-foreground/70 text-center mt-3.5">
                We typically respond within 24 hours during business days.
            </p>
        </form>
    );
};

export default ContactForm;
