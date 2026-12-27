/**
 * Which electrical certificate a job needs. Sources (checked 2026-12-27):
 * - IET model forms for BS 7671 (EIC and Minor Works notes): new circuits and
 *   consumer unit changes need an EIC; Minor Works is for work with no new circuit.
 * - NICEIC, "Appropriate use of Minor Works Certificates": one form per circuit.
 * - Building Regulations 2010, regulation 12(6A) and "special location": what is
 *   notifiable in homes in England.
 */
export type PickerWork = 'new' | 'board' | 'change' | 'replace' | 'inspect';

export interface IPickerAnswers {
    work?: PickerWork;
    /** More than one existing circuit was changed. */
    several?: boolean;
    /** In the space around a bath or shower, or a room with a pool or sauna heater. */
    special?: boolean;
}

export interface IPickerResult {
    short: 'EIC' | 'Minor Works' | 'EICR';
    name: string;
    why: string;
    facts: [string, string][];
    link: { href: string; label: string };
}

const EIC = {
    short: 'EIC' as const,
    name: 'Electrical Installation Certificate (EIC)',
    link: { href: '/features/certificates', label: 'Fill in an EIC on your phone with Opscel' },
};
const EIC_SIGNS: [string, string] = ['Who signs', 'The people responsible for design, construction, and inspection and testing. One person can sign for all three.'];
const MINOR = {
    short: 'Minor Works' as const,
    name: 'Minor Electrical Installation Works Certificate',
    link: { href: '/templates/minor-works-certificate', label: 'Get the free Minor Works form' },
};
const NOT_NOTIFIABLE = 'Usually no.';

/** Null until there are enough answers. */
export function pickCertificate({ work, several, special }: IPickerAnswers): IPickerResult | null {
    switch (work) {
        case 'new':
            return {
                ...EIC,
                why: 'Any new circuit needs an EIC, even if it feeds a single point such as a shower or an EV charger.',
                facts: [['How many', 'One for the job, with its schedules of inspections and test results.'], EIC_SIGNS, ['Notifiable in a home in England?', 'Yes, a new circuit is notifiable.']],
            };
        case 'board':
            return {
                ...EIC,
                why: 'The Minor Works form isn\'t meant for replacing a consumer unit or distribution board.',
                facts: [['How many', 'One for the job, with its schedules of inspections and test results.'], EIC_SIGNS, ['Notifiable in a home in England?', 'Yes, replacing a consumer unit is notifiable.']],
            };
        case 'change':
            if (several === undefined || special === undefined) return null;
            return {
                ...MINOR,
                why: 'You added to or changed an existing circuit without installing a new one.',
                facts: [
                    ['How many', several ? 'One for each circuit you worked on.' : 'One.'],
                    ['Who signs', 'The person responsible for the work.'],
                    ['Notifiable in a home in England?', special ? 'Yes, changes to a circuit in that space are notifiable.' : 'No, as long as there is no new circuit or consumer unit.'],
                ],
            };
        case 'replace':
            return {
                ...MINOR,
                why: 'Swapping a socket, switch or light for a similar one is usually treated as maintenance, so a certificate is often not required. The Minor Works form covers it, and gives you a record of the tests.',
                facts: [['How many', 'One for each circuit you worked on.'], ['Who signs', 'The person responsible for the work.'], ['Notifiable in a home in England?', NOT_NOTIFIABLE]],
            };
        case 'inspect':
            return {
                short: 'EICR',
                name: 'Electrical Installation Condition Report (EICR)',
                why: 'It reports on the condition of what is already there. It can\'t certify work you have just done.',
                facts: [['How many', 'One for the installation you inspected.'], ['Who signs', 'The person who inspected it, and the person authorising the report.'], ['Notifiable in a home in England?', 'No, an inspection on its own isn\'t building work.']],
                link: { href: '/templates/eicr', label: 'Get the free EICR form' },
            };
        default:
            return null;
    }
}
