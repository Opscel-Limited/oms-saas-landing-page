'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

import { Arrow } from './CtaButtons';
import { ctaLinks, trialReassurance } from '@/data/cta';

// Visitors on these are mostly existing customers or reading policy, not buying.
const HIDDEN_ON = /^\/(help|docs|support|contact|demo|privacy|terms|cookies|dpa|eula|referral-terms|logbook)(\/|$)/;

/**
 * Phones only: a trial bar that slides up once the page's own CTA buttons
 * (anything marked data-cta-placement or data-cta) are off screen, and slides away again
 * when one comes back into view or the footer arrives.
 */
const StickyCta: React.FC = () => {
    const pathname = usePathname();
    const [show, setShow] = useState(false);
    const hidden = HIDDEN_ON.test(pathname ?? '');

    useEffect(() => {
        if (hidden) return;
        setShow(false);
        const visible = new Set<Element>();
        const update = () => setShow(window.scrollY > 480 && visible.size === 0);
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
            update();
        });
        // Wait a tick so the new route's content is in the DOM.
        const t = window.setTimeout(() => {
            document.querySelectorAll('main [data-cta-placement], main [data-cta], footer, [data-sticky-cta-hide]').forEach((el) => io.observe(el));
        }, 50);
        window.addEventListener('scroll', update, { passive: true });
        return () => {
            window.clearTimeout(t);
            io.disconnect();
            window.removeEventListener('scroll', update);
        };
    }, [pathname, hidden]);

    if (hidden) return null;

    return (
        <div
            data-cta-placement="sticky_mobile"
            aria-hidden={!show}
            className={clsx(
                'md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 backdrop-blur-md',
                'px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-8px_rgba(0,0,0,0.15)]',
                'transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none',
                show ? 'translate-y-0' : 'translate-y-full pointer-events-none',
            )}
        >
            <a
                href={ctaLinks.trial}
                tabIndex={show ? 0 : -1}
                className="group flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground font-heading font-bold"
            >
                Start free trial
                <Arrow />
            </a>
            <p className="mt-2 text-center text-[0.8125rem] text-foreground/70">
                {trialReassurance.split(' · ')[0]} ·{' '}
                <Link href={ctaLinks.demo} tabIndex={show ? 0 : -1} className="font-semibold text-foreground underline underline-offset-2">
                    or book a demo
                </Link>
            </p>
        </div>
    );
};

export default StickyCta;
