'use client';

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import clsx from 'clsx';
import { FiCheck, FiPlus, FiPrinter, FiRotateCcw, FiRotateCw, FiTrash2 } from 'react-icons/fi';

import { MarkIcon, MarkShape, RoomShape } from '@/components/tools/ZonePlanDrawing';
import {
    BLANK_PLAN, EXAMPLE_PLAN, MARK_LABEL, MAX_FLOORS, MAX_ZONES, clamp, freeSpot, nextId, parsePlan, planFile, planIssues, turnPlan, zoneFill,
    type MarkKind, type PlanFloor, type PlanRoom, type ZonePlan,
} from '@/lib/zonePlan';

const MARKS: { kind: MarkKind; label: string }[] = [
    { kind: 'panel', label: 'Panel' },
    { kind: 'entrance', label: 'Way in' },
    { kind: 'stairs', label: 'Stairs' },
];
const ARROWS: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

const btn = 'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-foreground/60 disabled:opacity-40 disabled:hover:border-border';
const link = 'min-h-[44px] text-sm font-semibold text-foreground/80 underline-offset-4 hover:underline';
const field = 'h-11 w-full min-w-0 rounded-lg border border-border bg-background px-3 text-foreground focus:outline-none focus:ring-2 focus:ring-secondary';

type Drag = { mode: 'move' | 'size' | 'draw'; id: number; sx: number; sy: number; ox: number; oy: number; before: ZonePlan; moved: boolean };

const ZonePlanMaker: React.FC = () => {
    const uid = useId();
    const svg = useRef<SVGSVGElement>(null);
    const file = useRef<HTMLInputElement>(null);
    const drag = useRef<Drag | null>(null);
    const [plan, setPlan] = useState<ZonePlan>(EXAMPLE_PLAN);
    const [past, setPast] = useState<ZonePlan[]>([]);
    const [at, setAt] = useState(0);
    const [sel, setSel] = useState<number | null>(null);
    const [printing, setPrinting] = useState(false);
    const [saved, setSaved] = useState(true);
    const [note, setNote] = useState('');

    const floor = plan.floors[Math.min(at, plan.floors.length - 1)];
    const floorIndex = plan.floors.indexOf(floor);
    const room = floor.rooms.find((r) => r.id === sel);
    const mark = floor.marks.find((m) => m.id === sel);
    const issues = planIssues(plan);
    const isExample = plan === EXAMPLE_PLAN;

    const remember = (before: ZonePlan) => { setPast((p) => [...p.slice(-99), before]); setSaved(false); setNote(''); };
    const commit = (next: ZonePlan) => { remember(plan); setPlan(next); };
    const withFloor = (p: ZonePlan, change: (f: PlanFloor) => PlanFloor): ZonePlan => ({ ...p, floors: p.floors.map((f, i) => (i === floorIndex ? change(f) : f)) });
    const editRoom = (p: ZonePlan, id: number, change: (r: PlanRoom) => Partial<PlanRoom>) => withFloor(p, (f) => ({ ...f, rooms: f.rooms.map((r) => (r.id === id ? { ...r, ...change(r) } : r)) }));
    const place = (p: ZonePlan, id: number, x: number, y: number) => withFloor(p, (f) => ({
        ...f,
        rooms: f.rooms.map((r) => (r.id === id ? { ...r, x: clamp(Math.round(x), 0, p.cols - r.w), y: clamp(Math.round(y), 0, p.rows - r.h) } : r)),
        marks: f.marks.map((m) => (m.id === id ? { ...m, x: clamp(Math.round(x * 2) / 2, 0, p.cols), y: clamp(Math.round(y * 2) / 2, 0, p.rows) } : m)),
    }));
    const load = (next: ZonePlan) => { remember(plan); setPlan(next); setAt(0); setSel(null); };

    const addRoom = () => {
        const id = nextId(plan);
        const spot = freeSpot(plan, floor, 6, 4);
        commit(withFloor(plan, (f) => ({ ...f, rooms: [...f.rooms, { id, ...spot, w: 6, h: 4, zone: room?.zone ?? 0, name: '' }] })));
        setSel(id);
    };
    const addMark = (kind: MarkKind) => {
        const id = nextId(plan);
        // One panel per plan: pressing Panel again moves it here.
        const base = kind === 'panel' ? { ...plan, floors: plan.floors.map((f) => ({ ...f, marks: f.marks.filter((m) => m.kind !== 'panel') })) } : plan;
        const spot = room ? { x: room.x + room.w / 2, y: kind === 'stairs' ? room.y + room.h - 1 : room.y } : { x: plan.cols / 2, y: plan.rows / 2 };
        commit(withFloor(base, (f) => ({ ...f, marks: [...f.marks, { id, kind, ...spot }] })));
        setSel(id);
    };
    const remove = () => {
        commit(withFloor(plan, (f) => ({ ...f, rooms: f.rooms.filter((r) => r.id !== sel), marks: f.marks.filter((m) => m.id !== sel) })));
        setSel(null);
    };
    const undo = () => {
        if (!past.length) return;
        setPlan(past[past.length - 1]);
        setPast(past.slice(0, -1));
        setSel(null);
    };

    const point = (e: React.PointerEvent) => {
        const m = svg.current?.getScreenCTM();
        if (!m) return { x: 0, y: 0 };
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
        return { x: p.x, y: p.y };
    };
    const startDrag = (e: React.PointerEvent, mode: 'move' | 'size', id: number, ox: number, oy: number) => {
        e.stopPropagation();
        if (e.button > 0) return;
        // On a touch screen the first tap selects, so the page can still scroll past the plan.
        if (e.pointerType === 'touch' && sel !== id) { setSel(id); return; }
        setSel(id);
        const p = point(e);
        drag.current = { mode, id, sx: p.x, sy: p.y, ox, oy, before: plan, moved: false };
        svg.current?.setPointerCapture(e.pointerId);
    };
    const onDown = (e: React.PointerEvent) => {
        setSel(null);
        if (e.pointerType === 'touch' || e.button > 0) return;
        const p = point(e);
        drag.current = { mode: 'draw', id: nextId(plan), sx: p.x, sy: p.y, ox: clamp(Math.round(p.x), 0, plan.cols), oy: clamp(Math.round(p.y), 0, plan.rows), before: plan, moved: false };
        svg.current?.setPointerCapture(e.pointerId);
    };
    const onMove = (e: React.PointerEvent) => {
        const d = drag.current;
        if (!d) return;
        const p = point(e);
        const dx = p.x - d.sx;
        const dy = p.y - d.sy;
        if (!d.moved && Math.hypot(dx, dy) < 0.3) return;
        d.moved = true;
        if (d.mode === 'move') setPlan(place(d.before, d.id, d.ox + dx, d.oy + dy));
        if (d.mode === 'size') setPlan(editRoom(d.before, d.id, (r) => ({ w: clamp(Math.round(d.ox + dx), 1, plan.cols - r.x), h: clamp(Math.round(d.oy + dy), 1, plan.rows - r.y) })));
        if (d.mode === 'draw') {
            const ex = clamp(Math.round(p.x), 0, plan.cols);
            const ey = clamp(Math.round(p.y), 0, plan.rows);
            const w = Math.abs(ex - d.ox);
            const h = Math.abs(ey - d.oy);
            setPlan(w && h ? withFloor(d.before, (f) => ({ ...f, rooms: [...f.rooms, { id: d.id, x: Math.min(ex, d.ox), y: Math.min(ey, d.oy), w, h, zone: 0, name: '' }] })) : d.before);
        }
    };
    const onUp = () => {
        const d = drag.current;
        drag.current = null;
        if (!d?.moved || plan === d.before) return;
        remember(d.before);
        setSel(d.id);
    };
    const onKey = (e: React.KeyboardEvent, id: number, x: number, y: number) => {
        const a = ARROWS[e.key];
        if (a) {
            e.preventDefault();
            const step = mark ? 0.5 : 1;
            commit(place(plan, id, x + a[0] * step, y + a[1] * step));
        } else if (e.key === 'Delete' || e.key === 'Backspace') {
            e.preventDefault();
            remove();
        }
    };

    const saveFile = () => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([planFile(plan)], { type: 'application/json' }));
        a.download = `${(plan.building || 'zone-plan').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'zone-plan'}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        setSaved(true);
    };
    const openFile = async (f?: File) => {
        if (!f) return;
        const next = f.size < 1_000_000 ? parsePlan(await f.text()) : null;
        if (next) { load(next); setSaved(true); } else setNote('That file isn’t a plan saved from this page.');
    };

    // While something is being dragged by touch, stop the page scrolling under it.
    useEffect(() => {
        const el = svg.current;
        const hold = (e: TouchEvent) => { if (drag.current) e.preventDefault(); };
        el?.addEventListener('touchmove', hold, { passive: false });
        return () => el?.removeEventListener('touchmove', hold);
    }, []);

    const donePrinting = useCallback(() => setPrinting(false), []);
    useEffect(() => {
        if (!printing) return;
        window.addEventListener('afterprint', donePrinting);
        const t = setTimeout(() => window.print(), 60);
        return () => { clearTimeout(t); window.removeEventListener('afterprint', donePrinting); };
    }, [printing, donePrinting]);

    useEffect(() => {
        if (saved) return;
        const warn = (e: BeforeUnloadEvent) => e.preventDefault();
        window.addEventListener('beforeunload', warn);
        return () => window.removeEventListener('beforeunload', warn);
    }, [saved]);

    return (
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-md" data-cta-placement="zone_plan_maker">
            <div className="flex flex-wrap items-center gap-2 border-b border-border p-4 sm:px-6">
                <button type="button" onClick={addRoom} className={btn}><FiPlus aria-hidden="true" /> Room</button>
                {MARKS.map((m) => (
                    <button key={m.kind} type="button" onClick={() => addMark(m.kind)} className={btn}><MarkIcon kind={m.kind} className="h-5 w-5" /> {m.label}</button>
                ))}
                <button type="button" onClick={() => { commit(turnPlan(plan)); setSel(null); }} className={btn}><FiRotateCw aria-hidden="true" /> Turn</button>
                <button type="button" onClick={undo} disabled={!past.length} className={btn}><FiRotateCcw aria-hidden="true" /> Undo</button>
            </div>

            <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_20rem]">
                <div className="bg-hero-background p-3 sm:p-6">
                    <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label="Floors">
                        {plan.floors.map((f, i) => (
                            <button key={i} type="button" aria-pressed={i === floorIndex} onClick={() => { setAt(i); setSel(null); }} className={clsx('min-h-[44px] rounded-full px-4 text-sm font-semibold transition-colors', i === floorIndex ? 'bg-foreground text-background' : 'text-foreground/80 hover:bg-card')}>
                                {f.name || `Floor ${i + 1}`}
                            </button>
                        ))}
                        {plan.floors.length < MAX_FLOORS && (
                            <button type="button" onClick={() => { commit({ ...plan, floors: [...plan.floors, { name: `Floor ${plan.floors.length}`, rooms: [], marks: [] }] }); setAt(plan.floors.length); setSel(null); }} className="inline-flex min-h-[44px] items-center gap-1.5 px-3 text-sm font-semibold text-foreground/80 hover:underline">
                                <FiPlus aria-hidden="true" /> Floor
                            </button>
                        )}
                    </div>
                    <svg
                        ref={svg}
                        viewBox={`-0.2 -0.2 ${plan.cols + 0.4} ${plan.rows + 0.4}`}
                        role="group"
                        aria-label={`Plan of ${floor.name || 'this floor'}`}
                        onPointerDown={onDown}
                        onPointerMove={onMove}
                        onPointerUp={onUp}
                        onPointerCancel={onUp}
                        className="block max-h-[75vh] w-full rounded-xl bg-background sm:cursor-crosshair"
                        style={{ touchAction: 'pan-y' }}
                    >
                        <defs>
                            <pattern id={`${uid}-grid`} width="1" height="1" patternUnits="userSpaceOnUse"><path d="M1 0H0V1" fill="none" style={{ stroke: 'var(--border)' }} strokeWidth="0.05" /></pattern>
                        </defs>
                        <rect width={plan.cols} height={plan.rows} fill={`url(#${uid}-grid)`} />
                        {floor.rooms.map((r) => (
                            <g key={r.id} role="button" tabIndex={0} aria-pressed={sel === r.id} aria-label={`${r.name || 'Room'}, ${r.zone ? `zone ${r.zone}` : 'no zone'}`}
                                onFocus={() => { if (!drag.current) setSel(r.id); }} onKeyDown={(e) => onKey(e, r.id, r.x, r.y)} onPointerDown={(e) => startDrag(e, 'move', r.id, r.x, r.y)}
                                className="cursor-move focus:outline-none">
                                <RoomShape room={r} selected={sel === r.id} />
                            </g>
                        ))}
                        {room && <rect x={room.x} y={room.y} width={room.w} height={room.h} fill="none" style={{ stroke: 'var(--secondary)' }} strokeWidth={0.25} className="pointer-events-none" />}
                        {floor.marks.map((m) => (
                            <g key={m.id} role="button" tabIndex={0} aria-pressed={sel === m.id} aria-label={MARK_LABEL[m.kind]}
                                onFocus={() => { if (!drag.current) setSel(m.id); }} onKeyDown={(e) => onKey(e, m.id, m.x, m.y)} onPointerDown={(e) => startDrag(e, 'move', m.id, m.x, m.y)}
                                className="cursor-move focus:outline-none">
                                <circle cx={m.x} cy={m.y} r={1.5} fill="transparent" />
                                <MarkShape kind={m.kind} x={m.x} y={m.y} selected={sel === m.id} />
                            </g>
                        ))}
                        {room && (
                            <g onPointerDown={(e) => startDrag(e, 'size', room.id, room.w, room.h)} className="cursor-nwse-resize">
                                <circle cx={room.x + room.w} cy={room.y + room.h} r={1.3} fill="transparent" />
                                <circle cx={room.x + room.w} cy={room.y + room.h} r={0.45} style={{ fill: 'var(--background)', stroke: 'var(--secondary)' }} strokeWidth={0.2} />
                            </g>
                        )}
                    </svg>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                        Drag a room to move it. Drag its corner to resize it. Then stand facing the panel and press Turn until the panel&apos;s wall is at the top.
                    </p>
                </div>

                <div className="flex flex-col gap-6 border-t border-border p-5 sm:p-6 lg:border-l lg:border-t-0">
                    {isExample && (
                        <div>
                            <p className="text-foreground">This is an example. Try it, or start your own.</p>
                            <button type="button" onClick={() => load(BLANK_PLAN)} className={clsx(btn, 'mt-3 border-foreground/80')}>Start a blank plan</button>
                        </div>
                    )}
                    {(room || mark) && (
                        <div className="rounded-xl bg-secondary/10 p-4">
                            <div className="flex items-center justify-between gap-3">
                                <h3 className="font-heading text-lg font-bold text-foreground">{room ? 'Room' : mark && MARK_LABEL[mark.kind]}</h3>
                                <button type="button" onClick={remove} className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-foreground/80 hover:underline"><FiTrash2 aria-hidden="true" /> Delete</button>
                            </div>
                            {room ? (
                                <>
                                    <label htmlFor={`${uid}-room`} className="sr-only">Room name</label>
                                    <input id={`${uid}-room`} value={room.name} maxLength={40} placeholder="Room name" autoComplete="off" onChange={(e) => commit(editRoom(plan, room.id, () => ({ name: e.target.value })))} className={field} />
                                    <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Zone for this room">
                                        {plan.zones.map((_, i) => (
                                            <button key={i} type="button" aria-label={`Zone ${i + 1}`} aria-pressed={room.zone === i + 1} onClick={() => commit(editRoom(plan, room.id, () => ({ zone: i + 1 })))}
                                                className={clsx('h-11 w-11 rounded-lg border-2 font-mono font-bold text-foreground', room.zone === i + 1 ? 'border-foreground' : 'border-transparent')} style={{ background: zoneFill(i + 1) }}>{i + 1}</button>
                                        ))}
                                    </div>
                                </>
                            ) : <p className="text-sm text-foreground/80">Drag it into place on the plan.</p>}
                        </div>
                    )}
                    <div>
                        <label htmlFor={`${uid}-building`} className="font-heading font-bold text-foreground">Building</label>
                        <input id={`${uid}-building`} value={plan.building} maxLength={80} autoComplete="off" onChange={(e) => commit({ ...plan, building: e.target.value })} className={clsx(field, 'mt-2')} />
                        <label htmlFor={`${uid}-floor`} className="mt-4 block font-heading font-bold text-foreground">This floor</label>
                        <div className="mt-2 flex gap-2">
                            <input id={`${uid}-floor`} value={floor.name} maxLength={40} autoComplete="off" onChange={(e) => commit(withFloor(plan, (f) => ({ ...f, name: e.target.value })))} className={field} />
                            {plan.floors.length > 1 && (
                                <button type="button" aria-label={`Delete ${floor.name || 'this floor'}`} onClick={() => { commit({ ...plan, floors: plan.floors.filter((f) => f !== floor) }); setAt(0); setSel(null); }} className="h-11 w-11 shrink-0 rounded-lg border border-border text-foreground/80 hover:border-foreground/60"><FiTrash2 aria-hidden="true" className="mx-auto" /></button>
                            )}
                        </div>
                    </div>
                    <fieldset>
                        <legend className="font-heading font-bold text-foreground">Zones</legend>
                        <p className="text-sm text-foreground/70">Use the same numbers and names as the panel.</p>
                        <ol className="mt-3 flex flex-col gap-2">
                            {plan.zones.map((z, i) => (
                                <li key={i} className="flex items-center gap-2">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg font-mono font-bold text-foreground" style={{ background: zoneFill(i + 1) }}>{i + 1}</span>
                                    <input aria-label={`Name of zone ${i + 1}`} value={z} maxLength={40} autoComplete="off" onChange={(e) => commit({ ...plan, zones: plan.zones.map((v, j) => (j === i ? e.target.value : v)) })} className={field} />
                                </li>
                            ))}
                        </ol>
                        <div className="flex gap-5">
                            {plan.zones.length < MAX_ZONES && <button type="button" onClick={() => commit({ ...plan, zones: [...plan.zones, ''] })} className={link}>Add a zone</button>}
                            {plan.zones.length > 1 && !plan.floors.some((f) => f.rooms.some((r) => r.zone === plan.zones.length)) && (
                                <button type="button" onClick={() => commit({ ...plan, zones: plan.zones.slice(0, -1) })} className={link}>Remove zone {plan.zones.length}</button>
                            )}
                        </div>
                    </fieldset>
                </div>
            </div>

            <div className="grid gap-6 border-t border-border p-5 sm:p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                <div aria-live="polite">
                    {issues.length ? (
                        <>
                            <p className="font-heading font-bold text-foreground">Before you print</p>
                            <ul className="mt-1 list-disc space-y-1 pl-5 text-foreground/80">{issues.map((i) => <li key={i}>{i}</li>)}</ul>
                        </>
                    ) : <p className="flex items-center gap-2 font-semibold text-foreground"><FiCheck aria-hidden="true" className="text-success" /> Nothing is missing. Now walk the building and check it.</p>}
                    {note && <p role="alert" className="mt-2 text-error">{note}</p>}
                </div>
                <div className="flex flex-col gap-1 md:items-end">
                    <button type="button" data-cta="zone_plan_print" onClick={() => { setSel(null); setPrinting(true); }} className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-secondary px-7 font-heading font-bold text-white transition-opacity hover:opacity-90">
                        <FiPrinter aria-hidden="true" /> Print or save as PDF
                    </button>
                    <div className="flex flex-wrap justify-center gap-x-5">
                        <button type="button" onClick={saveFile} className={link}>Save to edit later</button>
                        <button type="button" onClick={() => file.current?.click()} className={link}>Open a saved plan</button>
                        <input ref={file} type="file" accept=".json,application/json" aria-label="Open a saved plan" className="hidden" onChange={(e) => { openFile(e.target.files?.[0]); e.target.value = ''; }} />
                    </div>
                </div>
            </div>
            {printing && createPortal(<PrintSheets plan={plan} />, document.body)}
        </div>
    );
};

const PRINT_CSS = `
.zone-print { display: none; }
@media print {
  @page { size: A4 landscape; margin: 9mm; }
  body > *:not(.zone-print) { display: none !important; }
  .zone-print { display: block; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
  .zone-sheet { height: 190mm; break-inside: avoid; }
  .zone-sheet + .zone-sheet { break-before: page; }
}`;

const PrintSheets: React.FC<{ plan: ZonePlan }> = ({ plan }) => (
    <div className="zone-print bg-background text-foreground">
        <style>{PRINT_CSS}</style>
        {plan.floors.filter((f) => f.rooms.length || f.marks.length).map((f, i) => {
            const xs = [...f.rooms.flatMap((r) => [r.x, r.x + r.w]), ...f.marks.flatMap((m) => [m.x - 2, m.x + 2])];
            const ys = [...f.rooms.flatMap((r) => [r.y, r.y + r.h]), ...f.marks.flatMap((m) => [m.y - 1, m.y + 2])];
            const [x0, x1, y0, y1] = [Math.min(...xs) - 0.2, Math.max(...xs) + 0.2, Math.min(...ys) - 0.2, Math.max(...ys) + 0.2];
            const zones = plan.zones.map((name, z) => ({ n: z + 1, name })).filter((z) => f.rooms.some((r) => r.zone === z.n));
            const kinds = MARKS.filter((m) => f.marks.some((k) => k.kind === m.kind));
            return (
                <section key={i} className="zone-sheet flex flex-col">
                    <header className="flex items-end justify-between border-b-2 border-foreground pb-2">
                        <p className="font-heading text-2xl font-bold">{plan.building || 'Fire alarm zone plan'}</p>
                        <p className="text-lg font-semibold">{plan.building && 'Fire alarm zone plan'}{plan.building && f.name && ', '}{f.name}</p>
                    </header>
                    <div className="flex min-h-0 flex-1 gap-6 py-4">
                        <svg viewBox={`${x0} ${y0} ${x1 - x0} ${y1 - y0}`} className="h-full min-w-0 flex-1">
                            {f.rooms.map((r) => <RoomShape key={r.id} room={r} />)}
                            {f.marks.map((m) => <MarkShape key={m.id} kind={m.kind} x={m.x} y={m.y} />)}
                        </svg>
                        <div className="w-[58mm] shrink-0">
                            <p className="font-heading text-lg font-bold">Zones</p>
                            <ul className="mt-2 space-y-1.5">
                                {zones.map((z) => (
                                    <li key={z.n} className="flex items-center gap-2 leading-tight">
                                        <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-foreground font-bold" style={{ background: zoneFill(z.n) }}>{z.n}</span>{z.name}
                                    </li>
                                ))}
                            </ul>
                            <ul className="mt-5 space-y-1.5">
                                {kinds.map((k) => <li key={k.kind} className="flex items-center gap-2"><MarkIcon kind={k.kind} className="h-7 w-7" />{k.kind === 'panel' ? 'Fire alarm panel: you are here' : k.label}</li>)}
                            </ul>
                        </div>
                    </div>
                    <footer className="flex justify-between border-t border-border pt-2 text-xs text-foreground/70">
                        <span>Drawn {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}. Not to scale. Update it when the building or the zones change.</span>
                        <span>Made free at opscel.com/templates</span>
                    </footer>
                </section>
            );
        })}
    </div>
);

export default ZonePlanMaker;
