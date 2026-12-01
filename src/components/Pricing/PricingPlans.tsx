'use client';

import React, { useId, useState } from 'react';
import clsx from 'clsx';
import { BsFillCheckCircleFill } from 'react-icons/bs';

import { tiers, EXTRA_USER_GBP, PROMO_DISCOUNT } from '@/data/pricing';
import { TrialButton } from '@/components/CtaButtons';
import { trialReassurance } from '@/data/cta';
import AnimatedNumber from './AnimatedNumber';

const MIN_USERS = 1;
const MAX_USERS = 15;
const DEFAULT_USERS = 3;
const FEATURES_SHOWN = 5;

// Monthly price for `users` people on a tier: the base covers usersIncluded,
// each extra is EXTRA_USER_GBP. The launch promo halves the base only.
const priceFor = (base: number, included: number, users: number) => {
    const extra = Math.max(0, users - included);
    return { extra, full: base + extra * EXTRA_USER_GBP, promo: base * (1 - PROMO_DISCOUNT) + extra * EXTRA_USER_GBP };
};

const money = (n: number) => `£${Number.isInteger(n) ? n : n.toFixed(2)}`;

const PricingPlans: React.FC = () => {
    const [users, setUsers] = useState(DEFAULT_USERS);
    const [openTier, setOpenTier] = useState<string | null>(null);
    const sliderId = useId();

    const priced = tiers.map((t) => ({ tier: t, ...priceFor(t.priceGBP, t.usersIncluded, users) }));
    const cheapest = priced.reduce((a, b) => (b.full < a.full ? b : a)).tier.name;
    const set = (n: number) => setUsers(Math.min(MAX_USERS, Math.max(MIN_USERS, n)));
    const fill = ((users - MIN_USERS) / (MAX_USERS - MIN_USERS)) * 100;

    return (
        <div>
            {/* team size */}
            <div className="mx-auto mb-10 max-w-3xl rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.25)]">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
                    <div className="sm:w-72 flex-none">
                        <label htmlFor={sliderId} className="font-heading text-lg font-bold text-foreground">How many people will use Opscel?</label>
                        <p className="mt-1 text-sm text-foreground/70">Office and engineers. Extra users are {money(EXTRA_USER_GBP)}/month each.</p>
                    </div>
                    <div className="flex flex-1 items-center gap-3">
                        <button type="button" onClick={() => set(users - 1)} disabled={users <= MIN_USERS} aria-label="One fewer user"
                            className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-border text-xl font-bold text-foreground transition-colors duration-mechanical hover:bg-muted disabled:opacity-40">−</button>
                        <input
                            id={sliderId}
                            type="range"
                            min={MIN_USERS}
                            max={MAX_USERS}
                            value={users}
                            onChange={(e) => set(Number(e.target.value))}
                            aria-valuetext={`${users} ${users === 1 ? 'user' : 'users'}`}
                            className="pricing-range h-11 flex-1 cursor-pointer"
                            style={{ ['--fill' as string]: `${fill}%` }}
                        />
                        <button type="button" onClick={() => set(users + 1)} disabled={users >= MAX_USERS} aria-label="One more user"
                            className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-border text-xl font-bold text-foreground transition-colors duration-mechanical hover:bg-muted disabled:opacity-40">+</button>
                        <output htmlFor={sliderId} aria-live="polite" className="w-[5rem] flex-none text-right font-heading text-2xl font-extrabold tabular-nums text-foreground">
                            {users}<span className="ml-1 font-body text-sm font-normal text-foreground/70">{users === 1 ? 'user' : 'users'}</span>
                        </output>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7 items-stretch">
                {priced.map(({ tier, extra, full, promo }) => {
                    const best = tier.name === cheapest;
                    const open = openTier === tier.name;
                    // features[0] is the users-included line, already shown in the card header
                    const rest = tier.features.slice(1);
                    const shown = rest.slice(0, FEATURES_SHOWN);
                    const more = rest.slice(FEATURES_SHOWN);
                    return (
                        <div
                            key={tier.name}
                            className={clsx(
                                'relative mx-auto flex w-full max-w-md flex-col rounded-2xl border bg-card transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] lg:max-w-none',
                                best ? 'border-foreground shadow-[0_24px_50px_-24px_rgba(0,0,0,0.35)] lg:-translate-y-2' : 'border-border',
                            )}
                        >
                            <span
                                className={clsx(
                                    'absolute -top-3.5 left-6 rounded-full bg-foreground px-3 py-1 text-xs font-bold text-background transition-all duration-300',
                                    best ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1',
                                )}
                                aria-hidden={!best}
                            >
                                Lowest price for {users} {users === 1 ? 'user' : 'users'}
                            </span>

                            <div className="border-b border-border p-6 pt-7">
                                <div className="flex items-baseline justify-between gap-3">
                                    <h3 className="text-2xl font-bold">{tier.name}</h3>
                                    <span className="text-sm text-foreground/70">{tier.usersIncluded} {tier.usersIncluded === 1 ? 'user' : 'users'} included</span>
                                </div>

                                <p className="mt-5 flex items-baseline gap-1.5">
                                    <span className="font-heading text-5xl font-extrabold tracking-tight tabular-nums text-foreground">£<AnimatedNumber value={promo} /></span>
                                    <span className="text-base text-foreground/70">/month + VAT</span>
                                </p>
                                <p className="mt-1.5 text-sm text-foreground/80">
                                    for your first 3 months, then <span className="font-semibold text-foreground">{money(full)}/month</span>
                                </p>
                                <p className={clsx('text-sm text-foreground/60 transition-opacity duration-200', extra ? 'opacity-100' : 'opacity-0')} aria-hidden={!extra}>
                                    {extra ? `Includes ${extra} extra ${extra === 1 ? 'user' : 'users'} at ${money(EXTRA_USER_GBP)}` : 'No extra users'}
                                </p>

                                <TrialButton label="Start 30-day free trial" placement={`pricing_${tier.name.toLowerCase()}`} className="mt-6 w-full" />
                                <p className="mt-2.5 text-center text-sm text-foreground/70">{trialReassurance}</p>
                            </div>

                            <div className="flex flex-1 flex-col p-6">
                                <ul className="space-y-3">
                                    {[...shown, ...more].map((f, i) => (
                                        <li key={f} className={clsx('flex items-start gap-2.5', i >= FEATURES_SHOWN && !open && 'hidden')}>
                                            <BsFillCheckCircleFill className="mt-1 h-4 w-4 flex-none text-secondary" aria-hidden="true" />
                                            <span className="text-[0.975rem] leading-snug text-foreground-accent">{f}</span>
                                        </li>
                                    ))}
                                </ul>
                                {more.length > 0 && (
                                    <button
                                        type="button"
                                        onClick={() => setOpenTier(open ? null : tier.name)}
                                        aria-expanded={open}
                                        className="mt-4 inline-flex min-h-[44px] w-fit items-center text-sm font-semibold text-secondary hover:underline"
                                    >
                                        {open ? 'Show less' : `Show all ${rest.length} features`}
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default PricingPlans;
