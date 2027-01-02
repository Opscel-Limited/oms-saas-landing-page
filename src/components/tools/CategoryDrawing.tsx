import React from 'react';
import clsx from 'clsx';

import { ROOMS, covered, hasCallPoints, type Code } from '@/lib/fireAlarmCategory';

// Doorways, as gaps in the walls: [x1, y1, x2, y2]
const DOORS = [[2.5, 6, 3.7, 6], [8, 6, 9.2, 6], [13, 6, 14.2, 6], [16, 2.4, 16, 3.6], [20, 6.7, 20, 7.9], [3.5, 8.5, 4.7, 8.5], [10.4, 8.5, 11.6, 8.5], [16, 8.5, 17.2, 8.5], [19, 10.6, 19, 11.8], [24, 6.7, 24, 7.9], [0, 6.7, 0, 7.9]];
const CALL_POINTS = [[0.7, 6.45], [23.3, 6.2]];
const DOTS: Partial<Record<string, [number, number][]>> = { corridor: [[5, 7.25], [15, 7.25]], stairs: [[22, 2]] };

/** One example floor, with the rooms a category puts detectors in filled and dotted. */
const CategoryDrawing: React.FC<{ codes: Code[]; className?: string }> = ({ codes, className }) => {
    const on = covered(codes);
    const points = hasCallPoints(codes);
    const names = ROOMS.filter((r) => on.has(r.id)).map((r) => r.name.toLowerCase());
    return (
        <figure className={className}>
            <svg viewBox="-0.3 -0.3 24.6 14.6" role="img" aria-label={`Example floor for ${codes.join('/')}. Detectors: ${names.length === ROOMS.length ? 'every room' : names.join(', ') || 'none'}. Call points: ${points ? 'at the exits' : 'none'}.`} className="h-auto w-full">
                {ROOMS.map((r) => (
                    <g key={r.id}>
                        <rect x={r.x} y={r.y} width={r.w} height={r.h} strokeWidth={0.14} className="transition-[fill] duration-300" style={{ fill: on.has(r.id) ? 'color-mix(in srgb, var(--secondary) 18%, var(--background))' : 'var(--background)', stroke: 'var(--foreground)' }} />
                        <text x={r.x + r.w / 2} y={r.id === 'corridor' ? 7.25 : r.y + r.h / 2 + 1.1} textAnchor="middle" dominantBaseline="central" fontSize={0.85} style={{ fill: 'var(--foreground)' }}>{r.name}</text>
                        {(DOTS[r.id] ?? [[r.x + r.w / 2, r.y + r.h / 2 - 0.6] as [number, number]]).map(([x, y]) => (
                            <g key={x} className={clsx('transition-opacity duration-300', on.has(r.id) ? 'opacity-100' : 'opacity-0')}>
                                <circle cx={x} cy={y} r={0.62} style={{ fill: 'var(--secondary)' }} />
                                <circle cx={x} cy={y} r={0.24} style={{ fill: 'var(--background)' }} />
                            </g>
                        ))}
                    </g>
                ))}
                {DOORS.map((d) => <line key={d.join()} x1={d[0]} y1={d[1]} x2={d[2]} y2={d[3]} strokeWidth={0.26} style={{ stroke: 'var(--background)' }} />)}
                {points && CALL_POINTS.map(([x, y]) => (
                    <g key={x}>
                        <rect x={x - 0.42} y={y - 0.42} width={0.84} height={0.84} rx={0.12} style={{ fill: 'var(--error)' }} />
                        <rect x={x - 0.18} y={y - 0.18} width={0.36} height={0.36} style={{ fill: 'var(--background)' }} />
                    </g>
                ))}
            </svg>
            <figcaption className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-foreground/70">
                <span className="inline-flex items-center gap-2"><span aria-hidden="true" className="h-3.5 w-3.5 rounded-full border-4 border-secondary bg-background" /> Detector</span>
                <span className="inline-flex items-center gap-2"><span aria-hidden="true" className="h-3.5 w-3.5 rounded-sm border-4 border-error bg-background" /> Call point</span>
                <span>An example floor, not a design.</span>
            </figcaption>
        </figure>
    );
};

export default CategoryDrawing;
