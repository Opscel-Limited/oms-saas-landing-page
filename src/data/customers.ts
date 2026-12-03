// Contractors using Opscel, shown in the "Trusted by" strip (owner-confirmed
// customers, 2026-12-03). A customer appears only once its `logo` is set:
// a single-colour transparent .webp under public/images/customers/, made with
//   npx tsx scripts/customer-logo.ts <source image> <slug>
// which strips the background and outputs white (dark band) + grey (light) versions.

export interface ICustomer {
    name: string;
    /** Base path without suffix, e.g. '/images/customers/synergy-fire'. null = no logo yet. */
    logo: string | null;
}

export const customers: ICustomer[] = [
    { name: 'Synergy Fire', logo: '/images/customers/synergy-fire' },
    { name: 'Salus Fire', logo: null },
    { name: 'WM Fire Safety', logo: null },
    { name: 'Infinity Fire', logo: null },
    { name: 'Middlesex Alarms', logo: null },
];

// The strip looks thin with one or two logos, so it waits for three.
export const MIN_LOGOS = 3;

export const customersWithLogos = customers.filter((c): c is ICustomer & { logo: string } => !!c.logo);
