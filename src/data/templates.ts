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
}

export const templates: ITemplate[] = [
    {
        slug: 'fire-alarm-service-certificate',
        name: 'Fire alarm service certificate template',
        metaTitle: 'Fire Alarm Service Certificate Template (Free PDF)',
        metaDescription: 'Free fillable fire alarm service certificate template for BS 5839-1:2025, with the 2025 checks and false alarm rate. No email needed. How to fill it in.',
        intro: 'This is a free, fillable PDF for recording a routine fire alarm service to BS 5839-1:2025. It has the checks for every visit, the extra checks for the 12-monthly visit, and space for the false alarm rate. Download it, fill it in on screen or print it. No email needed.',
        file: '/templates/fire-alarm-service-certificate.pdf',
        standard: 'BS 5839-1:2025',
        parts: [
            { title: 'Company, customer and site', body: 'Who did the service, for whom and where. Give each certificate its own number so you can find it again.' },
            { title: 'System', body: 'The panel, the system category and exactly what the certificate covers. If you serviced only part of the system, say which part.' },
            { title: 'Checks at every visit', body: 'Logbook, devices, sounders, panel, clock, batteries, signals to the alarm receiving centre (ARC) and interfaces. Mark each one Pass, Fail or N/A.' },
            { title: 'Checks at the 12-monthly visit', body: 'Remote indicators, duct smoke detectors, and whether the zone shown on the panel matches the zone plan.' },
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
                    'Multiply the number of false alarms in the last 12 months by 100, then divide by the number of automatic detectors. Six false alarms on a system with 120 detectors is a rate of 5.',
                ],
                table: {
                    head: ['Rate over 12 months', 'What is recommended'],
                    rows: [
                        ['More than 4 per 100 detectors', 'A preliminary investigation'],
                        ['More than 5 per 100 detectors, on a system with more than 40 automatic detectors', 'An in-depth investigation'],
                    ],
                },
            },
            {
                title: 'What changed in the 2025 edition?',
                paragraphs: [
                    'If your current template still says BS 5839-1:2017, three things need changing. The panel clock and every type of signal to the ARC should now be checked at each visit. The false alarm rate should be worked out. And every agreed variation goes in the logbook, not only the "major" ones.',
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
        updated: '2026-12-23',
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
                paragraphs: ['There are two routine tests. Record both, even when everything passes.'],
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
            { question: 'Is BS 5266-1:2016 still current?', answer: 'No. BS 5266-1:2025 replaced it in October 2025. If your forms still say 2016, update them.' },
        ],
        sources: [
            { label: 'BSI: BS 5266-1:2025', href: 'https://knowledge.bsigroup.com/products/emergency-lighting-emergency-lighting-of-premises-code-of-practice' },
            { label: 'Regulatory Reform (Fire Safety) Order 2005, article 17', href: 'https://www.legislation.gov.uk/uksi/2005/1541/article/17' },
        ],
        updated: '2026-12-23',
    },
    {
        slug: 'emergency-lighting-log-book',
        name: 'Emergency lighting log book template',
        metaTitle: 'Emergency Lighting Log Book Template (Free PDF)',
        metaDescription: 'Free fillable emergency lighting log book: 12 monthly tests, the annual three-hour test, faults and repairs. For BS 5266-1:2025. No email needed.',
        intro: 'This is a free, fillable PDF log book for one year of emergency lighting tests. It has a row for each monthly test, a section for the annual full-duration test, and space for faults, repairs and changes. Download it, fill it in on screen or print it. No email needed.',
        file: '/templates/emergency-lighting-log-book.pdf',
        standard: 'BS 5266-1:2025',
        parts: [
            { title: 'Premises and system', body: 'The building, who is responsible for it, how many fittings there are and where the test switches are.' },
            { title: 'Monthly tests', body: 'Twelve rows. Write the date, whether every fitting came on, whether they are charging again, and who did it.' },
            { title: 'Annual full-duration test', body: 'The start and finish time, any fittings that failed and the certificate number.' },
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
            { label: 'Fire risk assessments explained', href: '/blog/fire-risk-assessment-uk' },
        ],
        faqs: [
            { question: 'Can building staff do the monthly test?', answer: 'Yes, if they have been shown how. The annual full-duration test is usually done by a contractor.' },
            { question: 'Do I need one log book for each building?', answer: 'It is simplest that way. Use one for each building and start a new one each year. Keep the old ones as your record.' },
            { question: 'What if we have an automatic test system?', answer: 'It runs the tests for you, but someone still has to look at the results, deal with any faults and keep the record.' },
        ],
        sources: [
            { label: 'BSI: BS 5266-1:2025', href: 'https://knowledge.bsigroup.com/products/emergency-lighting-emergency-lighting-of-premises-code-of-practice' },
            { label: 'Regulatory Reform (Fire Safety) Order 2005, article 17', href: 'https://www.legislation.gov.uk/uksi/2005/1541/article/17' },
        ],
        updated: '2026-12-23',
    },
];

/** Page 1 of the PDF, made by scripts/build-templates.py. */
export const previewOf = (t: ITemplate) => `/images/templates/${t.slug}-preview.webp`;

export const getTemplate = (slug: string) => templates.find((t) => t.slug === slug);
