import { track } from '@vercel/analytics';

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

/**
 * One conversion event, two places:
 * - Vercel Web Analytics (cookieless, so it counts every visitor; custom events
 *   need a Vercel Pro plan to show in the dashboard)
 * - Google Analytics, only when the visitor accepted analytics cookies (gtag is
 *   only on the page after consent, see CookieConsent).
 */
export function trackEvent(name: string, props: Record<string, string | number | boolean>) {
    try {
        track(name, props);
    } catch {
        // analytics must never break a click
    }
    const w = window as GtagWindow;
    if (typeof w.gtag === 'function') w.gtag('event', name, props);
}
