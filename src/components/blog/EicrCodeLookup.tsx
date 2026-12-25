'use client';

import React, { useId, useState } from 'react';
import clsx from 'clsx';
import { FiChevronDown, FiSearch } from 'react-icons/fi';

import { eicrFaults, type EicrCode } from '@/data/eicrCodes';

const FIRST = 10;
const FILTERS: ('All' | EicrCode)[] = ['All', 'C1', 'C2', 'C3', 'None'];

const CHIP: Record<EicrCode, string> = {
    C1: 'bg-error text-background',
    C2: 'bg-warning text-foreground',
    C3: 'bg-secondary text-background',
    None: 'bg-muted text-foreground/80 ring-1 ring-inset ring-border',
};

const label = (code: 'All' | EicrCode) => (code === 'None' ? 'No code' : code);

/** Find a fault, see its usual code. Every row stays in the HTML so search engines can read the whole list. */
const EicrCodeLookup: React.FC = () => {
    const id = useId();
    const [query, setQuery] = useState('');
    const [filter, setFilter] = useState<'All' | EicrCode>('All');
    const [open, setOpen] = useState(false);

    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = eicrFaults.map((f) => {
        const text = `${f.fault} ${f.note ?? ''} ${f.also ?? ''}`.toLowerCase();
        // A fault whose note says "C2 if…" belongs under C2 as well.
        return (filter === 'All' || f.code === filter || f.note?.includes(`${filter} if`)) && words.every((w) => text.includes(w));
    });
    const count = matches.filter(Boolean).length;
    const short = !open && words.length === 0 && filter === 'All';

    return (
        <div className="not-prose my-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <div className="border-b border-border bg-hero-background p-4 sm:p-5">
                <label htmlFor={id} className="font-heading text-lg font-bold text-foreground">Find a fault</label>
                <div className="relative mt-3">
                    <FiSearch aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-foreground/70" />
                    <input
                        id={id}
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Try RCD, bonding or bathroom"
                        className="h-12 w-full rounded-xl border border-border bg-background pl-11 pr-4 text-base text-foreground placeholder:text-foreground/60 focus:outline-none focus:ring-2 focus:ring-secondary"
                    />
                </div>
                <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Show one code">
                    {FILTERS.map((f) => (
                        <button
                            key={f}
                            type="button"
                            aria-pressed={filter === f}
                            onClick={() => setFilter(f)}
                            className={clsx(
                                'min-h-11 rounded-full px-4 text-sm font-semibold transition-colors duration-mechanical ease-mechanical',
                                filter === f ? 'bg-foreground text-background' : 'bg-background text-foreground ring-1 ring-inset ring-border hover:ring-foreground/40',
                            )}
                        >
                            {label(f)}
                        </button>
                    ))}
                </div>
                <p className="sr-only" aria-live="polite">{count} {count === 1 ? 'fault' : 'faults'} found</p>
            </div>

            <ul className="divide-y divide-border">
                {eicrFaults.map((f, i) => (
                    <li key={f.fault} className={clsx('flex items-start gap-4 px-4 py-3.5 sm:px-5', (!matches[i] || (short && i >= FIRST)) && 'hidden')}>
                        <span className={clsx('mt-0.5 w-[4.5rem] shrink-0 rounded-md py-1 text-center text-sm font-bold', CHIP[f.code])}>{label(f.code)}</span>
                        <span className="min-w-0">
                            <span className="block text-base font-semibold leading-snug text-foreground">{f.fault}</span>
                            {f.note && <span className="mt-1 block text-base leading-snug text-foreground/70">{f.note}</span>}
                        </span>
                    </li>
                ))}
            </ul>
            {count === 0 && <p className="px-5 py-6 text-base text-foreground/70">Nothing here matches. Try one word, or look in the full guide linked below.</p>}
            {short && (
                <button type="button" onClick={() => setOpen(true)} className="flex min-h-12 w-full items-center justify-center gap-2 border-t border-border font-semibold text-secondary hover:bg-muted">
                    Show all {eicrFaults.length} faults <FiChevronDown aria-hidden="true" />
                </button>
            )}
        </div>
    );
};

export default EicrCodeLookup;
