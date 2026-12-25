import React from 'react';
import { FiArrowRight } from 'react-icons/fi';

import BlogCtaLink from '@/components/BlogCtaLink';
import { pitchFor, type BlogTrade } from '@/lib/blogTrade';

// Example data only, one small app moment per audience.
interface IMock { head: string; rows: [string, string, 'ok' | 'warn' | 'bad' | 'info'][] }
const MOCK: Record<BlogTrade, IMock> = {
    fire: { head: 'BS 5839-1 · SERVICE VISIT', rows: [['Smoke detector · Lounge', 'Pass', 'ok'], ['Call point · Corridor 2F', 'Pass', 'ok'], ['Sounder · Corridor 2F', 'Defect', 'warn']] },
    electrical: { head: 'EICR · OBSERVATIONS', rows: [['Exposed live parts', 'C1', 'bad'], ['Socket with no earth', 'C2', 'warn'], ['No RCD on lighting', 'C3', 'info']] },
    product: { head: 'PLANNER · THU', rows: [['J-3088 Harbour View', 'Priya S.', 'info'], ['J-3091 Kestrel Court', 'Tom R.', 'info'], ['J-3097 Marlow House', 'Unassigned', 'warn']] },
    business: { head: 'J-3088 · TODAY', rows: [['Certificate signed', '14:41', 'ok'], ['Invoice sent', '14:42', 'ok'], ['Remedial quote drafted', '14:45', 'info']] },
};
const FRA_MOCK: IMock = { head: 'FIRE RISK ASSESSMENT · ACTIONS', rows: [['Fire door wedged open', '7 days', 'bad'], ['Exit sign missing', '3 months', 'warn'], ['Staff training record', '12 months', 'info']] };
const TONE = {
    ok: 'bg-[#dcf5e4] text-[#0e6b31]',
    warn: 'bg-[#fef3dc] text-[#8a5a00]',
    bad: 'bg-[#fde2e2] text-[#9b1c1c]',
    info: 'bg-[#e1f1fa] text-[#035e90]',
};

/** Mid-article: how contractors do this in Opscel, linked to the post's own feature page. */
const BlogProductCard: React.FC<{ trade: BlogTrade; post: string; feature?: { href: string; label: string } }> = ({ trade, post, feature }) => {
    const pitch = pitchFor(trade, feature?.href);
    const mock = trade === 'fire' && feature?.href === '/features/fire-risk-assessments' ? FRA_MOCK : MOCK[trade];
    return (
        <aside className="not-prose my-12 grid items-center gap-6 rounded-3xl bg-[#0b1030] p-6 text-white sm:grid-cols-[minmax(0,1fr)_240px] sm:p-8" aria-label="How contractors do this in Opscel">
            <div className="flex flex-col gap-2">
                <p className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-primary">How contractors do this in Opscel</p>
                <p className="font-heading text-2xl font-extrabold leading-tight">{feature?.label ?? pitch.title}</p>
                <p className="text-[0.975rem] leading-relaxed text-white/75">{pitch.line}</p>
                <BlogCtaLink
                    href={feature?.href ?? '/features'}
                    post={post}
                    cta="feature"
                    placement="mid_article"
                    className="group mt-2 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-primary px-5 font-heading text-[0.95rem] font-bold text-primary-foreground transition-colors duration-mechanical hover:bg-primary-accent"
                >
                    See how it works <FiArrowRight className="transition-transform duration-mechanical group-hover:translate-x-0.5" aria-hidden="true" />
                </BlogCtaLink>
            </div>
            <div className="rounded-2xl bg-white p-4 text-[#141619] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.8)]" aria-hidden="true">
                <p className="mb-2 font-mono text-[0.65rem] font-bold tracking-[0.1em] text-[#5b6472]">{mock.head}</p>
                <ul className="flex flex-col">
                    {mock.rows.map(([label, value, tone], i) => (
                        <li key={label} className="flex items-center justify-between gap-2 border-b border-[#eef1f4] py-2 text-[0.8rem] last:border-0 motion-safe:animate-[feed-in_0.5s_cubic-bezier(0.2,0.8,0.2,1)_both]" style={{ animationDelay: `${i * 140}ms` }}>
                            <span>{label}</span>
                            <span className={`rounded-full px-2 py-0.5 text-[0.7rem] font-bold ${TONE[tone]}`}>{value}</span>
                        </li>
                    ))}
                </ul>
                <p className="mt-2 text-center text-[0.65rem] text-[#5b6472]">Example data</p>
            </div>
        </aside>
    );
};

export default BlogProductCard;
