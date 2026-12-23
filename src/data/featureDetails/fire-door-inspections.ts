import { IFeatureDetail } from '@/types';

export const fireDoorInspectionsDetail: IFeatureDetail = {
    slug: 'fire-door-inspections',
    title: 'Inspect Every Fire Door. Show Each One in the Report.',
    subtitle: 'Fire Door Inspections',
    metaTitle: 'Fire Door Inspection Software: Floor Plans and Reports',
    metaDescription: 'Keep a register of every fire door, pin each one on the floor plan, inspect on the phone, and send a report with photos and an action plan.',
    heroDescription: 'Keep a register of the doors in each block and put every one on the floor plan. Your engineers inspect from their phone, and the finished sheet becomes a report the responsible person can act on.',
    iconId: 'icon-track-equipment',

    sections: [
        {
            eyebrow: 'The Block',
            title: 'Set Up the Block Once',
            description: 'Add the doors, upload the floor plans and drop a numbered pin on each door. Every inspection after that starts from the same doors and the same plans.',
            bullets: [
                'Add doors one at a time or import them from a spreadsheet',
                'Use an image or a PDF for the plans, one floor per page',
                'Pins change colour with each door\'s last result'
            ],
            mockup: 'fire-door-plan'
        },
        {
            eyebrow: 'On Site',
            title: 'Your Engineer Just Works Through the Doors',
            description: 'Every door at the site is already on the phone. The engineer opens one from the list or taps its pin, answers the checklist, records the gaps and photographs any fault.',
            bullets: [
                'One tap passes the core checks on a door that is clearly fine',
                'The self-closer is always left for the engineer to answer',
                'Each photo is labelled with the fault it shows'
            ],
            mockup: 'fire-door-phone-row'
        },
        {
            eyebrow: 'The Report',
            title: 'A Report Your Client Can Follow Door by Door',
            description: 'The report has the full door schedule, the findings with photos and an action plan by priority. Floor plan pages at the back show where each door is and how it did.',
            bullets: [
                'Doors you couldn\'t get to are listed with the reason and the steps taken',
                'Numbered pins match the key under each plan',
                'The client\'s signature, or why they couldn\'t sign'
            ],
            mockup: 'fire-door-report'
        }
    ],

    stats: [
        { value: '1,000 doors', label: 'Included in the Business plan' },
        { value: '3 and 12 months', label: 'Default intervals for communal doors and flat entrance doors. Change them for any door' },
        { value: '10 photos', label: 'For each door, labelled with the fault they show' }
    ],

    howItWorksSteps: [
        { stepNumber: 1, title: 'Add the Doors and Plans', description: 'Give each door a reference, location, function and rating, then place it on the floor plan. Engineers can also place doors from the phone as they walk the building.' },
        { stepNumber: 2, title: 'Book the Inspection', description: 'Create a job with the Fire Door Inspection service type, or run it from a service contract for repeat visits. The doors load onto the sheet for you.' },
        { stepNumber: 3, title: 'Inspect and Sign', description: 'The engineer records a result for each door, adds photos and sets a priority where work is needed. The client can sign on the phone.' },
        { stepNumber: 4, title: 'Send the Report, Quote the Work', description: 'Completing the sheet creates the report and raises a defect for each door that needs work. Bundle those defects into one remedial quote.' }
    ],

    featureHighlights: [
        { iconId: 'icon-deficiency-log', title: 'Failed Doors Become Quotes', description: 'Each door that needs work becomes a defect with the engineer\'s notes and photos, ready for the office to quote.' },
        { iconId: 'icon-price-tag', title: 'A Schedule of Remedial Work', description: 'Engineers pick the work each failed door needs from your product list. Download the schedule in Excel and send it to a contractor to price.' },
        { iconId: 'icon-job-workflow', title: 'Works Without Signal', description: 'Open the job and its plans once with a signal. After that, results, photos and pins save on the phone and send when it is back online.' },
        { iconId: 'icon-gps-checkin', title: 'Scan a Door to Place It', description: 'Scan the door\'s tag, tap where it is on the plan and save. Then scan the next one and carry on down the corridor.' },
        { iconId: 'icon-user-roles', title: 'No Access? It\'s on Record', description: 'The engineer gives the reason and the steps taken. The door stays due, because an attempt isn\'t an inspection.' },
        { iconId: 'icon-compliance-shield', title: 'Your Engineer Makes the Call', description: 'A gap outside the usual range shows a warning to check the door\'s certificate. Opscel never fails a door by itself.' }
    ],

    faq: [
        {
            question: 'Which plan includes fire door inspections?',
            answer: 'The Business plan, because the doors and floor plans are part of the asset register. The first 1,000 fire doors on your register are included. After that it is £2.50 + VAT a month for each 100 doors, or part of 100.'
        },
        {
            question: 'Does it help with Regulation 10 checks?',
            answer: 'Yes. In England, Regulation 10 of the Fire Safety (England) Regulations 2022 covers residential buildings over 11 metres with two or more homes. Communal fire doors must be checked every 3 months, and best endeavours used to check flat entrance doors every 12 months. Opscel starts each door on those intervals, and the report says whether the checks are likely to apply, based on the building height and premises type you enter.'
        },
        {
            question: 'Can I import the doors I already have?',
            answer: 'Yes. Import them from a spreadsheet with the asset import, then place each one on its floor plan.'
        },
        {
            question: 'Does it work with no signal?',
            answer: 'Yes, once the job and its floor plans have been opened with a signal. Results, photos, pins and signatures wait on the phone and send when it is back online.'
        },
        {
            question: 'Will Opscel fail a door automatically?',
            answer: 'No. A gap reading outside the usual range is a warning to check against the door\'s own certificate. The result for each door is always your engineer\'s decision.'
        },
        {
            question: 'What does the client receive?',
            answer: 'A Fire Door Inspection Report as a PDF. It has a summary, every door with its result, the findings with photos, an action plan by priority, a list of doors with no access, signatures and a plan page for each floor.'
        }
    ],

    ctaText: 'Start free trial',
    ctaUrl: 'https://app.opscel.com/handler/sign-up'
};
