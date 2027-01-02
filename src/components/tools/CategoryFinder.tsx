'use client';

import React, { useState } from 'react';
import clsx from 'clsx';
import { FiArrowDown, FiCheck, FiCopy, FiRotateCcw } from 'react-icons/fi';

import CategoryDrawing from '@/components/tools/CategoryDrawing';
import { BUILDINGS, CATEGORY, CODES, FOLLOW_UP, REASONS, findCategory, type Code, type ICategoryAnswers, type Reason } from '@/lib/fireAlarmCategory';

const EMPTY: ICategoryAnswers = { reasons: [], property: 'no' };
const PROPERTY: [ICategoryAnswers['property'], string][] = [['no', 'No'], ['some', 'Yes, in some areas'], ['all', 'Yes, everywhere']];
const pill = (on: boolean) => clsx(
    'min-h-[44px] rounded-2xl px-4 py-2 text-left font-semibold leading-snug transition-colors duration-mechanical ease-mechanical',
    on ? 'bg-foreground text-background' : 'bg-background text-foreground ring-1 ring-inset ring-border hover:ring-foreground/40',
);

const Coverage: React.FC<{ codes: Code[] }> = ({ codes }) => (
    <dl className="mt-4 space-y-3">
        {codes.map((c) => (
            <div key={c} className="flex gap-3">
                <dt className="w-9 shrink-0 font-mono font-bold text-foreground">{c}</dt>
                <dd className="text-foreground/80"><span className="text-foreground">{c === 'M' ? 'Detectors: none. People raise the alarm with call points.' : `Detectors: ${CATEGORY[c].where.charAt(0).toLowerCase()}${CATEGORY[c].where.slice(1)}.`}</span> {c !== 'M' && `${CATEGORY[c].aim}.`}</dd>
            </div>
        ))}
    </dl>
);

const CategoryFinder: React.FC = () => {
    const [answers, setAnswers] = useState<ICategoryAnswers>(EMPTY);
    const [view, setView] = useState(0);
    const [copied, setCopied] = useState(false);
    const result = findCategory(answers);
    const follow = answers.building && FOLLOW_UP[answers.building];
    const shown = result?.options[Math.min(view, result.options.length - 1)];
    const names = result?.options.map((o) => o.join('/')) ?? [];
    const label = names.length > 2 ? `${names[0]} to ${names[names.length - 1]}` : names.join(' or ');
    const spec = shown?.flatMap((c) => CATEGORY[c].spec ?? []) ?? [];

    const set = (next: Partial<ICategoryAnswers>) => { setAnswers((a) => ({ ...a, ...next })); setView(0); setCopied(false); };
    const toggle = (r: Reason) => set({ reasons: answers.reasons.includes(r) ? answers.reasons.filter((x) => x !== r) : [...answers.reasons, r] });
    const copy = async () => {
        if (!result || !shown) return;
        const text = [
            `Fire alarm category to confirm: ${shown.join('/')} (BS 5839-1:2025).`,
            ...shown.map((c) => `${c}: ${c === 'M' ? 'call points, no automatic detectors' : `detectors: ${CATEGORY[c].where.charAt(0).toLowerCase()}${CATEGORY[c].where.slice(1)}`}.`),
            ...spec.map((s) => `Still to state: ${s}`),
            'To be confirmed by the fire risk assessor or the enforcing authority.',
        ].join('\n');
        try { await navigator.clipboard.writeText(text); setCopied(true); } catch { setCopied(false); }
    };

    return (
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-md lg:grid lg:grid-cols-2" data-cta-placement="category_finder">
            <div className="flex flex-col gap-7 p-5 sm:p-8">
                <fieldset>
                    <legend className="font-heading text-lg font-bold text-foreground">What kind of building is it?</legend>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {BUILDINGS.map(([b, label]) => <button key={b} type="button" aria-pressed={answers.building === b} onClick={() => set({ building: b, more: undefined })} className={pill(answers.building === b)}>{label}</button>)}
                    </div>
                </fieldset>
                {follow && (
                    <fieldset>
                        <legend className="font-heading text-lg font-bold text-foreground">{follow}</legend>
                        <div className="mt-3 flex gap-2">
                            {([[true, 'Yes'], [false, 'No']] as const).map(([v, label]) => <button key={label} type="button" aria-pressed={answers.more === v} onClick={() => set({ more: v })} className={pill(answers.more === v)}>{label}</button>)}
                        </div>
                    </fieldset>
                )}
                {result && (
                    <a href="#category-result" className="-my-2 flex min-h-[48px] items-center justify-between gap-3 rounded-2xl bg-secondary/10 px-4 font-semibold text-foreground lg:hidden">
                        <span>Typical category: <span className="whitespace-nowrap font-mono font-bold">{label}</span></span>
                        <FiArrowDown aria-hidden="true" className="shrink-0" /><span className="sr-only">See why</span>
                    </a>
                )}
                {answers.building && (
                    <>
                        <fieldset>
                            <legend className="font-heading text-lg font-bold text-foreground">Tick any that are true</legend>
                            <div className="mt-1 flex flex-col">
                                {REASONS.map(([r, label]) => (
                                    <label key={r} className="flex min-h-[44px] cursor-pointer items-center gap-3 py-1.5 leading-snug text-foreground/80">
                                        <input type="checkbox" checked={answers.reasons.includes(r)} onChange={() => toggle(r)} className="h-5 w-5 shrink-0 accent-secondary" />{label}
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                        <fieldset>
                            <legend className="font-heading text-lg font-bold text-foreground">Does an insurer want detectors to protect the building?</legend>
                            <p className="text-sm text-foreground/70">Say yes too if it is your own policy, for example to protect stock.</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {PROPERTY.map(([v, label]) => <button key={v} type="button" aria-pressed={answers.property === v} onClick={() => set({ property: v })} className={pill(answers.property === v)}>{label}</button>)}
                            </div>
                        </fieldset>
                    </>
                )}
            </div>

            <div id="category-result" className="scroll-mt-20 border-t border-border bg-hero-background p-5 sm:p-8 lg:border-l lg:border-t-0">
                <div aria-live="polite">
                    <p className="font-heading font-bold text-foreground">Typical category</p>
                    <p className="mt-1 font-mono text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{label || '–'}</p>
                    <p className="mt-3 leading-relaxed text-foreground/80">{result?.why ?? (answers.building ? 'Answer the next question to see the category.' : 'Pick the building to see which category is usual, and where the detectors go.')}</p>
                </div>
                {result && result.options.length > 1 && (
                    <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Show on the plan">
                        {names.map((n, i) => <button key={n} type="button" aria-pressed={result.options[i] === shown || i === view} onClick={() => { setView(i); setCopied(false); }} className={clsx(pill(i === view), 'font-mono')}>{n}</button>)}
                    </div>
                )}
                <CategoryDrawing codes={shown ?? []} className="mt-5" />
                {result && shown && (
                    <>
                        <Coverage codes={shown} />
                        {result.notes.length > 0 && <ul className="mt-5 list-disc space-y-1.5 pl-5 text-foreground/80">{result.notes.map((n) => <li key={n}>{n}</li>)}</ul>}
                        {spec.length > 0 && (
                            <>
                                <p className="mt-5 font-heading font-bold text-foreground">Also write in the specification</p>
                                <ul className="mt-1 list-disc space-y-1.5 pl-5 text-foreground/80">{spec.map((s) => <li key={s}>{s}</li>)}</ul>
                            </>
                        )}
                        <p className="mt-5 rounded-xl bg-card p-4 text-foreground"><strong>Get it confirmed.</strong> This is what is usual, not what your building must have. The fire risk assessor or the enforcing authority decides.</p>
                        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                            <button type="button" onClick={copy} className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-foreground/80 px-6 font-heading font-bold text-foreground transition-colors hover:bg-foreground hover:text-background">
                                {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />} {copied ? 'Copied' : 'Copy for the specification'}
                            </button>
                            <button type="button" onClick={() => { setAnswers(EMPTY); setView(0); setCopied(false); }} className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-foreground/70 hover:underline"><FiRotateCcw aria-hidden="true" /> Start again</button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

/** Tap a category, see it on the same example floor. */
export const CategoryExplorer: React.FC = () => {
    const [code, setCode] = useState<Code>('L3');
    return (
        <div className="mt-6 rounded-2xl border border-border bg-hero-background p-4 sm:p-6">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Category">
                {CODES.map((c) => <button key={c} type="button" aria-pressed={code === c} onClick={() => setCode(c)} className={clsx(pill(code === c), 'min-w-[3.25rem] text-center font-mono')}>{c}</button>)}
            </div>
            <CategoryDrawing codes={[code]} className="mt-5" />
            <div aria-live="polite"><Coverage codes={[code]} />{(code === 'L5' || code === 'P1' || code === 'P2') && <p className="mt-3 text-foreground/80">It has no call points of its own, so it is often combined with M.</p>}</div>
        </div>
    );
};

export default CategoryFinder;
