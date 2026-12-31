import { IFAQ } from '@/types';
import { clip, type IVideoClip } from '@/data/videos';
import type { IFeatureMock } from '@/data/featureShowcase';

// Search landing pages for people comparing software. Every product statement
// must already be true on the matching feature page; no unsourced figures.

export interface ISoftwarePage {
    path: string;
    metaTitle: string;
    metaDescription: string;
    title: string;
    intro: string;
    /** The hero shows a photo with a status card, or an animated mock (example data). */
    hero: { image: { src: string; alt: string }; status: { title: string; meta: string } } | { mock: IFeatureMock; label: string };
    blocks: { title: string; body: string; href?: string; link?: string }[];
    blocksTitle: string;
    table: { title: string; intro: string; head: string[]; rows: string[][] };
    samples?: { title: string; intro: string; images: { src: string; alt: string; width: number; height: number; caption: string }[]; pdf?: string };
    video?: { title: string; clip: IVideoClip };
    fit: { title: string; yes: string[]; no: string[] };
    template: { title: string; body: string; href: string; link: string };
    faqs: IFAQ[];
    related: { label: string; href: string }[];
}

const priceFaq: IFAQ = {
    question: 'Is there a free trial?',
    answer: 'Yes, 30 days with everything on your plan. You need a card to sign up, you are not charged until day 30, and you can cancel before then. New plans are half price for the first 3 months, not counting extra users.',
};

const fireSamples: ISoftwarePage['samples'] = {
    title: 'What your customer gets',
    intro: 'Parts of a sample fire alarm job sheet made in Opscel. Yours has your logo and colours.',
    images: [
        { src: '/images/templates/job-sheet-parts-false-alarms.webp', alt: 'Part of an Opscel job sheet listing the parts used, two false alarms in the last 12 months and a rate of 4.44 per 100 detectors', width: 1246, height: 343, caption: 'Parts used, and the false alarm rate. This one is above 4 per 100 detectors, so BS 5839-1:2025 recommends a preliminary investigation.' },
        { src: '/images/templates/job-sheet-defect.webp', alt: 'Part of an Opscel job sheet showing a minor deficiency in the first floor corridor and the action required', width: 1246, height: 214, caption: 'What was wrong, where, how serious it is and what to do about it.' },
    ],
};

export const fireAlarmCertificatePage: ISoftwarePage = {
    path: '/fire-alarm-certificate-software',
    metaTitle: 'Fire Alarm Certificate Software for BS 5839-1',
    metaDescription: 'Fill in BS 5839-1:2025 fire alarm certificates on site, signed and sent the same day. Every stage from design to servicing. From £49 a month, free for 30 days.',
    title: 'Fire alarm certificate software for BS 5839-1:2025',
    intro: 'Your engineer fills in the certificate on their phone while they are still at the panel. The site details are already there, it is signed on site, and any faults go straight to the office to quote.',
    hero: {
        image: { src: '/images/fire-alarm-engineer-control-panel.webp', alt: 'A fire alarm engineer working at a fire alarm control panel' },
        status: { title: 'Inspection and servicing', meta: 'Signed on site' },
    },
    blocksTitle: 'From the panel to the customer',
    blocks: [
        { title: 'Details filled in for you', body: 'The customer, site, panels and alarm receiving centre come from the site record, so nobody types the address again.' },
        { title: 'The 2025 checks are in it', body: 'The false alarm rate per 100 detectors is worked out for you, and variations go on the certificate. The BS 5839-1 and SP203 service sheet has the panel clock and the ARC signals.' },
        { title: 'It points out the gaps', body: 'A blank extent, a missing false alarm count or an unticked logbook entry is flagged before you issue. Nothing goes out without the engineer\'s signature.' },
        { title: 'Works in a basement', body: 'The field app keeps working with no signal and sends everything when the phone is back online.', href: '/features/field-service', link: 'About the field app' },
        { title: 'Faults become a quote', body: 'Pick the defects from the visit and turn them into one remedial quote, with the photos and parts attached.', href: '/features/defects', link: 'How defects become quotes' },
        { title: 'The next visit is booked in', body: 'Set a six-monthly service contract and the next job is drafted before it falls due. On the Team and Business plans.', href: '/features/service-contracts', link: 'About service contracts' },
    ],
    table: {
        title: 'Which certificates are included?',
        intro: 'All of these are on every plan, with your own logo and colours.',
        head: ['Certificate', 'Standard', 'Use it for'],
        rows: [
            ['Design', 'BS 5839-1:2025', 'Signing off the system design'],
            ['Installation', 'BS 5839-1:2025', 'Signing off the installation'],
            ['Commissioning', 'BS 5839-1:2025', 'A tested, working system'],
            ['Acceptance', 'BS 5839-1:2025', 'Handover, with the client\'s signature'],
            ['Verification', 'BS 5839-1:2025', 'An optional independent check'],
            ['Inspection and servicing', 'BS 5839-1:2025', 'Routine six-monthly visits'],
            ['Extension or modification', 'BS 5839-1:2025', 'Changes, including panel firmware updates'],
            ['Emergency lighting', 'BS 5266-1:2025', 'Emergency lighting tests'],
            ['Extinguisher service', 'BS 5306-3:2017', 'Extinguisher servicing'],
        ],
    },
    samples: fireSamples,
    video: { title: 'Watch an engineer do a fire alarm service', clip: clip('field-fire-alarm-service') },
    fit: {
        title: 'Is it right for you?',
        yes: ['You service or install fire alarms in non-domestic buildings', 'You want certificates, jobs, quotes and invoices in one place', 'Your engineers use their own phones'],
        no: ['You only want a cheap form-filling app and nothing else', 'You only fit domestic alarms to BS 5839-6'],
    },
    template: { title: 'Only need a blank form?', body: 'Download our free fillable fire alarm service certificate. No email needed.', href: '/templates/fire-alarm-service-certificate', link: 'Get the free template' },
    faqs: [
        { question: 'How much does fire alarm certificate software cost?', answer: 'Opscel starts at £49 a month plus VAT for one user, with every certificate type included. Team is £99 for 3 users and Business is £149 for 5. Each extra user is £29 a month.' },
        { question: 'Does it cover BAFE SP203-1 paperwork?', answer: 'It covers the certificates for each stage: design, installation, commissioning, acceptance, verification and servicing. Your BAFE registration details are saved once and filled in for you. The software doesn\'t make you BAFE certificated; your certification body does that.' },
        { question: 'Can a certificate be changed after it is issued?', answer: 'No. An issued certificate is locked. You can void it with a written reason or replace it with a new one that links back to the original.' },
        { question: 'Do engineers need to install an app?', answer: 'No. It opens in the browser on any modern phone or tablet, and it still works without signal.' },
        priceFaq,
    ],
    related: [
        { label: 'Fire alarm certificates explained: which one do you need?', href: '/blog/fire-alarm-certificates-bs-5839-1' },
        { label: 'What changed for servicing in BS 5839-1:2025', href: '/blog/fire-alarm-servicing-bs-5839-1-2025' },
        { label: 'Opscel for fire safety contractors', href: '/job-management-software-fire-safety-contractors' },
        { label: 'How Opscel compares with FireCert', href: '/compare/firecert' },
    ],
};

export const fireSafetyPage: ISoftwarePage = {
    path: '/job-management-software-fire-safety-contractors',
    metaTitle: 'Fire Safety Contractor Software UK: Jobs and Certs',
    metaDescription: 'Service visits, BS 5839-1 certificates, defects, remedial quotes and invoices in one system for UK fire alarm and fire safety contractors. Free 30-day trial.',
    title: 'Job management software for UK fire safety contractors',
    intro: 'Opscel runs the whole job: the service visit, the certificate, the faults you find, the quote to fix them and the invoice. Your engineers use their phones, and the office sees it as it happens.',
    hero: {
        image: { src: '/images/fire-alarm-engineer-detector-test.webp', alt: 'A fire alarm engineer in a hi-vis vest testing a ceiling smoke detector with a smoke test pole in an office corridor' },
        status: { title: 'Smoke detector · Corridor 2F', meta: 'Tested · Pass · saved offline' },
    },
    blocksTitle: 'One service visit, start to finish',
    blocks: [
        { title: '1. The visit is already planned', body: 'Service contracts draft the next job before it falls due, so six-monthly services don\'t get missed.', href: '/features/service-contracts', link: 'Service contracts' },
        { title: '2. The engineer tests and records', body: 'Devices, photos and notes go in on the phone, with or without signal.', href: '/features/field-service', link: 'Field app' },
        { title: '3. The certificate is done on site', body: 'It is filled in from the job, checked for gaps and signed before the engineer leaves.', href: '/fire-alarm-certificate-software', link: 'Fire alarm certificates' },
        { title: '4. Faults become one quote', body: 'The office picks the defects to fix and sends a single remedial quote.', href: '/features/defects', link: 'Defects and remedial quotes' },
        { title: '5. The customer says yes', body: 'They approve the quote from a link in the email, and it turns into a job.', href: '/features/quotations', link: 'Quotes' },
        { title: '6. The invoice goes out', body: 'It is built from the finished job and posts to Xero or QuickBooks on the Team and Business plans.', href: '/features/invoicing', link: 'Invoicing' },
    ],
    table: {
        title: 'What fire work does it cover?',
        intro: 'Certificates are on every plan. Some of the wider tools need a higher one.',
        head: ['Work', 'What you get', 'Plan'],
        rows: [
            ['Fire alarms', 'BS 5839-1:2025 certificates from design to servicing', 'Every plan'],
            ['Emergency lighting', 'BS 5266-1:2025 certificate', 'Every plan'],
            ['Extinguishers', 'BS 5306-3:2017 service certificate', 'Every plan'],
            ['Fire risk assessments', 'Your own question templates, photos and an action plan', 'Every plan'],
            ['Service contracts', 'Repeat visits, fees and renewal reminders', 'Team and Business'],
            ['Fire doors', 'A door register, floor plans and an inspection report', 'Business'],
            ['RAMS', 'Engineer sign-off and client approval', 'Business'],
            ['Alarm monitoring cases', 'ARC signals handled without booking a visit', 'Business'],
        ],
    },
    samples: fireSamples,
    video: { title: 'Watch an engineer do a fire alarm service', clip: clip('field-fire-alarm-service') },
    fit: {
        title: 'Is it right for you?',
        yes: ['You service, install or maintain fire safety systems in the UK', 'You want one system instead of a certificate app, a diary and a spreadsheet', 'You have anything from one engineer to a growing team'],
        no: ['You only need to fill in the odd certificate', 'You want gas or plumbing certificates'],
    },
    template: { title: 'Free certificate templates', body: 'Fillable PDFs for fire alarms, emergency lighting, fire doors and smoke control. No email needed.', href: '/templates', link: 'See the templates' },
    faqs: [
        { question: 'How much does it cost?', answer: 'Starter is £49 a month plus VAT for 1 user, Team is £99 for 3 and Business is £149 for 5. Each extra user is £29 a month. Jobs and customers are unlimited on every plan.' },
        { question: 'Can we bring our data from another system?', answer: 'Yes. You can import customers, addresses and jobs from a spreadsheet. Importing assets is on the Business plan.' },
        { question: 'Does it work without signal?', answer: 'Yes. Engineers can open jobs, record tests and take photos with no signal, and it sends when the phone is back online.' },
        { question: 'Does it work with Xero and QuickBooks?', answer: 'Yes, on the Team and Business plans. You post an invoice in one click and the payment status comes back.' },
        { question: 'Where is our data kept?', answer: 'Our databases and file storage are hosted in London. Some service providers process limited data outside the UK, as our privacy policy sets out.' },
        priceFaq,
    ],
    related: [
        { label: 'Fire extinguisher service software', href: '/fire-extinguisher-service-software' },
        { label: 'Fire door inspection software', href: '/features/fire-door-inspections' },
        { label: 'Fire risk assessment software', href: '/features/fire-risk-assessments' },
        { label: 'From defect to remedial quote: a fire alarm workflow', href: '/blog/defect-to-remedial-quote-fire-alarm-contractors' },
        { label: 'How Opscel compares with FireCert, Joblogic and Commusoft', href: '/compare' },
        { label: 'What to export before you switch job software', href: '/blog/export-data-before-switching-job-software-uk' },
    ],
};

export const extinguisherPage: ISoftwarePage = {
    path: '/fire-extinguisher-service-software',
    metaTitle: 'Fire Extinguisher Service Software and Certificates',
    metaDescription: 'Record every extinguisher on site, then issue a BS 5306-3 service certificate that fills in from the worksheet. From £49 a month, free for 30 days.',
    title: 'Fire extinguisher service software for UK contractors',
    intro: 'Your engineer records each extinguisher once, on their phone. The certificate counts them up, the parts go on the job, and the office can send the invoice.',
    hero: {
        label: 'an extinguisher service',
        mock: {
            path: 'jobs/J-3102', crumb: 'Jobs / Harbour View', heading: 'Extinguisher service', pill: ['On site', 'Signed'],
            rows: [
                { label: '6L foam', detail: 'Reception', status: 'Serviced', tone: 'ok' },
                { label: '2kg CO2', detail: 'Server room', status: 'Serviced', tone: 'ok' },
                { label: '2kg CO2', detail: 'Plant room', status: 'Condemned', tone: 'warn' },
                { label: '6L wet chemical', detail: 'Kitchen', status: 'Serviced', tone: 'ok' },
            ],
            toast: { title: 'Certificate filled in from the worksheet', meta: '14 on site · 1 replaced' },
        },
    },
    blocksTitle: 'From the first extinguisher to the invoice',
    blocks: [
        { title: 'Every extinguisher on one sheet', body: 'Mark each one serviced, refilled, exchanged, condemned or missing. Fire blankets and hose reels go on the same sheet.' },
        { title: 'No adding up at the end', body: 'The certificate fills in how many were serviced, recharged, replaced and condemned. The engineer checks the numbers and signs.' },
        { title: 'Extended services don\'t get forgotten', body: 'Copy the due date from the maintenance label. If there isn\'t one, it is worked out from the last extended service you recorded.' },
        { title: 'Parts that reach the invoice', body: 'O-rings, pins, brackets and signs are recorded next to the extinguisher, then added to the job in one go.', href: '/features/invoicing', link: 'How invoicing works' },
        { title: 'Works with no signal', body: 'Plant rooms and basements are fine. The worksheet saves on the phone and sends later.', href: '/features/field-service', link: 'About the field app' },
        { title: 'Next year is already loaded', body: 'With the asset register, the next visit opens with every extinguisher already listed. On the Business plan.', href: '/features/assets', link: 'About the asset register' },
    ],
    table: {
        title: 'What do you get on each plan?',
        intro: 'You can service extinguishers on every plan. The higher plans save you more office time.',
        head: ['What you get', 'Plan'],
        rows: [
            ['Extinguisher worksheet and BS 5306-3:2017 service certificate', 'Every plan'],
            ['Quotes, jobs and invoices', 'Every plan'],
            ['Yearly visits booked from a service contract', 'Team and Business'],
            ['Invoices posted to Xero or QuickBooks', 'Team and Business'],
            ['Site register, QR tags and a printed extinguisher record sheet', 'Business'],
            ['Customers sign in to download their certificates', 'Business'],
        ],
    },
    samples: {
        title: 'What your customer gets',
        intro: 'Parts of a sample certificate made in Opscel, with example data. Yours has your logo and colours.',
        images: [
            { src: '/images/templates/extinguisher-inventory.webp', alt: 'Part of an Opscel extinguisher certificate counting 5 water, 3 foam, 5 CO2 and 1 wet chemical extinguisher, and 1 fire blanket', width: 1246, height: 216, caption: 'What is on site, by type.' },
            { src: '/images/templates/extinguisher-summary.webp', alt: 'Part of an Opscel extinguisher certificate showing 13 serviced, 1 condemned and 1 replaced, with the reason and a recommendation', width: 1246, height: 444, caption: 'What was done, what was condemned and why.' },
        ],
        pdf: '/samples/fire-extinguisher-service-certificate.pdf',
    },
    fit: {
        title: 'Is it right for you?',
        yes: ['You service extinguishers for commercial customers in the UK', 'You also do fire alarms, emergency lighting or fire doors', 'You want the certificate, parts and invoice in one place'],
        no: ['You only sell extinguishers and don\'t service them', 'You only look after the extinguishers in your own building'],
    },
    template: { title: 'Free fire safety templates', body: 'Fillable PDFs for fire alarms, emergency lighting, fire doors and smoke control. No email needed.', href: '/templates', link: 'See the templates' },
    faqs: [
        { question: 'How often do fire extinguishers need servicing?', answer: 'BAFE\'s guide to BS 5306-3 lists a basic service every 12 months for every type. Water-based and powder extinguishers also need an extended service every 5 years. CO2 extinguishers need an overhaul every 10 years.' },
        { question: 'How much does it cost?', answer: 'Starter is £49 a month plus VAT for 1 user, Team is £99 for 3 and Business is £149 for 5. Each extra user is £29 a month. There is no charge per extinguisher or per certificate.' },
        { question: 'Can I import my existing extinguishers?', answer: 'Yes, on the Business plan. You can import your asset list from a spreadsheet, and engineers can add anything that is missing as they service it.' },
        { question: 'Does it cover BAFE SP101?', answer: 'Your SP101 registration number is saved once and printed on the certificate. The software doesn\'t make you BAFE registered; your certification body does that.' },
        { question: 'Do engineers need to install an app?', answer: 'No. It opens in the browser on any modern phone or tablet, and it still works without signal.' },
        priceFaq,
    ],
    related: [
        { label: 'Opscel for fire safety contractors', href: '/job-management-software-fire-safety-contractors' },
        { label: 'Fire alarm certificate software', href: '/fire-alarm-certificate-software' },
        { label: 'Asset register', href: '/features/assets' },
    ],
};

export const electricalPage: ISoftwarePage = {
    path: '/job-management-software-electrical-contractors',
    metaTitle: 'Electrical Job Management Software for UK Electricians',
    metaDescription: 'Job management software for UK electricians and electrical contractors: scheduling, EICRs, EICs, quotes and invoices in one place. Free 30-day trial.',
    title: 'Job management software for UK electricians and electrical contractors',
    intro: 'Opscel runs the job from quote to paid: the visit, the BS 7671 certificate, the remedial work and the invoice. Electricians use their phones, and the office stops typing things in twice.',
    hero: {
        image: { src: '/images/blog/electrician-eicr-phone.webp', alt: 'An electrician filling in an EICR on a phone' },
        status: { title: 'EICR · Distribution board 1', meta: 'Signed on site' },
    },
    blocksTitle: 'One job, start to finish',
    blocks: [
        { title: '1. Quote it', body: 'Build a quote, and let the customer approve it and pay a deposit from their phone.', href: '/features/quotations', link: 'Quotes' },
        { title: '2. Book it', body: 'An accepted quote becomes a job. Drag it onto the right electrician\'s day.', href: '/features/jobs', link: 'Jobs and scheduling' },
        { title: '3. Do it', body: 'Photos, notes and sign-off on the phone, with or without signal.', href: '/features/field-service', link: 'Field app' },
        { title: '4. Certify it', body: 'Fill in the EIC, EICR or Minor Works certificate on site, from the job\'s own details.', href: '/features/certificates', link: 'Certificates' },
        { title: '5. Quote the remedials', body: 'Turn an EICR observation into a quote, and mark it fixed when the work is done.', href: '/features/defects', link: 'Defects and remedial quotes' },
        { title: '6. Invoice it', body: 'The invoice is built from the finished job and posts to Xero or QuickBooks on the Team and Business plans.', href: '/features/invoicing', link: 'Invoicing' },
    ],
    table: {
        title: 'Which certificates are included?',
        intro: 'All of these are on every plan, with your own logo and colours.',
        head: ['Certificate', 'Standard', 'Use it for'],
        rows: [
            ['EIC', 'BS 7671:2018+A4:2026', 'New installations, new circuits and board changes'],
            ['EICR', 'BS 7671:2018+A4:2026', 'Checking an existing installation'],
            ['Minor Works', 'BS 7671:2018+A4:2026', 'Small additions to an existing circuit'],
            ['PAT testing', 'IET Code of Practice, 5th edition', 'Portable appliances'],
            ['Solar PV commissioning', 'BS EN 62446-1:2016', 'New solar PV systems'],
            ['Fire alarm and emergency lighting', 'BS 5839-1 and BS 5266-1', 'Firms that do both trades'],
        ],
    },
    video: { title: 'Watch an electrical certificate being filled in', clip: clip('field-electrical-certificate') },
    fit: {
        title: 'Is it right for you?',
        yes: ['You run jobs for commercial, landlord or domestic customers in the UK', 'You want jobs, certificates and invoices in one system', 'You do electrical and fire alarm work'],
        no: ['You only want a low-cost certificate app', 'You mostly do gas or plumbing work'],
    },
    template: { title: 'Only need a blank EICR?', body: 'Download our free fillable EICR for BS 7671 Amendment 4. No email needed.', href: '/templates/eicr', link: 'Get the template' },
    faqs: [
        { question: 'How much does it cost?', answer: 'Starter is £49 a month plus VAT for 1 user, Team is £99 for 3 and Business is £149 for 5. Each extra user is £29 a month. Every certificate type is on every plan.' },
        { question: 'Can I schedule and dispatch electricians with it?', answer: 'Yes. Put the job on the planner and drag it onto the electrician\'s day. It appears on their phone, and you can send their jobs to Google Calendar or Outlook too.' },
        { question: 'Does it suit a one-person electrical business?', answer: 'Yes. The Starter plan includes 1 user, with unlimited jobs and customers and every certificate type. You can add people or move up a plan later.' },
        { question: 'Does it check my test results?', answer: 'It helps you check them. Enter a Zs reading and Opscel looks up the maximum for that breaker or RCBO in BS 7671 and shows whether you are within the limit. An EIC can\'t be issued with incorrect polarity, an unfinished schedule or a missing signature.' },
        { question: 'Can I bring my customers and jobs from another system?', answer: 'Yes. You can import customers, sites, assets, products and past jobs from a spreadsheet or CSV file. Opscel matches the columns and flags duplicates before anything is saved.' },
        { question: 'Are the certificates up to date with Amendment 4?', answer: 'Yes. The EIC, EICR and Minor Works certificates follow BS 7671:2018+A4:2026.' },
        { question: 'Does it work without signal?', answer: 'Yes. Electricians can open jobs, fill in forms and take photos with no signal, and it sends when the phone is back online.' },
        { question: 'Does it work with Xero and QuickBooks?', answer: 'Yes, on the Team and Business plans. You post an invoice in one click and the payment status comes back.' },
        { question: 'Where is our data kept?', answer: 'Our databases and file storage are hosted in London. Some service providers process limited data outside the UK, as our privacy policy sets out.' },
        priceFaq,
    ],
    related: [
        { label: 'EIC, EICR or Minor Works: which one do you need?', href: '/blog/eic-vs-eicr-vs-minor-works-certificate' },
        { label: 'How to price electrical work', href: '/blog/how-to-price-electrical-work' },
        { label: 'BS 7671 Amendment 4: what changed', href: '/blog/bs-7671-amendment-4-2026-changes' },
        { label: 'EICR codes explained: C1, C2, C3 and FI', href: '/blog/bs-7671-eicr-codes-explained' },
        { label: 'How Opscel compares with FireCert, Joblogic and Commusoft', href: '/compare' },
        { label: 'What to export before you switch job software', href: '/blog/export-data-before-switching-job-software-uk' },
    ],
};
