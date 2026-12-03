import React from 'react';
import clsx from 'clsx';
import { BsFillCheckCircleFill } from 'react-icons/bs';

import { tiers, EXTRA_USER_GBP, PROMO_DISCOUNT, PROMO_MONTHS, MOST_POPULAR_TIER } from '@/data/pricing';
import { TrialButton } from '@/components/CtaButtons';
import { trialReassurance } from '@/data/cta';

const FEATURES_SHOWN = 5;
const money = (n: number) => `£${Number.isInteger(n) ? n : n.toFixed(2)}`;

/**
 * Promo-led pricing: the launch price is the headline number, the full price is
 * struck through beside it, and each card says what the offer saves in money.
 * The most popular plan is lifted and badged.
 */
const PricingPlans: React.FC = () => (
    <div>
        {/* the offer, stated once above the cards */}
        <div className="mx-auto mb-12 flex max-w-3xl flex-col items-center gap-3 rounded-2xl bg-foreground px-6 py-5 text-center text-background sm:flex-row sm:justify-center sm:gap-5 sm:text-left">
            <span className="rounded-full bg-primary px-3 py-1 font-heading text-sm font-extrabold uppercase tracking-wide text-primary-foreground">Launch offer</span>
            <p className="text-[1.05rem]">
                <strong className="font-heading">50% off your first {PROMO_MONTHS} months</strong> on every plan, applied automatically. No code.
            </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
            {tiers.map((tier) => {
                const popular = tier.name === MOST_POPULAR_TIER;
                const promo = tier.priceGBP * (1 - PROMO_DISCOUNT);
                const saving = (tier.priceGBP - promo) * PROMO_MONTHS;
                const rest = tier.features.slice(1); // features[0] = users included, shown in the header
                const shown = rest.slice(0, FEATURES_SHOWN);
                const more = rest.slice(FEATURES_SHOWN);

                return (
                    <div
                        key={tier.name}
                        className={clsx(
                            'relative mx-auto flex w-full max-w-md flex-col rounded-2xl border bg-card lg:max-w-none',
                            popular && 'order-first lg:order-none', // phones: the most popular plan first
                            popular
                                ? 'border-foreground shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] ring-1 ring-foreground lg:-translate-y-3'
                                : 'border-border',
                        )}
                    >
                        {popular && (
                            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-4 py-1 font-heading text-xs font-extrabold uppercase tracking-wide text-primary-foreground shadow-sm">
                                Most popular
                            </span>
                        )}

                        <div className="border-b border-border p-6 pt-8">
                            <div className="flex items-baseline justify-between gap-3">
                                <h3 className="text-2xl font-bold">{tier.name}</h3>
                                <span className="text-sm text-foreground/70">{tier.usersIncluded} {tier.usersIncluded === 1 ? 'user' : 'users'} included</span>
                            </div>

                            <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
                                <span className="font-heading text-5xl font-extrabold tracking-tight tabular-nums text-foreground">{money(promo)}</span>
                                <span className="text-lg text-foreground/50 line-through decoration-2">{money(tier.priceGBP)}</span>
                                <span className="text-base text-foreground/70">/month + VAT</span>
                            </p>
                            <p className="mt-1.5 text-sm text-foreground/80">
                                for your first {PROMO_MONTHS} months, then {money(tier.priceGBP)}/month
                            </p>
                            <p className="mt-3 inline-flex items-center rounded-full bg-[color-mix(in_srgb,var(--success)_12%,transparent)] px-3 py-1 text-sm font-semibold text-[color:var(--success)]">
                                You save {money(saving)}
                            </p>

                            <TrialButton label="Start 30-day free trial" placement={`pricing_${tier.name.toLowerCase()}`} className="mt-6 w-full" />
                            <p className="mt-2.5 text-center text-sm text-foreground/70">{trialReassurance}</p>
                        </div>

                        <div className="flex flex-1 flex-col p-6">
                            <ul className="space-y-3">
                                {shown.map((f) => (
                                    <li key={f} className="flex items-start gap-2.5">
                                        <BsFillCheckCircleFill className="mt-1 h-4 w-4 flex-none text-secondary" aria-hidden="true" />
                                        <span className="text-[0.975rem] leading-snug text-foreground-accent">{f}</span>
                                    </li>
                                ))}
                            </ul>
                            {more.length > 0 && (
                                <details className="group mt-3">
                                    <summary className="inline-flex min-h-[44px] cursor-pointer list-none items-center text-sm font-semibold text-secondary hover:underline [&::-webkit-details-marker]:hidden">
                                        <span className="group-open:hidden">Show all {rest.length} features</span>
                                        <span className="hidden group-open:inline">Show fewer</span>
                                    </summary>
                                    <ul className="space-y-3">
                                        {more.map((f) => (
                                            <li key={f} className="flex items-start gap-2.5">
                                                <BsFillCheckCircleFill className="mt-1 h-4 w-4 flex-none text-secondary" aria-hidden="true" />
                                                <span className="text-[0.975rem] leading-snug text-foreground-accent">{f}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </details>
                            )}
                            <p className="mt-auto pt-6 text-xs text-foreground/60">Extra users {money(EXTRA_USER_GBP)}/month each, not discounted.</p>
                        </div>
                    </div>
                );
            })}
        </div>
    </div>
);

export default PricingPlans;
