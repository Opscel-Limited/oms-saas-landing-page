/**
 * The category finder on /tools/fire-alarm-category-finder. Sources (checked 2027-01-02):
 * - BS 5839-1:2025 clauses 4 and 7 and Annex A, in our own words.
 * - Fire Industry Association, guidance on selecting a category, version 2, January 2026.
 * - Approved Document B volume 2, 2.41: L1 for residential care homes in England.
 * The standard gives typical categories only, so this must never say "you need".
 */
export type Code = 'M' | 'L1' | 'L2' | 'L3' | 'L4' | 'L5' | 'P1' | 'P2';
export type Building = 'work' | 'sleep' | 'pub' | 'school' | 'hospital' | 'clinic' | 'care' | 'assembly' | 'shopping' | 'transport';
export type Reason = 'phased' | 'doors' | 'inner' | 'escape' | 'unseen';

export const CODES: Code[] = ['M', 'L1', 'L2', 'L3', 'L4', 'L5', 'P1', 'P2'];

export const CATEGORY: Record<Code, { where: string; aim: string; spec?: string }> = {
    M: { where: 'None. People raise the alarm with call points', aim: 'Buildings where nobody sleeps and a fire would soon be noticed' },
    L1: { where: 'Everywhere, except low-risk spots such as most toilets and small cupboards', aim: 'The earliest warning, so people have the most time to get out' },
    L2: { where: 'The same as L3, plus other rooms where a fire is more likely or more dangerous', aim: 'As L3, with early warning for people asleep and in high-risk rooms', spec: 'The extra rooms to protect beyond L3, and the type of detector in them.' },
    L3: { where: 'Escape routes, and the rooms that open onto them', aim: 'Getting everyone outside the room on fire out before smoke blocks the way', spec: 'The type of detector in the rooms that open onto escape routes.' },
    L4: { where: 'Corridors, stairs and other shared escape routes', aim: 'Warning people of smoke in the escape routes' },
    L5: { where: 'Only the places needed to deal with one particular risk', aim: 'A specific safety problem, such as a room reached through another room', spec: 'Exactly which areas L5 covers, and the type of detector.' },
    P1: { where: 'Everywhere, with the same few exceptions as L1', aim: 'Getting firefighters there fast, to protect the building and contents' },
    P2: { where: 'Chosen areas where a fire is likely or would cost the most', aim: 'Protecting the parts of the building that matter most', spec: 'Exactly which areas P2 covers, and the type of detector.' },
};

/** The example building in the drawing. "onto" rooms open onto the corridor; "inner" ones don't. */
export const ROOMS = [
    { id: 'office', name: 'Office', x: 0, y: 0, w: 6, h: 6 },
    { id: 'meeting', name: 'Meeting', x: 6, y: 0, w: 5, h: 6 },
    { id: 'kitchen', name: 'Kitchen', x: 11, y: 0, w: 5, h: 6 },
    { id: 'pantry', name: 'Pantry', x: 16, y: 0, w: 4, h: 6 },
    { id: 'corridor', name: 'Corridor', x: 0, y: 6, w: 20, h: 2.5 },
    { id: 'stairs', name: 'Stairs', x: 20, y: 0, w: 4, h: 8.5 },
    { id: 'lounge', name: 'Lounge', x: 0, y: 8.5, w: 8, h: 5.5 },
    { id: 'reception', name: 'Reception', x: 8, y: 8.5, w: 6, h: 5.5 },
    { id: 'store', name: 'Store', x: 14, y: 8.5, w: 5, h: 5.5 },
    { id: 'plant', name: 'Plant', x: 19, y: 8.5, w: 5, h: 5.5 },
] as const;
type RoomId = (typeof ROOMS)[number]['id'];

const ROUTES: RoomId[] = ['corridor', 'stairs'];
const ONTO: RoomId[] = ['office', 'meeting', 'kitchen', 'lounge', 'reception', 'store'];
const ALL: RoomId[] = ROOMS.map((r) => r.id);
const COVER: Record<Code, RoomId[]> = {
    M: [], L1: ALL, L2: [...ROUTES, ...ONTO, 'plant'], L3: [...ROUTES, ...ONTO], L4: ROUTES, L5: ['kitchen'], P1: ALL, P2: ['store', 'plant'],
};
export const covered = (codes: Code[]) => new Set<RoomId>(codes.flatMap((c) => COVER[c]));
/** L1 to L4 include call points. L5 and P only have them when combined with M. */
export const hasCallPoints = (codes: Code[]) => codes.some((c) => ['M', 'L1', 'L2', 'L3', 'L4'].includes(c));

export const BUILDINGS: [Building, string][] = [
    ['work', 'Office, shop, factory, warehouse or restaurant'],
    ['sleep', 'Hotel, hostel, student housing or HMO'],
    ['care', 'Residential care home'],
    ['hospital', 'Hospital'],
    ['clinic', 'Clinic or health centre, no beds'],
    ['school', 'School'],
    ['pub', 'Large pub'],
    ['assembly', 'Cinema, theatre, nightclub, museum or leisure centre'],
    ['shopping', 'Covered shopping centre'],
    ['transport', 'Station or terminal'],
];

/** A second question for some buildings. */
export const FOLLOW_UP: Partial<Record<Building, string>> = {
    pub: 'Does anyone sleep there?',
    school: 'Is part of it used while the rest is empty, such as evening classes?',
    assembly: 'Can it hold 300 people or more?',
};

export const REASONS: [Reason, string][] = [
    ['phased', 'People leave in stages, not all at once'],
    ['doors', 'The alarm has to release doors held open, or set off other fire safety equipment'],
    ['inner', 'There is a room you can only reach through another room, with no clear view into it'],
    ['escape', 'The escape routes fall short of normal guidance'],
    ['unseen', 'A fire in an empty area could block the way out before anyone noticed'],
];

export interface ICategoryAnswers { building?: Building; more?: boolean; reasons: Reason[]; property: 'no' | 'some' | 'all' }
export interface ICategoryResult { options: Code[][]; why: string; notes: string[] }

const BASE: Record<Building, (more: boolean) => { options: Code[]; why: string; notes?: string[] }> = {
    work: () => ({ options: ['M'], why: 'Nobody sleeps there, and people usually notice a fire quickly. Call points and sounders are normally enough to meet the law.', notes: ['If anyone sleeps in the building, this answer doesn’t apply.'] }),
    sleep: () => ({ options: ['L1', 'L2'], why: 'A fire almost anywhere could trap people who are asleep, so detectors usually go in most rooms. In practice there is little between L1 and L2 here.', notes: ['Use smoke, multi-sensor or carbon monoxide detectors in bedrooms. Heat detectors are too slow to protect someone asleep.', 'An HMO may need alarms to BS 5839-6 as well, or instead.'] }),
    care: () => ({ options: ['L1'], why: 'Residents may be asleep and need help to leave, so staff need the earliest warning from every room.', notes: ['Building guidance in England also asks for L1 in new care homes.', 'The system should be addressable if more than ten people can sleep there.'] }),
    hospital: () => ({ options: ['L1'], why: 'Patients may be asleep or need help to leave, so detection covers the whole building, sometimes with small agreed exceptions.', notes: ['Health guidance sets the detail: HTM 05-03 Part B in England and Wales, SHTM 82 in Scotland.', 'The system should be addressable if more than ten people can sleep there.'] }),
    clinic: () => ({ options: ['L2', 'L3'], why: 'Nobody sleeps there, but some patients may need more time to leave.', notes: ['Health guidance sets the detail: HTM 05-03 Part B in England and Wales, SHTM 82 in Scotland.'] }),
    school: () => ({ options: ['M'], why: 'Call points and sounders are the usual starting point. The fire risk assessment decides if it needs more.', notes: ['Many schools add P2 because of the risk of arson.', 'This doesn’t cover small single-storey schools with fewer than 160 pupils. Ask the fire risk assessor about those.'] }),
    pub: (more) => (more
        ? { options: ['L2'], why: 'Someone asleep upstairs might not notice a fire in the bar or kitchen until it is too late.', notes: ['Use smoke, multi-sensor or carbon monoxide detectors in bedrooms. Heat detectors are too slow to protect someone asleep.'] }
        : { options: ['M'], why: 'Nobody sleeps there, and people usually notice a fire quickly.', notes: ['Insurers often ask for P2 as well, above all where the kitchen has fryers or ovens.'] }),
    assembly: (more) => (more
        ? { options: ['L1', 'L2', 'L3', 'L4'], why: 'It depends on the building. Large or complex ones often have L1.' }
        : { options: ['M'], why: 'In a smaller venue, call points and sounders are usually enough.' }),
    shopping: () => ({ options: ['L1', 'L2', 'L3'], why: 'It is worked out for each centre, often as part of a wider fire safety design.' }),
    transport: () => ({ options: ['M'], why: 'Call points, with detectors only where a particular risk needs them.' }),
};

/** Null until there are enough answers. */
export function findCategory({ building, more, reasons, property }: ICategoryAnswers): ICategoryResult | null {
    if (!building || (FOLLOW_UP[building] && more === undefined)) return null;
    const base = BASE[building](!!more);
    const notes = [...(base.notes ?? [])];
    const has = (r: Reason) => reasons.includes(r);
    let why = base.why;
    let options: Code[][] = base.options.map((c) => [c]);

    if (has('phased')) {
        if (base.options.includes('M')) why = 'When people leave in stages, those still inside depend on early warning of smoke near their escape route. L3 is the usual choice.';
        options = base.options.includes('M') ? [['L3']] : options.filter(([c]) => c !== 'L4');
    }

    const local = has('doors') || has('inner') || has('escape') || building === 'transport';
    const unseen = has('unseen') || (building === 'school' && !!more);
    if (options[0][0] === 'M' && (local || unseen)) {
        options = local ? [['M', 'L5']] : [['M', 'L4'], ['M', 'L5']];
        if (building !== 'transport') why = `Call points and sounders are the usual starting point here. ${local ? 'L5 adds detectors just where your answers show a risk.' : 'L4 adds detectors in the escape routes. L5 adds them only where the risk is.'}`;
    } else if (options.some(([c]) => c !== 'L1') && (local || unseen)) {
        notes.unshift('Ask the designer to show how the risks you ticked are covered. An L5 part may need adding.');
    }
    if (has('inner')) notes.push('For a room reached through another, the detector goes in the room you pass through.');

    if (property !== 'no') {
        const p: Code = property === 'all' ? 'P1' : 'P2';
        options = options.map((o) => [...o, p]);
        notes.push(`${p} is there to protect the building and contents. Ask the insurer to confirm what they want covered.`);
    }
    return { options, why, notes };
}
