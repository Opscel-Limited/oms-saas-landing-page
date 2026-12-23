/**
 * Static mock of the last page of the Fire Risk Assessment PDF: the action
 * plan as a list (the layout since December 2026), one block per action with
 * its severity bar, timescale, due date and photos. Severity colours use the
 * scoped tokens in fra-mockups.css. Demo content only.
 */

import React from 'react';

import DocMockupFrame from './DocMockupFrame';

import './fra-mockups.css';

type Severity = 'serious' | 'minor' | 'best';

const SEVERITY: Record<Severity, { label: string; bg: string; ink: string }> = {
  serious: { label: 'High Severity', bg: 'var(--fra-sev-serious-bg)', ink: 'var(--fra-sev-serious-ink)' },
  minor: { label: 'Medium Severity', bg: 'var(--fra-sev-minor-bg)', ink: 'var(--fra-sev-minor-ink)' },
  best: { label: 'Low Severity', bg: 'var(--fra-sev-best-bg)', ink: 'var(--fra-sev-best-ink)' },
};

interface Row {
  ref: string;
  finding: string;
  recommendation: string;
  severity: Severity;
  timescale: string;
  due: string;
  photos?: string[];
}

const ROWS: Row[] = [
  {
    ref: 'A1',
    finding: 'Storage in the stairwell blocks the escape route',
    recommendation: 'Remove all items and agree a no-storage policy with residents',
    severity: 'serious',
    timescale: 'Immediate (7 days)',
    due: 'Due 30/11/2026',
    photos: ['P1', 'P2'],
  },
  {
    ref: 'A2',
    finding: 'Fire door to the bin store does not close fully',
    recommendation: 'Adjust or replace the door closer',
    severity: 'minor',
    timescale: 'Short term (3 months)',
    due: 'Due 23/02/2027',
  },
  {
    ref: 'A3',
    finding: 'No fire action notices at the stair entrances',
    recommendation: 'Install notices at each entrance',
    severity: 'best',
    timescale: 'Long term (12 months)',
    due: 'Due 23/11/2027',
  },
];

const FraActionPlan: React.FC = () => (
  <DocMockupFrame>
    <div className="fra-mockup not-prose my-8 rounded border border-[var(--line)] bg-[var(--stage)] p-3 sm:p-4">
      <section
        aria-label="Fire Risk Assessment PDF, page 14: Action plan"
        className="mx-auto flex w-full max-w-[760px] flex-col gap-3 border p-4 sm:p-6"
        style={{ background: 'var(--fra-page-bg)', color: 'var(--fra-page-ink)', borderColor: 'var(--fra-page-line)' }}
      >
        <h3 className="m-0 text-[20px] font-bold" style={{ fontFamily: 'var(--mockup-font-heading)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Action plan
        </h3>

        <ol aria-label="Actions" className="m-0 flex list-none flex-col gap-4 p-0">
          {ROWS.map((r) => {
            const sev = SEVERITY[r.severity];
            return (
              <li key={r.ref} className="m-0 flex flex-col gap-1.5 border-l-4 py-1 pl-3 text-[13px] leading-snug" style={{ borderColor: sev.ink }}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="mono font-bold">{r.ref}</span>
                  <span className="inline-block whitespace-nowrap rounded px-2 py-0.5 text-[11px] font-bold" style={{ background: sev.bg, color: sev.ink }}>
                    {sev.label}
                  </span>
                  <span className="text-[12px]">{r.timescale}</span>
                  <span className="text-[12px]">{r.due}</span>
                </div>
                <p className="m-0"><strong>Finding: </strong>{r.finding}</p>
                <p className="m-0"><strong>Recommendation: </strong>{r.recommendation}</p>
                {r.photos && (
                  <ul aria-label={`Photos for action ${r.ref} (placeholders)`} className="m-0 mt-1 flex list-none gap-2 p-0">
                    {r.photos.map((ph) => (
                      <li
                        key={ph}
                        aria-label={`Photo placeholder ${ph}`}
                        className="flex h-14 w-20 items-end justify-start rounded border p-1 text-[10px] font-bold"
                        style={{ background: 'var(--fra-thumb-bg)', color: 'var(--fra-thumb-ink)', borderColor: 'var(--fra-page-line)' }}
                      >
                        {ph}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>

        <p className="m-0 border-t pt-2 text-right text-[11px]" style={{ borderColor: 'var(--fra-page-line)' }}>
          Page 14 of 14
        </p>
      </section>
    </div>
  </DocMockupFrame>
);

export default FraActionPlan;
