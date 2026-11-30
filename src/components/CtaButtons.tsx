import React from 'react';
import Link from 'next/link';
import clsx from 'clsx';

import { ctaLinks, trialReassurance } from '@/data/cta';

/**
 * The sitewide button rule: "Start free trial" is always yellow and first,
 * "Book a demo" is always an outline and second, and the same reassurance line
 * sits under them. Clicks are tracked by CtaTracker (placement = `placement`).
 */
export const Arrow: React.FC<{ className?: string }> = ({ className }) => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={clsx('transition-transform duration-mechanical ease-mechanical group-hover:translate-x-0.5', className)}>
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

type Tone = 'light' | 'dark';
type Size = 'md' | 'lg';

const sizes: Record<Size, string> = {
    md: 'h-11 px-6 text-[0.95rem]',
    lg: 'h-12 px-7 text-base',
};

export const TrialButton: React.FC<{ size?: Size; label?: string; className?: string; placement?: string }> = ({
    size = 'lg', label = 'Start free trial', className, placement,
}) => (
    <a
        href={ctaLinks.trial}
        data-cta={placement}
        className={clsx(
            'group inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground font-heading font-bold whitespace-nowrap',
            'shadow-[0_1px_0_rgba(0,0,0,0.08),0_6px_18px_-6px_rgba(229,194,48,0.7)] hover:bg-primary-accent hover:-translate-y-px active:translate-y-0',
            'transition-all duration-mechanical ease-mechanical focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary',
            sizes[size], className,
        )}
    >
        {label}
        <Arrow />
    </a>
);

export const DemoButton: React.FC<{ size?: Size; tone?: Tone; label?: string; className?: string; placement?: string }> = ({
    size = 'lg', tone = 'light', label = 'Book a demo', className, placement,
}) => (
    <Link
        href={ctaLinks.demo}
        data-cta={placement}
        className={clsx(
            'inline-flex items-center justify-center rounded-full border-[1.5px] font-heading font-bold whitespace-nowrap',
            'transition-all duration-mechanical ease-mechanical focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary',
            tone === 'light'
                ? 'border-foreground/80 text-foreground hover:bg-foreground hover:text-background'
                : 'border-white/35 text-white hover:border-white hover:bg-white/10',
            sizes[size], className,
        )}
    >
        {label}
    </Link>
);

export const CtaPair: React.FC<{
    placement: string;
    tone?: Tone;
    align?: 'start' | 'center' | 'center-lg-start';
    note?: string | false;
    className?: string;
}> = ({ placement, tone = 'light', align = 'start', note = trialReassurance, className }) => (
    <div
        data-cta-placement={placement}
        className={clsx('flex flex-col gap-3', {
            'items-start': align === 'start',
            'items-center text-center': align === 'center',
            'items-center text-center lg:items-start lg:text-left': align === 'center-lg-start',
        }, className)}
    >
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <TrialButton />
            <DemoButton tone={tone} />
        </div>
        {note && (
            <p className={clsx('text-sm', tone === 'light' ? 'text-foreground/70' : 'text-white/65')}>{note}</p>
        )}
    </div>
);
