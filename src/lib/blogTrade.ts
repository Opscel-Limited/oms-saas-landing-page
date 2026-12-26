import type { IBlogPostMeta } from '@/types';
import type { IFeedEvent } from '@/components/ActivityFeed';

// Which audience a post serves, derived from its existing tags (no new
// frontmatter): drives the colour chip, the index filter and which product
// line the post template shows.
export type BlogTrade = 'fire' | 'electrical' | 'product' | 'business';

export const TRADE_LABEL: Record<BlogTrade, string> = {
    fire: 'Fire safety',
    electrical: 'Electrical',
    product: 'Product news',
    business: 'Running the business',
};

export function tradeOf(meta: Pick<IBlogPostMeta, 'tags'>): BlogTrade {
    const tags = meta.tags.map((t) => t.toLowerCase());
    const has = (re: RegExp) => tags.some((t) => re.test(t));
    if (has(/^product update/)) return 'product';
    const fire = has(/fire|bs 5839|emergency lighting/);
    const elec = has(/electric|eicr|bs 7671|pat testing/);
    if (fire && !elec) return 'fire';
    if (elec && !fire) return 'electrical';
    return 'business';
}

/** Chip colours, from the semantic tokens. */
export const TRADE_CHIP: Record<BlogTrade, string> = {
    fire: 'bg-[color-mix(in_srgb,var(--error)_12%,transparent)] text-[color:var(--error)]',
    electrical: 'bg-[color-mix(in_srgb,var(--secondary)_12%,transparent)] text-secondary',
    product: 'bg-primary text-primary-foreground',
    business: 'bg-muted text-foreground/80',
};

/** The product pitch for each audience: only promises the site already makes. */
const TRADE_PITCH: Record<BlogTrade, { title: string; line: string }> = {
    fire: { title: 'Servicing fire alarms every week?', line: 'Opscel turns the visit into a signed BS 5839-1 certificate before the van leaves, and the defects into a quote.' },
    electrical: { title: 'Doing EICRs every week?', line: 'Opscel builds the certificate from your test results and checks it against BS 7671 before it can be issued.' },
    product: { title: 'Want to try it yourself?', line: 'Everything in this update is in the 30-day free trial, with full access from day one.' },
    business: { title: 'Running a fire or electrical firm?', line: 'Opscel turns a completed job into a certificate, an invoice and the follow-on work, the same day.' },
};

/** Posts about fire risk assessments get their own pitch, not the fire alarm one. */
const FRA_PITCH = { title: 'Writing fire risk assessments every week?', line: 'Assessors fill in the report on their phone, with photos on each action and an action plan at the back.' };

export const pitchFor = (trade: BlogTrade, featureHref?: string) =>
    featureHref === '/features/fire-risk-assessments' && trade === 'fire' ? FRA_PITCH : TRADE_PITCH[trade];

/** The software page for each trade, linked from the sidebar of its posts. */
export const TRADE_PAGE: Partial<Record<BlogTrade, { href: string; label: string }>> = {
    fire: { href: '/job-management-software-fire-safety-contractors', label: 'Fire safety job management software' },
    electrical: { href: '/job-management-software-electrical-contractors', label: 'Electrical job management software' },
};

/** End-of-post activity feed for electrical posts (example data); others use the default fire job. */
export const ELECTRICAL_FEED: IFeedEvent[] = [
    { title: 'Quote Q-2210 accepted online', meta: '14 Elm Road · consumer unit upgrade', time: '09:12', tone: 'green' },
    { title: 'Job J-1307 scheduled', meta: 'Dan K. · Tue 08:00', time: '09:13', tone: 'blue' },
    { title: 'Test results recorded', meta: '21 circuits · Zs and RCD times', time: '13:58', tone: 'blue' },
    { title: 'EIC signed and emailed', meta: 'Customer signed on the phone', time: '14:20', tone: 'green' },
    { title: 'Invoice INV-0874 sent', meta: 'Posted to Xero', time: '14:21', tone: 'blue' },
    { title: 'Remedial quote drafted', meta: '1 C2 found on the EICR', time: '14:26', tone: 'amber' },
    { title: 'Invoice INV-0874 paid', meta: 'Received', time: '16:40', tone: 'green' },
];
