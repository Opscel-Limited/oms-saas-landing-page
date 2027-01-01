import React from 'react';

import { MARK_LABEL, zoneFill, type MarkKind, type PlanRoom } from '@/lib/zonePlan';

/** Everything here is drawn in grid squares, so the same shapes work on screen and on paper. */
const fit = (words: string, room: number, max: number) => Math.min(max, Math.max(0.42, room / Math.max(1, words.length * 0.56)));

export const RoomShape: React.FC<{ room: PlanRoom; selected?: boolean }> = ({ room, selected }) => {
    const upright = room.h > room.w * 1.8 && room.name.length * 0.45 > room.w;
    const long = upright ? room.h : room.w;
    const across = upright ? room.w : room.h;
    const number = room.zone ? String(room.zone) : '?';
    const stacked = across >= 3;
    const cx = room.x + room.w / 2;
    const cy = room.y + room.h / 2;
    const line = stacked ? room.name : [number, room.name].filter(Boolean).join('  ');
    return (
        <>
            <rect x={room.x} y={room.y} width={room.w} height={room.h} style={{ fill: zoneFill(room.zone), stroke: selected ? 'var(--secondary)' : 'var(--foreground)' }} strokeWidth={selected ? 0.22 : 0.12} />
            <g transform={upright ? `rotate(-90 ${cx} ${cy})` : undefined} textAnchor="middle" dominantBaseline="central" style={{ fill: 'var(--foreground)' }} className="pointer-events-none select-none">
                {stacked && <text x={cx} y={room.name ? cy - 0.45 : cy} fontSize={1.5} fontWeight={800}>{number}</text>}
                {line && <text x={cx} y={stacked ? cy + 0.75 : cy} fontSize={fit(line, long - 0.4, 0.8)} fontWeight={stacked ? 500 : 700}>{line}</text>}
            </g>
        </>
    );
};

export const MarkShape: React.FC<{ kind: MarkKind; x: number; y: number; selected?: boolean; plain?: boolean }> = ({ kind, x, y, selected, plain }) => (
    <g transform={`translate(${x} ${y})`}>
        <circle r={0.85} style={{ fill: kind === 'panel' ? 'var(--error)' : 'var(--foreground)', stroke: selected ? 'var(--secondary)' : 'var(--background)' }} strokeWidth={selected ? 0.25 : 0.12} />
        <g style={{ stroke: 'var(--background)', fill: 'none' }} strokeWidth={0.16} strokeLinecap="round" strokeLinejoin="round">
            {kind === 'panel' && <><rect x={-0.42} y={-0.36} width={0.84} height={0.72} rx={0.08} /><path d="M-.2-.1H.2M-.2.14H0" /></>}
            {kind === 'entrance' && <path d="M-.28.42V-.46H.28V.42M-.5.42H.5M.1 0V.02" />}
            {kind === 'stairs' && <path d="M-.48.4H-.16V.08H.16V-.24H.48" />}
        </g>
        {!plain && kind !== 'stairs' && (
            <g className="pointer-events-none select-none">
                <rect x={kind === 'panel' ? -1.9 : -1.25} y={0.95} width={kind === 'panel' ? 3.8 : 2.5} height={0.85} rx={0.2} style={{ fill: 'var(--background)', stroke: 'var(--foreground)' }} strokeWidth={0.05} />
                <text y={1.38} fontSize={0.58} fontWeight={700} textAnchor="middle" dominantBaseline="central" style={{ fill: 'var(--foreground)' }}>{MARK_LABEL[kind]}</text>
            </g>
        )}
    </g>
);

export const MarkIcon: React.FC<{ kind: MarkKind; className?: string }> = ({ kind, className }) => (
    <svg viewBox="-1 -1 2 2" aria-hidden="true" className={className}><MarkShape kind={kind} x={0} y={0} plain /></svg>
);
