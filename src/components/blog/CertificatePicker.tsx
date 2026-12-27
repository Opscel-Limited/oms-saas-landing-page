'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { FiArrowRight, FiRotateCcw } from 'react-icons/fi';

import { pickCertificate, type IPickerAnswers, type PickerWork } from '@/lib/certificatePicker';

const WORK: [PickerWork, string][] = [
    ['new', 'Installed a new circuit, or rewired'],
    ['board', 'Replaced a consumer unit or distribution board'],
    ['change', 'Added to or changed an existing circuit'],
    ['replace', 'Swapped a socket, switch or light like for like'],
    ['inspect', 'Inspected and tested, with no other work'],
];

interface IQuestionProps<T> { legend: string; hint?: string; options: [T, string][]; value?: T; onPick: (value: T) => void }

function Question<T extends string | boolean>({ legend, hint, options, value, onPick }: IQuestionProps<T>) {
    return (
        <fieldset className="border-b border-border p-4 sm:p-5">
            <legend className="float-left mb-3 w-full font-heading text-lg font-bold text-foreground">{legend}</legend>
            {hint && <p className="clear-both mb-3 text-base text-foreground/70">{hint}</p>}
            <div className="clear-both flex flex-wrap gap-2">
                {options.map(([v, text]) => (
                    <button
                        key={String(v)}
                        type="button"
                        aria-pressed={value === v}
                        onClick={() => onPick(v)}
                        className={clsx(
                            'min-h-11 rounded-2xl px-4 py-2 text-left text-base font-semibold leading-snug transition-colors duration-mechanical ease-mechanical',
                            value === v ? 'bg-foreground text-background' : 'bg-background text-foreground ring-1 ring-inset ring-border hover:ring-foreground/40',
                        )}
                    >
                        {text}
                    </button>
                ))}
            </div>
        </fieldset>
    );
}

/** Answer one to three questions, see which certificate the job needs. */
const CertificatePicker: React.FC = () => {
    const [answers, setAnswers] = useState<IPickerAnswers>({});
    const result = pickCertificate(answers);

    return (
        <div data-cta-placement="certificate_picker" className="not-prose my-8 overflow-hidden rounded-2xl border border-border bg-hero-background shadow-sm">
            <Question legend="What did you do?" options={WORK} value={answers.work} onPick={(work) => setAnswers({ work })} />
            {answers.work === 'change' && (
                <>
                    <Question
                        legend="How many circuits did you change?"
                        options={[[false, 'One'], [true, 'More than one']]}
                        value={answers.several}
                        onPick={(several) => setAnswers((a) => ({ ...a, several }))}
                    />
                    <Question
                        legend="Was it close to a bath or shower?"
                        hint="Within 0.6 m of the bath or shower tray and up to 2.25 m from the floor. Also say yes for any room with a swimming pool or sauna heater."
                        options={[[true, 'Yes'], [false, 'No']]}
                        value={answers.special}
                        onPick={(special) => setAnswers((a) => ({ ...a, special }))}
                    />
                </>
            )}
            <div aria-live="polite" className="bg-card p-4 sm:p-5">
                {result ? (
                    <>
                        <p className="text-base text-foreground/70">You need</p>
                        <p className="mt-1 font-heading text-2xl font-bold leading-tight text-foreground">{result.name}</p>
                        <p className="mt-2 text-base leading-relaxed text-foreground/80">{result.why}</p>
                        <dl className="mt-4 divide-y divide-border border-y border-border">
                            {result.facts.map(([term, text]) => (
                                <div key={term} className="py-3 sm:grid sm:grid-cols-[13rem_1fr] sm:gap-4">
                                    <dt className="text-base font-semibold text-foreground">{term}</dt>
                                    <dd className="text-base text-foreground/80">{text}</dd>
                                </div>
                            ))}
                        </dl>
                        <div className="mt-3 flex flex-wrap items-center gap-x-6">
                            <Link href={result.link.href} data-cta="certificate_picker" className="inline-flex min-h-11 items-center gap-2 font-semibold text-secondary hover:underline">
                                {result.link.label} <FiArrowRight aria-hidden="true" />
                            </Link>
                            <button type="button" onClick={() => setAnswers({})} className="inline-flex min-h-11 items-center gap-2 text-base text-foreground/70 hover:text-foreground">
                                <FiRotateCcw aria-hidden="true" /> Start again
                            </button>
                        </div>
                    </>
                ) : (
                    <p className="text-base text-foreground/70">{answers.work ? 'Answer the questions above to see the certificate.' : 'Pick one to see which certificate the job needs.'}</p>
                )}
            </div>
        </div>
    );
};

export default CertificatePicker;
