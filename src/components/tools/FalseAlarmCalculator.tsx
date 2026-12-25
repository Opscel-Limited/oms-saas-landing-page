'use client';

import React, { useId, useState } from 'react';
import clsx from 'clsx';
import { FiCheck, FiCopy } from 'react-icons/fi';

import { falseAlarmResult, type FalseAlarmAction } from '@/lib/falseAlarmRate';

const EMPTY = { detectors: '', fromDetectors: '', fromCallPoints: '' };
const EXAMPLE = { detectors: '150', fromDetectors: '7', fromCallPoints: '1' };
const NO_FLAGS = { overTenSinceVisit: false, repeatSinceVisit: false, repeatInYear: false, knownCause: false, fireService: false };

const FIELDS: { key: keyof typeof EMPTY; label: string; hint: string }[] = [
    { key: 'detectors', label: 'Automatic detectors on the system', hint: 'Smoke, heat and multi-sensor. Don’t count call points.' },
    { key: 'fromDetectors', label: 'False alarms from detectors', hint: 'In the last 12 months.' },
    { key: 'fromCallPoints', label: 'False alarms from call points', hint: 'In the last 12 months. Leave blank if none.' },
];

const FLAGS: { key: keyof typeof NO_FLAGS; label: string }[] = [
    { key: 'repeatSinceVisit', label: 'The same device went off more than once since the last service' },
    { key: 'repeatInYear', label: 'The same device went off more than twice in 12 months' },
    { key: 'knownCause', label: 'The same cause keeps coming back' },
    { key: 'fireService', label: 'The fire service got more than two unwanted signals in 12 months' },
    { key: 'overTenSinceVisit', label: 'More than ten false alarms since the last service' },
];

const ACTION: Record<FalseAlarmAction, { title: string; body: string; tone: string }> = {
    none: { title: 'Nothing to investigate', body: 'Write the rate in the logbook.', tone: 'bg-success text-background' },
    review: { title: 'Review each false alarm', body: 'Look at what set each one off, and whether anything could stop it happening again. Write the rate in the logbook.', tone: 'bg-success text-background' },
    preliminary: { title: 'Preliminary investigation', body: 'Do this as part of the service visit. Tell the customer what you found and how to cut the false alarms.', tone: 'bg-warning text-foreground' },
    'in-depth': { title: 'In-depth investigation', body: 'Advise the customer to have a suitable specialist investigate. That can be you, the manufacturer or a consultant.', tone: 'bg-error text-background' },
};

const SCALE = 8;
const pct = (n: number) => `${Math.min(100, (n / SCALE) * 100)}%`;

const FalseAlarmCalculator: React.FC = () => {
    const id = useId();
    const [values, setValues] = useState(EMPTY);
    const [flags, setFlags] = useState(NO_FLAGS);
    const [copied, setCopied] = useState(false);

    const num = (v: string) => (v === '' ? 0 : parseInt(v, 10));
    const input = { detectors: num(values.detectors), fromDetectors: num(values.fromDetectors), fromCallPoints: num(values.fromCallPoints) };
    const total = input.fromDetectors + input.fromCallPoints;
    const ready = values.detectors !== '' && (values.fromDetectors !== '' || values.fromCallPoints !== '');
    const impossible = input.detectors === 0 && input.fromDetectors > 0;
    const result = ready && !impossible
        ? falseAlarmResult({ ...input, ...flags, overTenSinceVisit: flags.overTenSinceVisit && total > 10 })
        : null;
    const rateText = result?.rate == null ? null : String(Number(result.rate.toFixed(2)));
    const large = input.detectors > 40;

    const change = (next: Partial<typeof EMPTY>) => { setValues({ ...values, ...next }); setCopied(false); };
    const toggle = (key: keyof typeof NO_FLAGS) => { setFlags({ ...flags, [key]: !flags[key] }); setCopied(false); };

    const copy = async () => {
        if (!result) return;
        const line = [
            `False alarms in the last 12 months: ${total} (${input.fromDetectors} from detectors, ${input.fromCallPoints} from call points).`,
            rateText === null ? 'Rate: not applicable, no automatic detectors.' : `Rate: ${rateText} per 100 automatic detectors (${input.detectors} on system).`,
            `BS 5839-1:2025: ${ACTION[result.action].title.toLowerCase()}. ${result.reasons.join(' ')}`,
        ].join(' ');
        try {
            await navigator.clipboard.writeText(line);
            setCopied(true);
        } catch {
            setCopied(false);
        }
    };

    return (
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-md lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]" data-cta-placement="false_alarm_calculator">
            <div className="p-5 sm:p-8">
                <div className="flex flex-col gap-5">
                    {FIELDS.map((f) => (
                        <div key={f.key}>
                            <label htmlFor={`${id}-${f.key}`} className="font-heading font-bold text-foreground">{f.label}</label>
                            <p id={`${id}-${f.key}-hint`} className="text-sm text-foreground/70">{f.hint}</p>
                            <input
                                id={`${id}-${f.key}`}
                                aria-describedby={`${id}-${f.key}-hint`}
                                inputMode="numeric"
                                autoComplete="off"
                                value={values[f.key]}
                                onChange={(e) => change({ [f.key]: e.target.value.replace(/\D/g, '').slice(0, 5) })}
                                className="mt-2 h-12 w-full rounded-xl border border-border bg-background px-4 font-mono text-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                            />
                        </div>
                    ))}
                </div>
                <fieldset className="mt-7">
                    <legend className="font-heading font-bold text-foreground">Tick any that are true</legend>
                    <p className="text-sm text-foreground/70">For the first two, leave out alarms raised by someone who really thought there was a fire.</p>
                    <div className="mt-2 flex flex-col">
                        {FLAGS.filter((f) => f.key !== 'overTenSinceVisit' || total > 10).map((f) => (
                            <label key={f.key} className="flex min-h-[44px] cursor-pointer items-center gap-3 py-1.5 leading-snug text-foreground/80">
                                <input type="checkbox" checked={flags[f.key]} onChange={() => toggle(f.key)} className="h-5 w-5 shrink-0 accent-secondary" />
                                {f.label}
                            </label>
                        ))}
                    </div>
                </fieldset>
                <div className="mt-4 flex flex-wrap gap-x-6">
                    <button type="button" onClick={() => { setValues(EXAMPLE); setFlags(NO_FLAGS); setCopied(false); }} className="min-h-[44px] font-semibold text-secondary hover:underline">Try an example</button>
                    <button type="button" onClick={() => { setValues(EMPTY); setFlags(NO_FLAGS); setCopied(false); }} className="min-h-[44px] font-semibold text-foreground/70 hover:underline">Clear</button>
                </div>
            </div>

            <div className="flex flex-col border-t border-border bg-hero-background p-5 sm:p-8 lg:border-l lg:border-t-0">
                <div aria-live="polite">
                    <p className="font-heading font-bold text-foreground">False alarm rate</p>
                    <p className="mt-1 flex items-baseline gap-2 text-foreground">
                        <span className="font-mono text-5xl font-bold tracking-tight sm:text-6xl">{rateText ?? (result ? 'N/A' : '–')}</span>
                        <span className="text-foreground/70">{result && rateText === null ? 'no automatic detectors' : 'per 100 detectors'}</span>
                    </p>
                    <div className="relative mb-9 mt-6 h-3 rounded-full bg-border" aria-hidden="true">
                        <span
                            className={clsx('absolute inset-y-0 left-0 rounded-full transition-all duration-500 ease-mechanical', result ? ACTION[result.action].tone : 'bg-border')}
                            style={{ width: pct(result?.rate ?? 0) }}
                        />
                        {(large || !result ? [4, 5] : [4]).map((n) => (
                            <span key={n} className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: pct(n) }}>
                                <span className="absolute left-1/2 top-6 -translate-x-1/2 font-mono text-sm font-bold text-foreground">{n}</span>
                            </span>
                        ))}
                    </div>
                    {result ? (
                        <>
                            <p className={clsx('inline-block rounded-full px-4 py-1.5 font-heading font-bold', ACTION[result.action].tone)}>{ACTION[result.action].title}</p>
                            <ul className="mt-4 space-y-1.5 text-foreground">
                                {result.reasons.map((r) => <li key={r}>{r}</li>)}
                            </ul>
                            <p className="mt-3 leading-relaxed text-foreground/80">{ACTION[result.action].body}</p>
                        </>
                    ) : (
                        <p className="leading-relaxed text-foreground/80">
                            {impossible
                                ? 'You entered false alarms from detectors, but no detectors. Check the first box.'
                                : 'Enter the number of detectors and the false alarms to see the rate and what to do next.'}
                        </p>
                    )}
                </div>
                {result && (
                    <button type="button" onClick={copy} className="mt-6 inline-flex min-h-[48px] w-fit items-center gap-2 rounded-full border border-foreground/80 px-6 font-heading font-bold text-foreground transition-colors hover:bg-foreground hover:text-background">
                        {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />} {copied ? 'Copied' : 'Copy for the logbook'}
                    </button>
                )}
            </div>
        </div>
    );
};

export default FalseAlarmCalculator;
