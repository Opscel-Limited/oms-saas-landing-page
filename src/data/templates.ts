import { IFAQ } from '@/types';

// Free certificate templates at /templates. The PDFs are ungated (see
// SEO_CONTENT_STRATEGY.md) and built by scripts/build-templates.py.
// Regulatory statements: sources are listed per template.

export interface ITemplate {
    slug: string;
    name: string;
    metaTitle: string;
    metaDescription: string;
    /** Direct answer, first thing on the page. */
    intro: string;
    file: string;
    standard: string;
    /** What the PDF contains, in the order it is filled in. */
    parts: { title: string; body: string }[];
    sections: { title: string; paragraphs: string[]; table?: { head: string[]; rows: string[][] } }[];
    product: { title: string; body: string; href: string; label: string; /** A sample made in Opscel, example data */ samplePdf?: string; image?: { src: string; alt: string; width: number; height: number; caption: string } };
    related: { label: string; href: string }[];
    faqs: IFAQ[];
    sources: { label: string; href: string }[];
    updated: string;
    /** An interactive tool shown above the PDF's contents. */
    tool?: 'zone-plan';
}

export const templates: ITemplate[] = [
    {
        slug: 'fire-alarm-service-certificate',
        name: 'Fire alarm service certificate template',
        metaTitle: 'Fire Alarm Service Certificate Template (Free PDF)',
        metaDescription: 'Free fillable fire alarm service certificate template for BS 5839-1:2025, with the 2025 checks and false alarm rate. No email needed. How to fill it in.',
        intro: 'This is a free, fillable PDF for recording a routine fire alarm service to BS 5839-1:2025. It has the checks for every visit, the yearly checks, and space for the false alarm rate. Download it, fill it in on screen or print it. No email needed.',
        file: '/templates/fire-alarm-service-certificate.pdf',
        standard: 'BS 5839-1:2025',
        parts: [
            { title: 'Company, customer and site', body: 'Who did the service, for whom and where. Give each certificate its own number so you can find it again.' },
            { title: 'System', body: 'The panel, the system category and exactly what the certificate covers. If you serviced only part of the system, say which part.' },
            { title: 'Checks at every visit', body: 'Logbook, devices, sounders, panel, clock, batteries, signals to the alarm receiving centre (ARC) and interfaces. Mark each one Pass, Fail or N/A.' },
            { title: 'Yearly checks', body: 'Every call point, detector, sounder and visual alarm, plus cause and effect, battery capacity and the zone plan. You can split these across the year\'s visits, so mark anything left for next time as N/A.' },
            { title: 'False alarms', body: 'The number in the last 12 months and the rate per 100 detectors.' },
            { title: 'Result, faults and variations', body: 'What you found, what needs doing, and every agreed variation from the standard. Then sign it.' },
        ],
        sections: [
            {
                title: 'How often do you need one?',
                paragraphs: [
                    'One for each routine service. BS 5839-1:2025 recommends servicing about every six months, and accepts a visit any time from five to seven months after the last one.',
                    'In England and Wales the Regulatory Reform (Fire Safety) Order 2005 requires fire safety equipment to be maintained in good working order. The certificate is how the building shows that it was.',
                ],
            },
            {
                title: 'How do you work out the false alarm rate?',
                paragraphs: [
                    'Take the false alarms from automatic detectors in the last 12 months, multiply by 100, then divide by the number of automatic detectors. Six false alarms on a system with 120 detectors is a rate of 5. These are the main triggers. The false alarm rate calculator, linked below, checks the rest.',
                ],
                table: {
                    head: ['Rate over 12 months', 'What is recommended'],
                    rows: [
                        ['More than 4 per 100 detectors', 'A preliminary investigation'],
                        ['More than 5 per 100 detectors, on a system with more than 40 automatic detectors', 'An in-depth investigation'],
                        ['More than two false alarms, on a system with 40 automatic detectors or fewer', 'An in-depth investigation'],
                    ],
                },
            },
            {
                title: 'What changed in the 2025 edition?',
                paragraphs: [
                    'If your current template still says BS 5839-1:2017, three things need changing. The panel clock and every type of signal to the ARC should now be checked at each visit. The false alarm rate should be worked out. And every agreed variation goes on the certificate and in the logbook, not only the "major" ones.',
                ],
            },
        ],
        product: {
            title: 'Doing these every week?',
            body: 'In Opscel the engineer fills in the same checks on their phone, with the site, panel and ARC details already there. It asks for a signature before the certificate can be issued, then the office can turn any faults into a quote.',
            href: '/fire-alarm-certificate-software',
            label: 'See the fire alarm certificate software',
        },
        related: [
            { label: 'Fire alarm log book template', href: '/templates/fire-alarm-log-book' },
            { label: 'False alarm rate calculator', href: '/tools/fire-alarm-false-alarm-rate-calculator' },
            { label: 'Fire alarm certificates explained: which one do you need?', href: '/blog/fire-alarm-certificates-bs-5839-1' },
            { label: 'What changed for servicing in BS 5839-1:2025', href: '/blog/fire-alarm-servicing-bs-5839-1-2025' },
            { label: 'Emergency lighting test certificate template', href: '/templates/emergency-lighting-test-certificate' },
            { label: 'Smoke control (AOV) service certificate template', href: '/templates/aov-smoke-control-service-certificate' },
        ],
        faqs: [
            { question: 'Is this the official BS 5839-1 certificate?', answer: 'No. BS 5839-1:2025 prints its own model certificates in Annex G, which are BSI copyright. This is our own layout covering a routine service. Check it against your copy of the standard and your certification body\'s rules before you use it.' },
            { question: 'Can I use it for a new fire alarm installation?', answer: 'No. A new system needs design, installation, commissioning and acceptance certificates. This one is only for routine inspection and servicing.' },
            { question: 'Can I use it for alarms in a house or flat?', answer: 'No. Alarms inside homes come under BS 5839-6, which is a different standard with different certificates.' },
            { question: 'Who signs a fire alarm service certificate?', answer: 'The engineer who did the service, for their company. A customer signature is useful as proof the visit was reported, and the template has space for one.' },
        ],
        sources: [
            { label: 'FIA: Guide to the changes in BS 5839-1:2025', href: 'https://www.fia.uk.com/static/10e3c380-28c0-499b-887aafd51d12eff6/Guide-to-the-changes-in-BS-5839-1-2025.pdf' },
            { label: 'Regulatory Reform (Fire Safety) Order 2005, article 17', href: 'https://www.legislation.gov.uk/uksi/2005/1541/article/17' },
        ],
        updated: '2026-12-25',
    },
    {
        slug: 'fire-alarm-log-book',
        name: 'Fire alarm log book template',
        metaTitle: 'Fire Alarm Log Book Template (Free PDF)',
        metaDescription: 'Free fillable fire alarm log book for BS 5839-1:2025: 52 weekly tests, false alarms, faults, service visits and variations. No email needed.',
        intro: 'This is a free, fillable PDF log book for one year of a fire alarm in a workplace or other non-domestic building. It has a row for each weekly test, and sections for false alarms, drills, faults, service visits and agreed variations. Download it, fill it in on screen or print it. No email needed.',
        file: '/templates/fire-alarm-log-book.pdf',
        standard: 'BS 5839-1:2025',
        parts: [
            { title: 'Premises, system and contacts', body: 'Who looks after the alarm, who stands in for them, and the numbers for the fire alarm company and the alarm receiving centre (ARC).' },
            { title: 'Service visits', body: 'The date of each visit, the certificate number, any faults left open and when the next visit is due.' },
            { title: 'Weekly tests', body: '52 numbered rows. Write which call point you used, whether the alarm sounded and whether the ARC got the signal. There is a short table for extra tests, such as for night staff.' },
            { title: 'False alarms', body: 'What set it off, what was going on nearby, the type of false alarm, whether the fire service came and what was done. Work out the yearly rate at the bottom.' },
            { title: 'Fires, drills and pre-alarms', body: 'Every other time the alarm went off, including drills.' },
            { title: 'Faults and repairs', body: 'Faults, anything switched off, who was told and when it was fixed or switched back on.' },
            { title: 'Agreed variations', body: 'Each place where the system does not follow the standard, why that is acceptable and who agreed it.' },
        ],
        sections: [
            {
                title: 'What should a fire alarm log book include?',
                paragraphs: ['BS 5839-1:2025 lists what to record in clause 48. In short, write down every time the alarm goes off, whatever the reason, and everything done to the system.'],
                table: {
                    head: ['What to record', 'What to write'],
                    rows: [
                        ['Who is responsible', 'The person in charge of the fire alarm'],
                        ['Maintenance', 'Who services the system, and the date and type of each visit'],
                        ['Tests', 'Date, time and type'],
                        ['Every alarm: test, drill, false alarm or fire', 'Date, time, and the device that set it off and where it is'],
                        ['False alarms', 'The cause, what was happening at the time and the type'],
                        ['Faults and defects', 'Date, time and type'],
                        ['Variations', 'All that have been agreed'],
                    ],
                },
            },
            {
                title: 'How do you do the weekly fire alarm test?',
                paragraphs: [
                    'Test at about the same time each week, in working hours. If the alarm goes to an ARC, call them just before and just after. Set off one call point and check that the alarm sounds. Let it sound for at least 5 seconds, and normally no more than 60. If it runs for longer, people should treat it as a real fire.',
                    'Use a different call point each week, so that every one gets its turn. Write down which one you used. If some staff only work at other times, run an extra test at least once a month when they are in.',
                ],
            },
            {
                title: 'Who should fill it in?',
                paragraphs: [
                    'The person in charge of the fire alarm at the building does the weekly tests, alarms and faults. The service engineer adds their visits and checks the book each time they come.',
                    'If you are a contractor taking on a site that has no log book, the standard expects you to provide one. You can print this one and leave it by the panel.',
                ],
            },
            {
                title: 'Is a fire alarm log book a legal requirement?',
                paragraphs: ['The law asks for the alarm to be maintained. In England and Wales that is article 17 of the Regulatory Reform (Fire Safety) Order 2005. Scotland and Northern Ireland have their own fire safety laws. The log book is the recommended way to show it was done, and an enforcing officer may ask to see it.'],
            },
        ],
        product: {
            title: 'Servicing fire alarms for a living?',
            body: 'In Opscel the engineer fills in the service certificate on their phone, with the site, panel and ARC details already there. If something is missing, such as the false alarm count or the log book check, it is flagged before the certificate is issued.',
            href: '/fire-alarm-certificate-software',
            label: 'See the fire alarm certificate software',
        },
        related: [
            { label: 'Fire alarm service certificate template', href: '/templates/fire-alarm-service-certificate' },
            { label: 'False alarm rate calculator', href: '/tools/fire-alarm-false-alarm-rate-calculator' },
            { label: 'Emergency lighting log book template', href: '/templates/emergency-lighting-log-book' },
            { label: 'What changed for servicing in BS 5839-1:2025', href: '/blog/fire-alarm-servicing-bs-5839-1-2025' },
        ],
        faqs: [
            { question: 'Is this the official BS 5839-1 log book?', answer: 'No. The standard prints its own model log book, which is BSI copyright. This is our own layout covering the same records. Check it against your copy of the standard before you use it.' },
            { question: 'Can a fire alarm log book be digital?', answer: 'Yes. BS 5839-1:2025 says it can be on paper or digital. Either way, the people who need it must be able to get to it, including the service engineer and an enforcing officer.' },
            { question: 'What if we miss a weekly test?', answer: 'Do the next one as soon as you can. The standard accepts that a test is missed now and then, or done a few days late. It should not become a habit.' },
            { question: 'Do false alarms have to go in the log book?', answer: 'Yes, all of them. The engineer uses them to work out the false alarm rate at each service, and that rate decides whether the cause needs investigating.' },
            { question: 'Can I use it for alarms in a house or flat?', answer: 'It is not made for that. Alarms inside homes come under a different standard, BS 5839-6.' },
        ],
        sources: [
            { label: 'BS 5839-1:2025, clauses 30, 42, 44, 47 and 48 (BSI, paid)', href: 'https://knowledge.bsigroup.com/products/fire-detection-and-fire-alarm-systems-for-buildings-code-of-practice-for-design-installation-commissioning-and-maintenance-of-systems-in-non-domestic-premises/standard' },
            { label: 'FIA: Guide to the changes in BS 5839-1:2025', href: 'https://www.fia.uk.com/static/10e3c380-28c0-499b-887aafd51d12eff6/Guide-to-the-changes-in-BS-5839-1-2025.pdf' },
            { label: 'Cambridgeshire Fire and Rescue Service: fire safety log book', href: 'https://cambsfire.gov.uk/media/4352/fire-safety-log-book-example-2025.pdf' },
            { label: 'Regulatory Reform (Fire Safety) Order 2005, article 17', href: 'https://www.legislation.gov.uk/uksi/2005/1541/article/17' },
        ],
        updated: '2026-12-30',
    },
    {
        slug: 'fire-alarm-zone-plan',
        name: 'Fire alarm zone plan template',
        metaTitle: 'Fire Alarm Zone Plan Template and Free Maker',
        metaDescription: 'Draw a fire alarm zone plan free in your browser and print it, or download a blank PDF. Covers what BS 5839-1:2025 says it must show. No sign-up.',
        intro: 'Draw your zone plan here, then print it or save it as a PDF. Add the rooms, give each one a zone, and mark the panel, the ways in and the stairs. It is free with no sign-up, and the plan stays in your browser. If you would rather draw by hand, download the blank PDF.',
        file: '/templates/fire-alarm-zone-plan.pdf',
        standard: 'BS 5839-1:2025',
        tool: 'zone-plan',
        parts: [
            { title: 'Building and floor', body: 'One sheet for each floor, and where the panel is.' },
            { title: 'The plan', body: 'A grid to draw on. Show the ways in, the corridors and stairs, and a line around each zone.' },
            { title: 'Zones', body: 'The number and name of each zone, the same as on the panel.' },
            { title: 'Before you put it up', body: 'A short list of checks, with space for who drew it and when it was last checked.' },
        ],
        sections: [
            {
                title: 'What does a zone plan have to show?',
                paragraphs: ['BS 5839-1:2025 asks for three things on the drawing. It also has to be the right way round for someone reading it at the panel.'],
                table: {
                    head: ['On the plan', 'Why'],
                    rows: [
                        ['The ways in to the building', 'So firefighters can find where they are'],
                        ['Corridors, stairs and other main routes', 'So they can see how to get to the fire'],
                        ['Each zone, with its number', 'So the number lit on the panel leads to one place'],
                        ['The right way round', 'What is on your left as you face the panel is on the left of the plan'],
                    ],
                },
            },
            {
                title: 'Which way up should it go?',
                paragraphs: [
                    'Stand facing the panel. The wall it is on should be at the top of the plan. Then a door to your left is on the left of the plan too.',
                    'If there is a second panel on a different wall, its plan may need turning. In the maker above, press Turn and print another copy.',
                ],
            },
            {
                title: 'How big can a fire alarm zone be?',
                paragraphs: ['These are the main limits in BS 5839-1:2025.'],
                table: {
                    head: ['Rule', 'Limit'],
                    rows: [
                        ['Floor area with automatic detectors', 'Up to 2,000 m² for each zone'],
                        ['Floor area with call points only', 'Up to 2,000 m², or 10,000 m² if it is mostly one open space, such as a warehouse'],
                        ['Floors', 'One floor for each zone if the whole building is over 300 m²'],
                        ['Search distance, non-addressable system', 'Up to 60 m from the way in to the zone until you can see where the fire is'],
                        ['Search distance, addressable system', 'No limit if the panel shows clearly where the first detector is, in words a stranger could follow'],
                        ['Stairwells and lift shafts with detectors', 'A zone of their own'],
                    ],
                },
            },
            {
                title: 'Do you need a zone plan?',
                paragraphs: [
                    'Yes, next to the panel. The standard does not accept leaving it out where any floor has more than one zone, above all where people sleep. It lists a missing plan as a major non-conformity.',
                    'This matters. After the Rosepark care home fire in 2004, the inquiry found that a clear plan by the panel could have helped firefighters find the fire sooner.',
                ],
            },
        ],
        product: {
            title: 'Servicing fire alarms for a living?',
            body: 'In Opscel the engineer fills in the service certificate on their phone, with the site, panel and ARC details already there. If something is missing, such as the false alarm count or the log book check, it is flagged before the certificate is issued.',
            href: '/fire-alarm-certificate-software',
            label: 'See the fire alarm certificate software',
        },
        related: [
            { label: 'Fire alarm log book template', href: '/templates/fire-alarm-log-book' },
            { label: 'Fire alarm service certificate template', href: '/templates/fire-alarm-service-certificate' },
            { label: 'Fire alarm category finder', href: '/tools/fire-alarm-category-finder' },
            { label: 'False alarm rate calculator', href: '/tools/fire-alarm-false-alarm-rate-calculator' },
            { label: 'What changed for servicing in BS 5839-1:2025', href: '/blog/fire-alarm-servicing-bs-5839-1-2025' },
        ],
        faqs: [
            { question: 'Does it need a “you are here” marker?', answer: 'The standard does not ask for one, and the Fire Industry Association says so too. It is still good practice, so the maker adds one at the panel.' },
            { question: 'Should I show detectors and call points?', answer: 'You don’t have to. The plan is there to lead people to the right area quickly, so leave off anything that makes it harder to read. Device positions belong on the as-fitted drawings.' },
            { question: 'Do repeater panels need a zone plan?', answer: 'Yes, if they are used in a fire. If a repeater covers only part of the building, its plan can show just that part.' },
            { question: 'Who should provide the zone plan?', answer: 'Agree it in writing before the system is ordered. The standard says this is often left unclear, and the job then ends with no plan. After that, the person in charge of the building keeps it up to date.' },
            { question: 'Can I change the plan later?', answer: 'Yes. Press “Save to edit later” to keep a small file on your computer, then open it here when the building changes. We don’t keep a copy.' },
            { question: 'Is a plan from this page compliant?', answer: 'That depends on what you draw. The maker points out some things that are missing, but it can’t see your building. Have someone competent check it against the building and the panel before it goes up.' },
        ],
        sources: [
            { label: 'BS 5839-1:2025, clauses 5.7, 6.6, 12, 22.2.5 and 43.3 (BSI, paid)', href: 'https://knowledge.bsigroup.com/products/fire-detection-and-fire-alarm-systems-for-buildings-code-of-practice-for-design-installation-commissioning-and-maintenance-of-systems-in-non-domestic-premises/standard' },
            { label: 'Fire Industry Association: guide to zone plans (PDF)', href: 'https://fia.uk.com/static/6433429b-5a89-4959-b94c4328cbaad21e/Technical-Bulletin-A-guide-to-fire-detection-and-fire-alarm-system-zone-plans.pdf' },
            { label: 'Fire Industry Association: zone plans and BS 5839-1:2025', href: 'https://www.fia.uk.com/news/updated-fia-guidance-fire-detection-and-alarm-zone-plans-now-aligned-with-bs-5839-1-2025.html' },
        ],
        updated: '2027-01-01',
    },
    {
        slug: 'fire-door-inspection-checklist',
        name: 'Fire door inspection checklist',
        metaTitle: 'Fire Door Inspection Checklist (Free PDF Template)',
        metaDescription: 'Free fillable fire door inspection checklist: seven checks per door, up to 35 doors, faults, no access and gap readings. No email needed.',
        intro: 'This is a free, fillable PDF for checking the fire doors in one building. Each door gets one row with seven checks, for up to 35 doors a visit. It also has pages for faults, flats you could not get into, and a closer look at one door with gap readings. Download it, fill it in on screen or print it. No email needed.',
        file: '/templates/fire-door-inspection-checklist.pdf',
        standard: 'GOV.UK fire door guidance',
        parts: [
            { title: 'Building', body: 'The address, the responsible person, the height to the top storey and when the next check is due.' },
            { title: 'Door by door', body: 'One row for each door: where it is, what type it is, seven checks and the result.' },
            { title: 'Faults and repairs', body: 'What is wrong, how soon it needs fixing, who will do it and the date it was done.' },
            { title: 'No access', body: 'Each flat you could not get into, what you did to try, and when you will try again.' },
            { title: 'Closer look at one door', body: 'Gap readings in millimetres, the door\'s rating and label, and a longer list of checks. Use a copy for each door that needs it.' },
        ],
        sections: [
            {
                title: 'How do you check a fire door?',
                paragraphs: ['These are the routine checks. They are visual and need no special tools. A gap gauge card helps with number 4.'],
                table: {
                    head: ['Check', 'What you want to see'],
                    rows: [
                        ['1. Door and frame', 'No splits, holes, warping or damage. The same door as last time'],
                        ['2. Glass and letterbox', 'Glass sound. Letterbox shut, not jammed open'],
                        ['3. Hinges and locks', 'No loose or missing screws'],
                        ['4. Gaps', 'No more than 4 mm at the sides and top. As small as practicable at the bottom'],
                        ['5. Strips and seals, if fitted', 'Undamaged, unpainted and touching the door or frame'],
                        ['6. Closer', 'The door shuts fully by itself from wide open, and from about 15 degrees'],
                        ['7. Use', 'Not wedged or tied open. Signs in place where they are needed'],
                    ],
                },
            },
            {
                title: 'How often should fire doors be checked?',
                paragraphs: ['It depends on the building. Only one group has fixed intervals in law: blocks of flats in England where the top storey is more than 11 metres up. That is usually a building of more than four storeys.'],
                table: {
                    head: ['Building', 'How often'],
                    rows: [
                        ['Flats in England over 11 m: shared fire doors', 'At least every 3 months'],
                        ['Flats in England over 11 m: flat entrance doors', 'Best endeavours to check at least every 12 months'],
                        ['Lower blocks of flats in England', 'No fixed interval. Follow the fire risk assessment'],
                        ['Workplaces, schools and other buildings', 'No fixed interval in the Fire Safety Order. The doors must be kept in good repair, so follow the fire risk assessment'],
                    ],
                },
            },
            {
                title: 'What gap is allowed around a fire door?',
                paragraphs: [
                    'GOV.UK guidance says never more than 4 mm, except at the bottom. There, the gap should be as small as practicable without the door catching on the floor.',
                    'If the door has its own certificate or data sheet, use the figures in that. Smoke control doors need more care at the bottom, where a seal may be needed.',
                ],
            },
            {
                title: 'What if you can\'t get into a flat?',
                paragraphs: ['Write down each attempt: the date, what you did and the reply. In blocks covered by Regulation 10, the responsible person must keep a record of the steps taken to get access. The PDF has a page for it.'],
            },
        ],
        product: {
            title: 'Checking hundreds of doors?',
            body: 'In Opscel every door is a pin on the floor plan. Engineers check each one on their phone, with photos, even without signal. The report shows each door on the plan, and doors that need work can go straight into a quote.',
            href: '/features/fire-door-inspections',
            label: 'See fire door inspections in Opscel',
        },
        related: [
            { label: 'Fire door inspections in Opscel: doors, plans and the report', href: '/blog/fire-door-inspections' },
            { label: 'Fire risk assessments explained', href: '/blog/fire-risk-assessment-uk' },
            { label: 'From defect to remedial quote', href: '/blog/defect-to-remedial-quote-fire-alarm-contractors' },
            { label: 'Fire alarm log book template', href: '/templates/fire-alarm-log-book' },
        ],
        faqs: [
            { question: 'Who can do a fire door check?', answer: 'For the routine checks under Regulation 10, GOV.UK says you should not need a specialist. Caretakers, managing agents and maintenance staff can do them once they have been shown how. Repairs and replacements need a competent contractor.' },
            { question: 'Is this a full fire door survey?', answer: 'No. It finds damage and wear on doors already judged suitable in the fire risk assessment. It does not prove that a door is a certified fire door. The last page helps with a closer look, but a specialist should judge anything in doubt.' },
            { question: 'Does an old door without strips or seals fail?', answer: 'Not automatically. GOV.UK says an older door may still be acceptable without them, depending on the fire risk assessment. If strips or seals are fitted, they must be undamaged.' },
            { question: 'Do these rules apply in Scotland, Wales and Northern Ireland?', answer: 'Regulation 10 applies to England only. The checks themselves are still useful elsewhere, but follow the fire safety law and guidance for that nation.' },
            { question: 'Is BS 8214:2016 still current?', answer: 'No. BS 8214:2026 replaced it in March 2026. It is the code of practice for specifying, installing and maintaining fire doors, and it now covers metal and composite doors as well as timber.' },
        ],
        sources: [
            { label: 'GOV.UK: fire door guidance for the Fire Safety (England) Regulations 2022', href: 'https://www.gov.uk/government/publications/fire-safety-england-regulations-2022-fire-door-guidance/fire-safety-england-regulations-2022-fire-door-guidance' },
            { label: 'Fire Safety (England) Regulations 2022, regulation 10', href: 'https://www.legislation.gov.uk/uksi/2022/547/regulation/10' },
            { label: 'Regulatory Reform (Fire Safety) Order 2005, article 17', href: 'https://www.legislation.gov.uk/uksi/2005/1541/article/17' },
            { label: 'Fire Protection Association: BS 8214:2026 published', href: 'https://www.thefpa.co.uk/fire-and-risk-management-journal/news/major-revision-of-fire-door-standard-published' },
        ],
        updated: '2026-12-31',
    },
    {
        slug: 'aov-smoke-control-service-certificate',
        name: 'Smoke control (AOV) service certificate template',
        metaTitle: 'AOV Service Certificate Template, BS 7346-8 (Free PDF)',
        metaDescription: 'Free fillable AOV and smoke control service certificate template for BS 7346-8:2013. Covers vents, controls, batteries and logbook. No email needed.',
        intro: 'This is a free, fillable PDF for recording the service of an automatic opening vent (AOV) or other smoke control system to BS 7346-8:2013. It covers the panel, vents, manual controls, backup power and interfaces. Download it, fill it in on screen or print it. No email needed.',
        file: '/templates/aov-smoke-control-service-certificate.pdf',
        standard: 'BS 7346-8:2013',
        parts: [
            { title: 'Company, customer and site', body: 'Who did the service, for whom and where, with a certificate number.' },
            { title: 'System and extent', body: 'The control panel and what the certificate covers. For example: one panel, two roof vents, smoke detection on five levels and a fire service override switch at the entrance.' },
            { title: 'Inspection and test', body: 'Eleven checks, from the panel and vents to the logbook entry. Mark dampers, fans or interfaces N/A if the system has none.' },
            { title: 'Power supply readings', body: 'Charger voltage and current, quiescent current, alarm load, and the battery type and date.' },
            { title: 'Result, faults and variations', body: 'What you found, what needs doing and any variation from the standard. Then sign it.' },
        ],
        sections: [
            {
                title: 'How often should an AOV system be serviced?',
                paragraphs: [
                    'Plan for at least two service visits a year by a competent engineer. Published industry guidance based on BS 7346-8 also describes simple checks by the building between visits.',
                ],
                table: {
                    head: ['When', 'Who', 'What'],
                    rows: [
                        ['Weekly', 'Someone at the building who knows the system', 'A simple check that it is showing normal'],
                        ['Monthly', 'Someone at the building who knows the system', 'Operate it, including on backup power'],
                        ['Every six months', 'A smoke control specialist', 'A service visit'],
                        ['Every year', 'A smoke control specialist', 'A full service with performance tests, and a certificate'],
                    ],
                },
            },
            {
                title: 'Is AOV servicing a legal requirement?',
                paragraphs: [
                    'The duty to maintain it is. In England and Wales the Regulatory Reform (Fire Safety) Order 2005 requires fire safety equipment to be kept in good working order, and that includes smoke control. BS 7346-8 is the code of practice for how to do it. The building\'s fire risk assessment may ask for more.',
                ],
            },
            {
                title: 'What gets missed on an AOV service?',
                paragraphs: [
                    'Three things are easy to skip. Testing with the mains off, because a vent that opens on mains may not open on tired batteries. Checking that vents close fully on reset, not only that they open. And testing the link to the fire alarm, which often belongs to a different contractor, so agree who tests it before the visit.',
                ],
            },
        ],
        product: {
            title: 'The same certificate, filled in on a phone',
            samplePdf: '/samples/aov-smoke-control-service-certificate.pdf',
            body: 'Opscel has a smoke control (AOV) service certificate alongside its fire alarm, emergency lighting and extinguisher ones. The engineer marks each check on site, signs, and the certificate goes out with your logo and colours.',
            href: '/job-management-software-fire-safety-contractors',
            label: 'See Opscel for fire safety contractors',
            image: {
                src: '/images/templates/aov-certificate-opscel.webp',
                alt: 'Part of a smoke control certificate made in Opscel, showing the system details and a table of inspection checks marked Pass or N/A',
                width: 1297,
                height: 712,
                caption: 'Part of a sample AOV certificate from Opscel, in the colours the company chose.',
            },
        },
        related: [
            { label: 'Fire alarm service certificate template', href: '/templates/fire-alarm-service-certificate' },
            { label: 'Emergency lighting testing: monthly and annual', href: '/blog/emergency-lighting-testing-bs-5266' },
            { label: 'From defect to remedial quote', href: '/blog/defect-to-remedial-quote-fire-alarm-contractors' },
        ],
        faqs: [
            { question: 'What does AOV stand for?', answer: 'Automatic opening vent. It is a window, roof vent or shaft damper that opens by itself when smoke is detected, usually to keep a stairway or corridor clear so people can get out.' },
            { question: 'Which standard covers AOV servicing?', answer: 'BS 7346-8:2013. It is the code of practice for planning, designing, installing, commissioning and maintaining smoke control systems, and BSI lists it as current.' },
            { question: 'Is this the official BS 7346-8 certificate?', answer: 'No. It is our own layout covering a routine service. Check it against your copy of the standard before you use it.' },
            { question: 'Can I use it to commission a new AOV system?', answer: 'No. Commissioning needs its own certificate and more tests. This one is for inspecting and servicing a system that is already in use.' },
        ],
        sources: [
            { label: 'BSI: BS 7346-8:2013', href: 'https://knowledge.bsigroup.com/products/components-for-smoke-control-systems-code-of-practice-for-planning-design-installation-commissioning-and-maintenance' },
            { label: 'FMJ with Colt: The management of smoke vents or AOVs', href: 'https://www.fmj.co.uk/the-management-of-smoke-vents-or-aovs/' },
            { label: 'RES: Smoke Control Systems Guide (PDF)', href: 'https://resfire.co.uk/wp-content/uploads/2026/03/RES_Smoke-Control-Systems-Guide_V6.pdf' },
            { label: 'Regulatory Reform (Fire Safety) Order 2005, article 17', href: 'https://www.legislation.gov.uk/uksi/2005/1541/article/17' },
        ],
        updated: '2026-12-23',
    },
    {
        slug: 'emergency-lighting-test-certificate',
        name: 'Emergency lighting test certificate template',
        metaTitle: 'Emergency Lighting Test Certificate Template (Free PDF)',
        metaDescription: 'Free fillable emergency lighting test certificate for BS 5266-1:2025. Covers the monthly and annual tests, failed fittings and next test dates. No email needed.',
        intro: 'This is a free, fillable PDF for recording a monthly or annual emergency lighting test to BS 5266-1:2025. It has the inspection checks, the test times, and a table for every fitting that failed. Download it, fill it in on screen or print it. No email needed.',
        file: '/templates/emergency-lighting-test-certificate.pdf',
        standard: 'BS 5266-1:2025',
        parts: [
            { title: 'Company, customer and site', body: 'Who did the test, for whom and where, with a certificate number.' },
            { title: 'System', body: 'What the certificate covers, the number of luminaires and exit signs, and the rated duration.' },
            { title: 'Test', body: 'Monthly or annual, the date, and the time it started and finished. On an annual test the times show it ran for the full duration.' },
            { title: 'Inspection and results', body: 'Ten checks to mark Pass, Fail or N/A, then the number of fittings tested, passed and failed.' },
            { title: 'Failed fittings', body: 'The reference, location and fault for each one, and when it was fixed.' },
            { title: 'Result and next tests', body: 'The overall result, when the next tests are due and any variations. Then sign it.' },
        ],
        sections: [
            {
                title: 'How often is emergency lighting tested?',
                paragraphs: ['There are two routine tests. Record both, even when everything passes. The light levels should also be measured at least every five years.'],
                table: {
                    head: ['Test', 'How often', 'What it proves'],
                    rows: [
                        ['Functional test', 'Every month', 'Each fitting comes on when the mains fails'],
                        ['Full-duration test', 'Every year', 'Each fitting stays lit for the rated duration, usually 3 hours'],
                    ],
                },
            },
            {
                title: 'Do you need a certificate for every monthly test?',
                paragraphs: ['Monthly tests are often done by trained staff at the building and written in the log book. A certificate is more useful for the annual test, or whenever a contractor does the testing and the customer needs something to keep.'],
            },
            {
                title: 'What should you do if a fitting fails?',
                paragraphs: ['Write down which one, where it is and what was wrong. Tell the person responsible for the building before you leave, because that part of the escape route may now be dark in a power cut. Then add the repair date once it is fixed.'],
            },
        ],
        product: {
            title: 'Testing emergency lights at lots of sites?',
            samplePdf: '/samples/emergency-lighting-test-certificate.pdf',
            body: 'Opscel has a BS 5266-1 emergency lighting certificate that engineers fill in and sign on their phone. The office can set up the monthly and annual visits as a service contract, on the Team and Business plans.',
            href: '/job-management-software-fire-safety-contractors',
            label: 'See Opscel for fire safety contractors',
        },
        related: [
            { label: 'Emergency lighting log book template', href: '/templates/emergency-lighting-log-book' },
            { label: 'Emergency lighting testing: monthly and annual', href: '/blog/emergency-lighting-testing-bs-5266' },
            { label: 'Fire alarm service certificate template', href: '/templates/fire-alarm-service-certificate' },
        ],
        faqs: [
            { question: 'Is this the official BS 5266-1 certificate?', answer: 'No. It is our own layout for a routine test. Check it against your copy of the standard and your certification body\'s rules before you use it.' },
            { question: 'Can I use it for a new emergency lighting system?', answer: 'No. A new system needs its own completion certificate covering design, installation and verification. This one is for testing a system that is already in use.' },
            { question: 'Who can carry out the annual test?', answer: 'A competent person. It is usually a contractor, and it is often done on the same visit as a fire alarm service.' },
            { question: 'What is the five-year check?', answer: 'The current standards also call for light levels to be measured with a light meter at least every five years. This form doesn\'t cover that, so record the readings separately.' },
            { question: 'Is BS 5266-1:2016 still current?', answer: 'No. BS 5266-1:2025 replaced it in October 2025. If your forms still say 2016, update them.' },
        ],
        sources: [
            { label: 'BSI: BS 5266-1:2025', href: 'https://knowledge.bsigroup.com/products/emergency-lighting-emergency-lighting-of-premises-code-of-practice' },
            { label: 'ECA: changes to the emergency lighting standards, October 2025', href: 'https://www.eca.co.uk/news/2025/oct/significant-changes-to-emergency-lighting-standards-strengthen-building-safety' },
            { label: 'Regulatory Reform (Fire Safety) Order 2005, article 17', href: 'https://www.legislation.gov.uk/uksi/2005/1541/article/17' },
        ],
        updated: '2026-12-29',
    },
    {
        slug: 'emergency-lighting-log-book',
        name: 'Emergency lighting log book template',
        metaTitle: 'Emergency Lighting Log Book Template (Free PDF)',
        metaDescription: 'Free fillable emergency lighting log book: 12 monthly tests, the annual three-hour test, faults and repairs. For BS 5266-1:2025. No email needed.',
        intro: 'This is a free, fillable PDF log book for one year of emergency lighting tests. It has a row for each monthly test, sections for the annual full-duration test and the five-year light level check, and space for faults, repairs and changes. Download it, fill it in on screen or print it. No email needed.',
        file: '/templates/emergency-lighting-log-book.pdf',
        standard: 'BS 5266-1:2025',
        parts: [
            { title: 'Premises and system', body: 'The building, who is responsible for it, how many fittings there are and where the test switches are.' },
            { title: 'Monthly tests', body: 'Twelve rows. Write the date, whether every fitting came on, whether they are charging again, and who did it.' },
            { title: 'Annual full-duration test', body: 'The start and finish time, any fittings that failed and the certificate number.' },
            { title: 'Light level check', body: 'When the light levels were last measured, who did it and when the next check is due. It is needed at least every five years.' },
            { title: 'Faults and repairs', body: 'What failed, what was done and the date it was fixed.' },
            { title: 'Changes to the system', body: 'Fittings added, moved or replaced during the year.' },
        ],
        sections: [
            {
                title: 'How do you do a monthly test?',
                paragraphs: [
                    'Use the test switch to cut the mains supply to the emergency lights. Walk the route and check that every fitting and exit sign has come on. Turn the mains back on and check the charging indicators. Keep it short, so the batteries are not drained.',
                    'Then fill in the row, even if everything worked.',
                ],
            },
            {
                title: 'Who should keep the log book?',
                paragraphs: ['Keep it at the building, where the person responsible for fire safety can find it. A fire risk assessor or a fire officer may ask to see it. If you are the contractor, leave the customer with an up-to-date copy.'],
            },
            {
                title: 'Is testing emergency lighting a legal requirement?',
                paragraphs: ['The duty to maintain it is. In England and Wales the Regulatory Reform (Fire Safety) Order 2005 requires fire safety equipment to be kept in good working order. The log book is how you show that the lights were tested and that faults were fixed.'],
            },
        ],
        product: {
            title: 'Prefer it filled in from the job?',
            body: 'Opscel keeps each site\'s jobs and certificates together, so the test history is there when someone asks. Engineers fill in the emergency lighting certificate on their phone and sign it on site.',
            href: '/job-management-software-fire-safety-contractors',
            label: 'See Opscel for fire safety contractors',
        },
        related: [
            { label: 'Emergency lighting test certificate template', href: '/templates/emergency-lighting-test-certificate' },
            { label: 'Emergency lighting testing: monthly and annual', href: '/blog/emergency-lighting-testing-bs-5266' },
            { label: 'Fire alarm log book template', href: '/templates/fire-alarm-log-book' },
            { label: 'Fire risk assessments explained', href: '/blog/fire-risk-assessment-uk' },
        ],
        faqs: [
            { question: 'Can building staff do the monthly test?', answer: 'Yes, if they have been shown how. The annual full-duration test is usually done by a contractor.' },
            { question: 'Do I need one log book for each building?', answer: 'It is simplest that way. Use one for each building and start a new one each year. Keep the old ones as your record.' },
            { question: 'What is the five-year check?', answer: 'The current standards also call for light levels to be measured with a light meter at least every five years. There is a space in the log book for the date it was last done and when it is next due.' },
            { question: 'What if we have an automatic test system?', answer: 'It runs the tests for you, but someone still has to look at the results, deal with any faults and keep the record.' },
        ],
        sources: [
            { label: 'BSI: BS 5266-1:2025', href: 'https://knowledge.bsigroup.com/products/emergency-lighting-emergency-lighting-of-premises-code-of-practice' },
            { label: 'ECA: changes to the emergency lighting standards, October 2025', href: 'https://www.eca.co.uk/news/2025/oct/significant-changes-to-emergency-lighting-standards-strengthen-building-safety' },
            { label: 'Regulatory Reform (Fire Safety) Order 2005, article 17', href: 'https://www.legislation.gov.uk/uksi/2005/1541/article/17' },
        ],
        updated: '2026-12-29',
    },
    {
        slug: 'eicr',
        name: 'EICR template',
        metaTitle: 'EICR Template for BS 7671 Amendment 4 (Free PDF)',
        metaDescription: 'Free fillable EICR template for BS 7671:2018+A4:2026, with C1 and C2 kept apart from C3 and FI, a checklist and circuit schedules. No email needed.',
        intro: 'This is a free, fillable PDF for an Electrical Installation Condition Report (EICR) to BS 7671:2018+A4:2026. It keeps C1 and C2 observations apart from C3 and FI, as Amendment 4 does, and includes the inspection checklist and circuit schedules. Download it, fill it in on screen or print it. No email needed.',
        file: '/templates/eicr.pdf',
        standard: 'BS 7671:2018+A4:2026',
        parts: [
            { title: 'Contractor, client and installation', body: 'Who did the work, who ordered it, the address, the age of the wiring and the date of the last inspection.' },
            { title: 'What was covered', body: 'The parts you inspected and tested, the limits you agreed with the client, and anything you couldn\'t reach on the day. Give a reason for each limit.' },
            { title: 'Result', body: 'Satisfactory or Unsatisfactory, when the next inspection is due and why. Fill this in last.' },
            { title: 'Observations', body: 'One table for C1 and C2, which decide the result. Another for C3 and FI, which are advisory. Say what you found and where.' },
            { title: 'Supply, earthing and main switch', body: 'The earthing system, Ze, prospective fault current, bonding and main switch details.' },
            { title: 'Inspection checklist', body: 'Checks from the supply intake to bathrooms, each with an outcome. Add any others the installation needs.' },
            { title: 'Circuit details and test results', body: 'A page of circuit details and a page of test results for each board, 14 circuits a page.' },
        ],
        sections: [
            {
                title: 'Which codes make an EICR unsatisfactory?',
                paragraphs: ['Only C1 and C2. Amendment 4 changed this in April 2026: before that, an FI on its own could also make a report unsatisfactory. If your form still says FI needs investigating "without delay", it is out of date.'],
                table: {
                    head: ['Code', 'Report result'],
                    rows: [
                        ['C1: danger present. Act immediately', 'Unsatisfactory'],
                        ['C2: potentially dangerous. Act urgently', 'Unsatisfactory'],
                        ['C3: improvement recommended', 'No change'],
                        ['FI: further investigation advised', 'No change'],
                    ],
                },
            },
            {
                title: 'When should you use FI?',
                paragraphs: ['Rarely. The IET says it is for a possible safety problem that you couldn\'t fully assess because of the extent or limits of the inspection. A circuit with no label, or an insulation resistance below 1 megohm, is already a finding. Give it its own code instead.'],
            },
            {
                title: 'What does a landlord need from the report?',
                paragraphs: [
                    'In England, landlords must have the electrics inspected and tested at least every 5 years. They must give the report to existing tenants within 28 days of the inspection, and to new tenants before they move in.',
                    'If the report calls for remedial work, it must be done within 28 days, or sooner if the report says so. Then give your customer written confirmation that it is finished. Since 30 November 2026 an FI on a new inspection doesn\'t start that deadline, but the government still advises landlords to look into it.',
                ],
            },
        ],
        product: {
            title: 'Still typing up EICRs in the evening?',
            body: 'In Opscel, electricians fill in the EICR on their phone, with or without signal. The result is set from the codes they record, and the next EICR at that site starts with the supply and board details already filled in. The office can turn a C2 into a quote for the repair.',
            href: '/job-management-software-electrical-contractors',
            label: 'See Opscel for electrical contractors',
        },
        related: [
            { label: 'EICR codes explained: C1, C2, C3 and FI', href: '/blog/bs-7671-eicr-codes-explained' },
            { label: 'BS 7671 Amendment 4: what changed', href: '/blog/bs-7671-amendment-4-2026-changes' },
            { label: 'EIC, EICR or Minor Works: which one do you need?', href: '/blog/eic-vs-eicr-vs-minor-works-certificate' },
        ],
        faqs: [
            { question: 'Is this the official IET model form?', answer: 'No. It is our own layout, covering what Amendment 4 asks a condition report to record. The IET publishes its own model forms free of charge, and lets contractors copy them for their own work. Check this one against your copy of BS 7671 and your scheme\'s rules before you use it.' },
            { question: 'Who can fill in an EICR?', answer: 'Someone competent to inspect and test that type of installation. For rented homes in England the law calls this a qualified person. If you belong to a scheme such as NICEIC or NAPIT, check whether it asks you to use its own forms.' },
            { question: 'Is an EICR a certificate?', answer: 'No, it is a report on the condition of an existing installation. New work needs an Electrical Installation Certificate (EIC) or a Minor Works certificate, and so does any repair you make after an EICR.' },
            { question: 'Can I still use an Amendment 2 form?', answer: 'Not for a new EICR. BS 7671:2018+A2:2022 was withdrawn on 15 October 2026. Reports you have already issued stay as they are.' },
            { question: 'Can I use it for more than one board?', answer: 'Yes. Fill in a circuit details page and a test results page for each board, and attach them all to the same report.' },
        ],
        sources: [
            { label: 'IET: BS 7671:2018+A4:2026 model forms for an EICR (PDF)', href: 'https://electrical.theiet.org/media/jp2fl3ia/bs7671_eicr_a4.pdf' },
            { label: 'IET Wiring Matters: Further investigation (July 2026)', href: 'https://electrical.theiet.org/wiring-matters/years/2026/110-july-2026/further-investigation/' },
            { label: 'GOV.UK: Electrical safety standards in the private and social rented sectors', href: 'https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance' },
            { label: 'Electrical safety standards regulations 2020, regulation 3', href: 'https://www.legislation.gov.uk/uksi/2020/312/regulation/3' },
        ],
        updated: '2026-12-23',
    },
    {
        slug: 'minor-works-certificate',
        name: 'Minor Works certificate template',
        metaTitle: 'Minor Works Certificate Template (Free PDF, BS 7671)',
        metaDescription: 'Free fillable Minor Works certificate for BS 7671:2018+A4:2026, with AFDD and SPD checks, test results and notes for the customer. No email needed.',
        intro: 'This is a free, fillable PDF for a Minor Electrical Installation Works Certificate (MEIWC) to BS 7671:2018+A4:2026. Use it when you add to or alter an existing circuit, such as an extra socket or light. Download it, fill it in on screen or print it. No email needed.',
        file: '/templates/minor-works-certificate.pdf',
        standard: 'BS 7671:2018+A4:2026',
        parts: [
            { title: 'The job', body: 'Who it was for, where, what you did and when you finished. Say if anything departs from BS 7671.' },
            { title: 'The existing installation', body: 'Write down any defects you saw, even if they weren\'t part of your job.' },
            { title: 'Earthing and bonding', body: 'The earthing system, the loop impedance at the board (Zdb), and whether the earthing and main bonding are adequate.' },
            { title: 'The circuit', body: 'Board, circuit number, cable sizes, and the fuse or breaker. Add the RCD, AFDD and SPD if there are any.' },
            { title: 'Test results', body: 'Continuity, insulation resistance, polarity, Zs and RCD time for the circuit you changed.' },
            { title: 'Declaration and customer notes', body: 'Sign it, then give the customer the certificate with the notes on page 2.' },
        ],
        sections: [
            {
                title: 'When can you use a Minor Works certificate?',
                paragraphs: ['When you add to or alter an existing circuit and don\'t install a new one. If you put in a new circuit or change the consumer unit, you need an Electrical Installation Certificate (EIC), however small the job.'],
                table: {
                    head: ['Job', 'Certificate'],
                    rows: [
                        ['Extra socket on an existing circuit', 'Minor Works'],
                        ['Add a light, or move a light switch', 'Minor Works'],
                        ['Replace a damaged socket or light fitting', 'Minor Works can be used'],
                        ['New circuit for a shower or EV charger', 'EIC'],
                        ['New consumer unit or distribution board', 'EIC'],
                        ['Check an installation you haven\'t worked on', 'EICR'],
                    ],
                },
            },
            {
                title: 'Do you need one for each circuit?',
                paragraphs: ['Yes. If you add sockets to two circuits, that is two certificates. Each one has room for one circuit\'s details and test results.'],
            },
            {
                title: 'What if the earthing or bonding isn\'t good enough?',
                paragraphs: ['Sort it out before you add to the circuit. The certificate asks you to confirm that the earthing and main bonding are adequate, because your new work relies on them. If you see other defects that don\'t affect your work, write them in the comments and tell the customer.'],
            },
            {
                title: 'Which edition should the form name?',
                paragraphs: ['BS 7671:2018+A4:2026. The edition before it was withdrawn on 15 October 2026, so check your old forms. The current IET form is dated 15 April 2026 and lists TN-C-S (PNB) earthing, AFDDs and SPDs, and so does this one.'],
            },
        ],
        product: {
            title: 'Finish the certificate before you leave site',
            body: 'In Opscel, electricians fill in the Minor Works certificate on their phone, with or without signal. The customer and address come from the job. It can\'t be issued with insulation resistance under 1 megohm, incorrect polarity or a missing signature, so you find out while you can still fix it.',
            href: '/job-management-software-electrical-contractors',
            label: 'See Opscel for electrical contractors',
        },
        related: [
            { label: 'EIC, EICR or Minor Works: which one do you need?', href: '/blog/eic-vs-eicr-vs-minor-works-certificate' },
            { label: 'BS 7671 Amendment 4: what changed', href: '/blog/bs-7671-amendment-4-2026-changes' },
            { label: 'Free EICR template', href: '/templates/eicr' },
        ],
        faqs: [
            { question: 'Is this the official IET model form?', answer: 'No. It is our own layout, covering what the IET\'s Amendment 4 form records. The IET publishes its own forms free of charge, and lets contractors copy them for their own work. Check this one against your copy of BS 7671 and your scheme\'s rules before you use it.' },
            { question: 'Who can sign a Minor Works certificate?', answer: 'The person authorised by the company that did the work. One signature covers the design, installation, inspection and testing. If you belong to a scheme such as NICEIC or NAPIT, check whether it asks you to use its own forms.' },
            { question: 'Do I still need to test if it is only one socket?', answer: 'Yes. The IET says appropriate inspection and testing should always be carried out, however small the work.' },
            { question: 'Is a Minor Works certificate the same as Part P?', answer: 'No. The certificate records that the work meets BS 7671. Part P is part of the Building Regulations in England, and some work in homes must also be notified. Most changes to an existing circuit don\'t need notifying unless they are close to a bath or shower.' },
            { question: 'Can I use it for repairs after an EICR?', answer: 'Yes, if the repair is an addition or alteration to an existing circuit. If it needs a new circuit or a new consumer unit, use an EIC. Don\'t reissue the EICR.' },
        ],
        sources: [
            { label: 'IET: BS 7671:2018+A4:2026 model form for minor works, with notes (PDF)', href: 'https://electrical.theiet.org/media/f0hlqxq1/bs7671_meiwc_a4.pdf' },
            { label: 'IET: Amendment 4 to BS 7671', href: 'https://electrical.theiet.org/guidance-and-codes-of-practice/publications-by-category/amendment-42026-to-bs-76712018-iet-wiring-regulations/' },
            { label: 'GOV.UK: Approved Document P, electrical safety in dwellings', href: 'https://www.gov.uk/government/publications/electrical-safety-approved-document-p' },
        ],
        updated: '2026-12-26',
    },
    {
        slug: 'pat-testing-register',
        name: 'PAT testing register template',
        metaTitle: 'PAT Testing Register Template (Free PDF)',
        metaDescription: 'Free fillable PAT testing register for up to 60 appliances: class, visual check, test readings, result, next check date and failed items. No email needed.',
        intro: 'This is a free, fillable PDF for recording portable appliance tests. It has room for 60 appliances, with the class, visual check, test readings, result and next check date for each one. Failed items get their own list. Download it, fill it in on screen or print it. No email needed.',
        file: '/templates/pat-testing-register.pdf',
        standard: 'PAT testing',
        parts: [
            { title: 'Site and visit', body: 'Where you tested, who is responsible, who did the testing and which instrument they used. Use one register for each visit.' },
            { title: 'Appliances', body: 'One row for each item: its number, where it is, its class, the visual check, the readings, the result and when to check it next.' },
            { title: 'Failed items', body: 'What was wrong, and whether the item was repaired, replaced or taken away.' },
            { title: 'Not checked this time', body: 'Anything locked away, in use or off site, so nobody assumes it passed.' },
            { title: 'Sign-off', body: 'The tester signs, and the customer signs to say they have received it.' },
        ],
        sections: [
            {
                title: 'Do you have to keep a PAT testing register?',
                paragraphs: [
                    'Usually not by law. HSE says there is no legal requirement to label tested equipment or keep records, but a record is a useful way to show that you have a system.',
                    'Social landlords in England are different. They must get a record of each check on the appliances they provide, with the result and the date of the next check, and give a copy to tenants.',
                ],
            },
            {
                title: 'How do you set the next check date?',
                paragraphs: ['Base it on the type of equipment and where it is used. These are some of the starting points HSE suggests. They are not legal limits.'],
                table: {
                    head: ['Equipment', 'Visual inspection', 'Inspection and test'],
                    rows: [
                        ['Office computers and photocopiers', '1 to 2 years', 'None if double insulated, otherwise up to 5 years'],
                        ['Fans and table lamps, double insulated', '2 to 3 years', 'Not needed'],
                        ['Kettles and other earthed (Class I) items', '6 to 12 months', '1 to 2 years'],
                        ['Equipment used by the public', '3 months', '1 year'],
                        ['Extension leads, cables and plugs', '1 year', '2 years'],
                    ],
                },
            },
            {
                title: 'What do Class I, II and III mean?',
                paragraphs: ['Class I items rely on an earth connection for safety, such as most metal kettles and toasters. Class II items are double insulated and carry a symbol of one square inside another. Class III items run from a separate extra-low voltage supply. The class tells you which tests apply: an earth continuity test is for Class I.'],
            },
        ],
        product: {
            title: 'Testing for customers every week?',
            body: 'Opscel has a PAT certificate on every plan, beside EICs, EICRs and Minor Works. Engineers fill it in on their phone, and it stays with the customer and the site.',
            href: '/features/certificates',
            label: 'See certificates in Opscel',
        },
        related: [
            { label: 'PAT testing requirements in the UK', href: '/blog/pat-testing-requirements-uk' },
            { label: 'EICR template', href: '/templates/eicr' },
            { label: 'What is an EICR?', href: '/blog/what-is-an-eicr' },
        ],
        faqs: [
            { question: 'Do I need to be an electrician to fill this in?', answer: 'No. HSE says the person testing has to be competent, not an electrician. A trained member of staff can do visual checks. For the full test you need the right equipment, and you need to know how to use it and read the results.' },
            { question: 'Do new appliances need testing?', answer: 'Not usually. HSE says new equipment should be supplied safe, and recommends a simple visual check for damage.' },
            { question: 'What if I have more than 60 appliances?', answer: 'Use a second copy and carry on the numbering.' },
        ],
        sources: [
            { label: 'HSE: PAT testing FAQs', href: 'https://www.hse.gov.uk/electricity/faq-portable-appliance-testing.htm' },
            { label: 'HSE: suggested inspection intervals', href: 'https://www.hse.gov.uk/electricity/electricequip.htm' },
            { label: 'GOV.UK: Electrical safety standards in the private and social rented sectors', href: 'https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance' },
        ],
        updated: '2026-12-24',
    },
];

/** Page 1 of the PDF, made by scripts/build-templates.py. */
export const previewOf = (t: ITemplate) => `/images/templates/${t.slug}-preview.webp`;

export const getTemplate = (slug: string) => templates.find((t) => t.slug === slug);
