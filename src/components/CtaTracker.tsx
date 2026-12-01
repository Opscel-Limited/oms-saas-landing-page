'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/track';

/**
 * Sends `cta_click { cta, placement, page }` for every trial or demo link on the
 * site, wherever it is (components, data files, blog MDX), so no button can be
 * left untracked.
 *
 * placement = the link's own `data-cta`, else the nearest `data-cta-placement`,
 * else the nearest section/header/footer id or tag.
 */
const kindOf = (href: string): 'trial' | 'demo' | null => {
    if (/app\.opscel\.com\/handler\/sign-up/.test(href)) return 'trial';
    if (/^\/demo(?:[?#]|$)/.test(href) || /opscel\.com\/demo(?:[?#]|$)/.test(href) || /calendar\.(app\.google|google\.com\/calendar\/appointments)/.test(href)) return 'demo';
    return null;
};

const placementOf = (a: HTMLElement): string => {
    if (a.dataset.cta) return a.dataset.cta;
    const tagged = a.closest<HTMLElement>('[data-cta-placement]');
    if (tagged?.dataset.ctaPlacement) return tagged.dataset.ctaPlacement;
    const region = a.closest<HTMLElement>('section[id], header, footer, aside, article');
    if (!region) return 'page';
    return region.id || region.tagName.toLowerCase();
};

const CtaTracker: React.FC = () => {
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const a = (e.target as Element | null)?.closest?.('a');
            if (!a) return;
            const href = a.getAttribute('href') ?? '';
            const cta = kindOf(href);
            if (!cta) return;
            trackEvent('cta_click', { cta, placement: placementOf(a), page: window.location.pathname });
        };
        document.addEventListener('click', onClick, { capture: true });
        return () => document.removeEventListener('click', onClick, { capture: true });
    }, []);
    return null;
};

export default CtaTracker;
