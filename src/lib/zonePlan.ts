/**
 * The zone plan maker on /templates/fire-alarm-zone-plan. Positions are in grid squares.
 * What it checks for comes from BS 5839-1:2025 clauses 12.1 and 22.2.5 and the FIA's zone plan bulletin.
 */
export type MarkKind = 'panel' | 'entrance' | 'stairs';
export interface PlanRoom { id: number; x: number; y: number; w: number; h: number; zone: number; name: string }
export interface PlanMark { id: number; kind: MarkKind; x: number; y: number }
export interface PlanFloor { name: string; rooms: PlanRoom[]; marks: PlanMark[] }
/** zones[0] is the name of zone 1. */
export interface ZonePlan { building: string; cols: number; rows: number; floors: PlanFloor[]; zones: string[] }

export const MAX_ZONES = 20;
export const MAX_FLOORS = 10;
const LONG = 28;
const SHORT = 18;

export const MARK_LABEL: Record<MarkKind, string> = { panel: 'You are here', entrance: 'Way in', stairs: 'Stairs' };

// Light fills, so the dark text on them stays readable and prints cheaply.
export const zoneFill = (zone: number) => (zone > 0 ? `hsl(${Math.round((210 + (zone - 1) * 137.5) % 360)} 75% ${zone % 2 ? 80 : 76}%)` : 'var(--background)');

export const BLANK_PLAN: ZonePlan = { building: '', cols: LONG, rows: SHORT, floors: [{ name: 'Ground floor', rooms: [], marks: [] }], zones: ['', ''] };

export const EXAMPLE_PLAN: ZonePlan = {
    building: 'Example Care Home',
    cols: LONG,
    rows: SHORT,
    zones: ['Entrance and offices', 'Lounge and dining', 'Kitchen and laundry', 'Main stairs', 'First floor bedrooms'],
    floors: [
        {
            name: 'Ground floor',
            rooms: [
                { id: 1, x: 1, y: 1, w: 7, h: 6, zone: 1, name: 'Office' },
                { id: 2, x: 8, y: 1, w: 6, h: 9, zone: 1, name: 'Entrance hall' },
                { id: 3, x: 1, y: 7, w: 7, h: 3, zone: 1, name: 'Staff room' },
                { id: 4, x: 14, y: 1, w: 4, h: 6, zone: 4, name: 'Stairs' },
                { id: 5, x: 18, y: 1, w: 9, h: 9, zone: 2, name: 'Lounge' },
                { id: 6, x: 14, y: 7, w: 4, h: 3, zone: 2, name: 'Store' },
                { id: 7, x: 1, y: 10, w: 26, h: 2, zone: 2, name: 'Corridor' },
                { id: 8, x: 1, y: 12, w: 8, h: 5, zone: 3, name: 'Laundry' },
                { id: 9, x: 9, y: 12, w: 8, h: 5, zone: 3, name: 'Kitchen' },
                { id: 10, x: 17, y: 12, w: 10, h: 5, zone: 2, name: 'Dining room' },
            ],
            marks: [
                { id: 11, kind: 'panel', x: 9.5, y: 1 },
                { id: 12, kind: 'entrance', x: 13, y: 1 },
                { id: 13, kind: 'stairs', x: 16, y: 6 },
                { id: 14, kind: 'entrance', x: 1, y: 11 },
            ],
        },
        {
            name: 'First floor',
            rooms: [
                { id: 15, x: 1, y: 1, w: 7, h: 9, zone: 5, name: 'Bedrooms 1 to 4' },
                { id: 16, x: 8, y: 1, w: 6, h: 9, zone: 5, name: 'Bathrooms' },
                { id: 17, x: 14, y: 1, w: 4, h: 9, zone: 4, name: 'Stairs' },
                { id: 18, x: 18, y: 1, w: 9, h: 9, zone: 5, name: 'Bedrooms 5 to 8' },
                { id: 19, x: 1, y: 10, w: 26, h: 2, zone: 5, name: 'Corridor' },
                { id: 20, x: 1, y: 12, w: 26, h: 5, zone: 5, name: 'Bedrooms 9 to 16' },
            ],
            marks: [{ id: 21, kind: 'stairs', x: 16, y: 7.5 }],
        },
    ],
};

export const nextId = (plan: ZonePlan) => 1 + Math.max(0, ...plan.floors.flatMap((f) => [...f.rooms, ...f.marks].map((i) => i.id)));

/** A quarter turn clockwise, for every floor, so the plan can match what you see facing the panel. */
export const turnPlan = (plan: ZonePlan): ZonePlan => ({
    ...plan,
    cols: plan.rows,
    rows: plan.cols,
    floors: plan.floors.map((f) => ({
        ...f,
        rooms: f.rooms.map((r) => ({ ...r, x: plan.rows - r.y - r.h, y: r.x, w: r.h, h: r.w })),
        marks: f.marks.map((m) => ({ ...m, x: plan.rows - m.y, y: m.x })),
    })),
});

export const clamp = (n: number, min: number, max: number) => Math.min(Math.max(n, min), Math.max(min, max));

/** The first gap a new room fits in, or the top left corner if there is none. */
export const freeSpot = (plan: ZonePlan, floor: PlanFloor, w: number, h: number) => {
    for (let y = 1; y + h < plan.rows; y++) {
        for (let x = 1; x + w < plan.cols; x++) {
            if (floor.rooms.every((r) => x >= r.x + r.w || x + w <= r.x || y >= r.y + r.h || y + h <= r.y)) return { x, y };
        }
    }
    return { x: 0, y: 0 };
};

const list = (n: number[]) => (n.length < 2 ? n.join('') : `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`);

/** What is still missing from the plan, in plain words. Empty when nothing is. */
export const planIssues = (plan: ZonePlan): string[] => {
    const rooms = plan.floors.flatMap((f) => f.rooms);
    const marks = plan.floors.flatMap((f) => f.marks);
    if (!rooms.length) return ['Add the first room.'];
    const issues: string[] = [];
    if (!marks.some((m) => m.kind === 'panel')) issues.push('Mark where the panel is.');
    if (!marks.some((m) => m.kind === 'entrance')) issues.push('Mark every way in to the building.');
    if (plan.floors.length > 1 && !marks.some((m) => m.kind === 'stairs')) issues.push('Mark the stairs on each floor.');
    const noZone = rooms.filter((r) => !r.zone).length;
    if (noZone) issues.push(noZone === 1 ? '1 room has no zone.' : `${noZone} rooms have no zone.`);
    const used = plan.zones.map((_, i) => i + 1).filter((z) => rooms.some((r) => r.zone === z));
    const unnamed = used.filter((z) => !plan.zones[z - 1].trim());
    if (unnamed.length) issues.push(`Name zone ${list(unnamed)}.`);
    // Stairwells and lift shafts are a zone of their own, so they run through every floor.
    const shaft = (z: number) => rooms.filter((r) => r.zone === z).every((r) => /\b(stair|lift)/i.test(r.name));
    const tall = used.filter((z) => !shaft(z) && plan.floors.filter((f) => f.rooms.some((r) => r.zone === z)).length > 1);
    if (tall.length) issues.push(`Zone ${list(tall)} ${tall.length > 1 ? 'are' : 'is'} on more than one floor. That is only right for a stairwell or lift shaft, or if the whole building is 300 m² or less.`);
    return issues;
};

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '');
const num = (v: unknown, min: number, max: number) => (typeof v === 'number' && Number.isFinite(v) ? clamp(v, min, max) : min);

/** Reads a saved plan file. Returns null if it isn't one; ignores anything it doesn't know. */
export const parsePlan = (json: string): ZonePlan | null => {
    try {
        const d = JSON.parse(json);
        if (d?.app !== 'opscel-zone-plan' || !Array.isArray(d.floors) || !d.floors.length || !Array.isArray(d.zones)) return null;
        const turned = d.cols === SHORT;
        const cols = turned ? SHORT : LONG;
        const rows = turned ? LONG : SHORT;
        const zones: string[] = d.zones.slice(0, MAX_ZONES).map((z: unknown) => text(z, 40));
        if (!zones.length) zones.push('');
        let id = 0;
        const floors: PlanFloor[] = d.floors.slice(0, MAX_FLOORS).map((f: Partial<PlanFloor>) => ({
            name: text(f?.name, 40),
            rooms: (Array.isArray(f?.rooms) ? f.rooms : []).slice(0, 300).map((r) => {
                const w = Math.round(num(r?.w, 1, cols));
                const h = Math.round(num(r?.h, 1, rows));
                return { id: ++id, w, h, x: Math.round(num(r?.x, 0, cols - w)), y: Math.round(num(r?.y, 0, rows - h)), zone: Math.round(num(r?.zone, 0, zones.length)), name: text(r?.name, 40) };
            }),
            marks: (Array.isArray(f?.marks) ? f.marks : []).slice(0, 100)
                .filter((m) => m && Object.prototype.hasOwnProperty.call(MARK_LABEL, m.kind))
                .map((m) => ({ id: ++id, kind: m.kind, x: num(m.x, 0, cols), y: num(m.y, 0, rows) })),
        }));
        return { building: text(d.building, 80), cols, rows, floors, zones };
    } catch {
        return null;
    }
};

export const planFile = (plan: ZonePlan) => JSON.stringify({ app: 'opscel-zone-plan', ...plan }, null, 1);
