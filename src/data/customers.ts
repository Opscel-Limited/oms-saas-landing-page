// Contractors using Opscel, shown in the "Trusted by" strip (owner-confirmed
// customers, 2026-12-03). A customer appears once its `logo` is set: a flat
// transparent .webp pair under public/images/customers/, made with
//   npx tsx scripts/customer-logo.ts <source image> <slug> [--crop …] [--tolerance …]
// which prints the trimmed size to copy into `w` and `h` (the strip uses it to
// give every logo the same visual weight, whatever its shape).

export interface ICustomer {
    name: string;
    /** Base path without suffix, e.g. '/images/customers/synergy-fire'. null = no logo yet. */
    logo: string | null;
    /** Trimmed logo size in px, from the script's output. */
    w: number;
    h: number;
    /** For a mark without the company name in it: the name is set beside it. */
    label?: string;
}

export const customers: ICustomer[] = [
    { name: 'Synergy Fire', logo: '/images/customers/synergy-fire', w: 86, h: 136 },
    { name: 'Salus Fire', logo: '/images/customers/salus-fire', w: 304, h: 319, label: 'Salus Fire' },
    { name: 'WM Fire Safety', logo: '/images/customers/wm-fire-safety', w: 498, h: 289 },
    { name: 'Infinity Fire & Security', logo: '/images/customers/infinity-fire', w: 419, h: 289 },
    // Logo printed on a bell box: cropped to the name (--crop 128,140,540,262 --tolerance 260).
    { name: 'Middlesex Alarms', logo: '/images/customers/middlesex-alarms', w: 531, h: 262 },
];

// The strip looks thin with one or two logos, so it waits for three.
export const MIN_LOGOS = 3;

export const customersWithLogos = customers.filter((c): c is ICustomer & { logo: string } => !!c.logo);
