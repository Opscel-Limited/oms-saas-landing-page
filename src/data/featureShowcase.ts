import { clip, type IVideoClip } from '@/data/videos';

// What the feature pages SHOW: one small app screen per feature (FeatureMock),
// the plan it comes with, the product video that fits it, and how features are
// grouped in the menu and on /features. Example data only: the same fictional
// customer (Harbour View Care Home) as WorkflowProof. Plans must match
// pricing.ts. Tailwind doesn't scan src/data, so only tone NAMES live here.

export type MockTone = 'ok' | 'warn' | 'info';

export interface IFeatureMock {
    path: string;
    crumb: string;
    heading: string;
    /** Label before and after the rows have played through. */
    pill: [before: string, after: string];
    rows: { label: string; detail: string; status: string; tone: MockTone }[];
    /** The notification that lands at the end. */
    toast: { title: string; meta: string };
}

export type FeaturePlan = 'Every plan' | 'Team and Business plans' | 'Business plan';

export interface IFeatureShowcase {
    /** Short plain name for menus and cards. */
    name: string;
    plan: FeaturePlan;
    mock: IFeatureMock;
    videos?: IVideoClip[];
}

export const featureShowcase: Record<string, IFeatureShowcase> = {
    dashboard: {
        name: 'Dashboard',
        plan: 'Every plan',
        mock: {
            path: 'dashboard', crumb: 'Dashboard / Thu 24 Sep', heading: 'Needs attention', pill: ['4 to do', 'All clear'],
            rows: [
                { label: 'J-3097 Marlow House', detail: 'No engineer', status: 'Assigned', tone: 'info' },
                { label: 'Harbour View defects', detail: '2 to quote', status: 'Quoted', tone: 'ok' },
                { label: 'Certificate to check', detail: 'J-3088', status: 'Issued', tone: 'ok' },
                { label: 'Invoice overdue', detail: 'Kestrel Court', status: 'Chased', tone: 'warn' },
            ],
            toast: { title: 'Nothing left to chase', meta: 'Dashboard · 09:10' },
        },
    },
    'field-service': {
        name: 'Field app',
        plan: 'Every plan',
        videos: [clip('field-start-your-day')],
        mock: {
            path: 'field', crumb: 'Field / J-3088', heading: 'Fire alarm service', pill: ['On site · offline', 'Synced'],
            rows: [
                { label: 'Checked in', detail: '13:04', status: 'Done', tone: 'ok' },
                { label: '38 devices tested', detail: 'BS 5839-1', status: 'Done', tone: 'ok' },
                { label: 'Photos added', detail: 'Call point, corridor 2F', status: '3 photos', tone: 'info' },
                { label: 'Customer signature', detail: 'M. Okafor', status: 'Signed', tone: 'ok' },
            ],
            toast: { title: 'Back in signal, all synced', meta: 'J-3088 · 14:41' },
        },
    },
    jobs: {
        name: 'Jobs and scheduling',
        plan: 'Every plan',
        videos: [clip('quote-to-scheduled-job')],
        mock: {
            path: 'schedule', crumb: 'Schedule / Thu 24 Sep', heading: 'Today’s jobs', pill: ['Planning', '4 booked'],
            rows: [
                { label: 'J-3088 Harbour View', detail: 'Priya S. · 13:00', status: 'Booked', tone: 'info' },
                { label: 'J-3091 Kestrel Court', detail: 'Tom R. · 09:30', status: 'On site', tone: 'warn' },
                { label: 'J-3094 St Aldhelm’s', detail: 'Priya S. · 09:00', status: 'Complete', tone: 'ok' },
                { label: 'J-3097 Marlow House', detail: 'Tom R. · 14:00', status: 'Booked', tone: 'info' },
            ],
            toast: { title: 'J-3088 sent to Priya', meta: 'Field app · 10:43' },
        },
    },
    'service-contracts': {
        name: 'Service contracts',
        plan: 'Team and Business plans',
        mock: {
            path: 'contracts', crumb: 'Contracts / Harbour View', heading: 'Six-monthly fire alarm service', pill: ['Active', 'Next visit drafted'],
            rows: [
                { label: 'September visit', detail: 'J-3088', status: 'Complete', tone: 'ok' },
                { label: 'March visit', detail: 'Due 24 Mar', status: 'Drafted', tone: 'info' },
                { label: 'Annual fee', detail: 'INV-1050', status: 'Raised', tone: 'ok' },
                { label: 'Renewal', detail: 'Ends 30 Sep', status: 'Flagged', tone: 'warn' },
            ],
            toast: { title: 'March visit is ready to book', meta: 'Harbour View Care Home' },
        },
    },
    'remote-monitoring': {
        name: 'Remote monitoring',
        plan: 'Business plan',
        mock: {
            path: 'monitoring', crumb: 'Monitoring / MC-00214', heading: 'Panel fault, Kestrel Court', pill: ['Open', 'Closed remotely'],
            rows: [
                { label: 'Signal from monitoring centre', detail: '02:14', status: 'Logged', tone: 'info' },
                { label: 'Keyholder called', detail: 'J. Adeyemi', status: 'Reached', tone: 'ok' },
                { label: 'Panel reset by phone', detail: '02:31', status: 'Restored', tone: 'ok' },
                { label: 'Engineer visit', detail: 'Not needed', status: 'No van', tone: 'ok' },
            ],
            toast: { title: 'Case closed, no call-out', meta: 'MC-00214 · 02:33' },
        },
    },
    customers: {
        name: 'Customers and sites',
        plan: 'Every plan',
        videos: [clip('add-first-customer')],
        mock: {
            path: 'customers', crumb: 'Customers / Harbour View Care Home', heading: 'Everything on one customer', pill: ['Loading history', 'Up to date'],
            rows: [
                { label: 'Main site', detail: 'Harbour Road', status: '38 devices', tone: 'info' },
                { label: 'Site contact', detail: 'M. Okafor', status: 'Primary', tone: 'info' },
                { label: 'Last service', detail: 'J-3088', status: 'Complete', tone: 'ok' },
                { label: 'Open quote', detail: 'Q-2431', status: 'Sent', tone: 'warn' },
            ],
            toast: { title: 'Quote Q-2431 sent', meta: 'M. Okafor · 16:20' },
        },
    },
    certificates: {
        name: 'Digital certificates',
        plan: 'Every plan',
        videos: [clip('field-electrical-certificate'), clip('field-fire-alarm-service')],
        mock: {
            path: 'certificates', crumb: 'Certificates / BS 5839-1', heading: 'Inspection and servicing', pill: ['Draft', 'Issued'],
            rows: [
                { label: 'Premises', detail: 'Harbour View Care Home', status: 'Filled', tone: 'ok' },
                { label: 'Devices tested', detail: '38 of 38', status: 'Checked', tone: 'ok' },
                { label: 'Engineer', detail: 'Priya S.', status: 'Signed', tone: 'ok' },
                { label: 'Customer', detail: 'M. Okafor', status: 'Signed', tone: 'ok' },
            ],
            toast: { title: 'Certificate emailed', meta: 'M. Okafor · 14:41' },
        },
    },
    defects: {
        name: 'Defects to quotes',
        plan: 'Every plan',
        videos: [clip('field-photos-parts-defects')],
        mock: {
            path: 'defects', crumb: 'Defects / Harbour View', heading: 'Found on today’s visit', pill: ['2 defects', 'Quote ready'],
            rows: [
                { label: 'Sounder, corridor 2F', detail: 'No output', status: 'Major', tone: 'warn' },
                { label: 'Smoke detector, lounge', detail: 'Head missing', status: 'Major', tone: 'warn' },
                { label: 'Photos and parts', detail: 'From the engineer', status: 'Attached', tone: 'info' },
                { label: 'Remedial quote', detail: 'Q-2431', status: 'Drafted', tone: 'ok' },
            ],
            toast: { title: 'One quote, both defects', meta: 'Q-2431 · 14:45' },
        },
    },
    quotations: {
        name: 'Quotes',
        plan: 'Every plan',
        videos: [clip('quote-to-scheduled-job')],
        mock: {
            path: 'quotes', crumb: 'Quotes / Q-2417', heading: 'Harbour View Care Home', pill: ['Sent', 'Accepted'],
            rows: [
                { label: 'Annual BS 5839-1 service', detail: '38 devices', status: '£620.00', tone: 'info' },
                { label: 'Smoke detector × 2', detail: 'Replacement', status: '£190.00', tone: 'info' },
                { label: 'Labour', detail: 'Detector replacement', status: '£260.00', tone: 'info' },
                { label: 'Total inc. VAT', detail: 'For M. Okafor', status: '£1,284.00', tone: 'ok' },
            ],
            toast: { title: 'Accepted online', meta: 'M. Okafor · 10:42' },
        },
    },
    invoicing: {
        name: 'Invoicing',
        plan: 'Every plan',
        videos: [clip('on-site-to-invoice')],
        mock: {
            path: 'invoices', crumb: 'Invoices / INV-1042', heading: 'From job J-3088', pill: ['Draft', 'Paid'],
            rows: [
                { label: 'Lines from the job', detail: 'Labour and parts', status: 'Added', tone: 'ok' },
                { label: 'VAT', detail: '20%', status: '£214.00', tone: 'info' },
                { label: 'Emailed', detail: 'accounts contact', status: 'Sent', tone: 'info' },
                { label: 'Payment', detail: '£1,284.00', status: 'Received', tone: 'ok' },
            ],
            toast: { title: 'INV-1042 paid', meta: '£1,284.00 · 16:05' },
        },
    },
    'purchase-orders': {
        name: 'Purchase orders',
        plan: 'Team and Business plans',
        mock: {
            path: 'purchase-orders', crumb: 'Purchase orders / PO-1042', heading: 'Parts for J-3102', pill: ['Draft', 'Sent'],
            rows: [
                { label: 'Optical detector × 2', detail: 'From the quote', status: 'Added', tone: 'ok' },
                { label: 'Sounder × 1', detail: 'From the quote', status: 'Added', tone: 'ok' },
                { label: 'Delivery', detail: 'Harbour Road', status: 'To site', tone: 'info' },
                { label: 'Supplier', detail: 'Emailed as PDF', status: 'Sent', tone: 'ok' },
            ],
            toast: { title: 'PO-1042 sent to supplier', meta: 'Nothing retyped' },
        },
    },
    'accounting-integration': {
        name: 'Xero and QuickBooks',
        plan: 'Team and Business plans',
        mock: {
            path: 'accounting', crumb: 'Accounting / Xero', heading: 'Posted today', pill: ['Connected', 'In sync'],
            rows: [
                { label: 'Customer matched', detail: 'Harbour View', status: 'Linked', tone: 'ok' },
                { label: 'INV-1042', detail: '£1,284.00', status: 'Posted', tone: 'ok' },
                { label: 'Tax code', detail: '20% VAT on income', status: 'Mapped', tone: 'info' },
                { label: 'Payment', detail: 'From Xero', status: 'Matched', tone: 'ok' },
            ],
            toast: { title: 'Paid in Xero, paid in Opscel', meta: 'INV-1042 · 16:05' },
        },
    },
    'customer-portal': {
        name: 'Customer portal',
        plan: 'Business plan',
        mock: {
            path: 'portal', crumb: 'Portal / Harbour View Care Home', heading: 'Welcome back, M. Okafor', pill: ['1 to approve', 'All done'],
            rows: [
                { label: 'Quote Q-2431', detail: 'Remedial works', status: 'Approved', tone: 'ok' },
                { label: 'Fire alarm certificate', detail: '24 Sep', status: 'Download', tone: 'info' },
                { label: 'Next visit', detail: '24 Mar', status: 'Booked', tone: 'info' },
                { label: 'Invoice INV-1042', detail: '£1,284.00', status: 'Paid', tone: 'ok' },
            ],
            toast: { title: 'Customer approved Q-2431', meta: 'Portal · 17:02' },
        },
    },
    assets: {
        name: 'Asset register',
        plan: 'Business plan',
        videos: [clip('fire-door-inspection-end-to-end')],
        mock: {
            path: 'assets', crumb: 'Assets / Harbour View', heading: 'Asset register', pill: ['Building', '38 devices'],
            rows: [
                { label: 'Control panel', detail: 'Reception', status: 'Serviced', tone: 'ok' },
                { label: 'Smoke detector', detail: 'Lounge · Z1·L1/004', status: 'Serviced', tone: 'ok' },
                { label: 'Call point', detail: 'Corridor 2F · Z2·L1/012', status: 'Serviced', tone: 'ok' },
                { label: 'Sounder', detail: 'Corridor 2F · Z2·L1/015', status: 'Defect', tone: 'warn' },
            ],
            toast: { title: 'Register updated from J-3088', meta: 'No re-keying · 14:41' },
        },
    },
    'data-import': {
        name: 'Data import',
        plan: 'Every plan',
        mock: {
            path: 'import', crumb: 'Import / customers.csv', heading: 'Bring your data in', pill: ['Checking', 'Imported'],
            rows: [
                { label: '“Company Name”', detail: '→ Business name', status: 'Matched', tone: 'ok' },
                { label: '“Post Code”', detail: '→ Postcode', status: 'Matched', tone: 'ok' },
                { label: 'Possible duplicates', detail: '3 rows', status: 'Review', tone: 'warn' },
                { label: 'Ready to import', detail: '497 rows', status: 'Done', tone: 'ok' },
            ],
            toast: { title: '497 customers imported', meta: '3 left for you to review' },
        },
    },
    team: {
        name: 'Team and permissions',
        plan: 'Every plan',
        mock: {
            path: 'settings/team', crumb: 'Settings / Team', heading: 'Who sees what', pill: ['Inviting', '4 active'],
            rows: [
                { label: 'Priya S.', detail: 'Engineer', status: 'Field app only', tone: 'info' },
                { label: 'Tom R.', detail: 'Engineer', status: 'Field app only', tone: 'info' },
                { label: 'Leah K.', detail: 'Accounts', status: 'Invoices', tone: 'ok' },
                { label: 'Sam D.', detail: 'Site Manager', status: 'No financials', tone: 'warn' },
            ],
            toast: { title: 'Sam joined the team', meta: 'Site Manager' },
        },
    },
    templates: {
        name: 'Branding and templates',
        plan: 'Every plan',
        mock: {
            path: 'settings/branding', crumb: 'Settings / Branding', heading: 'Your name on every document', pill: ['Editing', 'Saved'],
            rows: [
                { label: 'Logo', detail: 'your-logo.png', status: 'Uploaded', tone: 'ok' },
                { label: 'Brand colour', detail: 'Headers and lines', status: 'Set', tone: 'ok' },
                { label: 'Footer', detail: 'Company details', status: 'Set', tone: 'ok' },
                { label: 'Preview', detail: 'Certificate, quote, invoice', status: 'Ready', tone: 'info' },
            ],
            toast: { title: 'Applied to every PDF', meta: 'Certificates, quotes, invoices' },
        },
    },
    'fire-door-inspections': {
        name: 'Fire door inspections',
        plan: 'Business plan',
        mock: {
            path: 'jobs/J-3104', crumb: 'Marlow House / Level 1', heading: 'Fire Door Inspection', pill: ['4 to do', 'Report ready'],
            rows: [
                { label: 'FD-1.01', detail: 'Stair door, communal', status: 'Pass', tone: 'ok' },
                { label: 'FD-1.02', detail: 'Flat 1 entrance', status: 'Pass', tone: 'ok' },
                { label: 'FD-1.03', detail: 'Self-closer not latching', status: 'Remediate', tone: 'warn' },
                { label: 'FD-1.04', detail: 'Flat 3, no answer', status: 'No access', tone: 'info' },
            ],
            toast: { title: 'Report ready to send', meta: '1 door to quote' },
        },
        videos: [clip('fire-door-inspection-end-to-end')],
    },
    'fire-risk-assessments': {
        name: 'Fire risk assessments',
        plan: 'Every plan',
        mock: {
            path: 'certificates', crumb: 'Certificates / Fire Risk Assessment', heading: 'Harbour View Care Home', pill: ['Draft', 'Issued'],
            rows: [
                { label: 'Escape routes', detail: 'Storage in the stairwell', status: 'High Severity', tone: 'warn' },
                { label: 'Fire doors', detail: 'Bin store door not closing', status: 'Medium Severity', tone: 'info' },
                { label: 'Action plan', detail: '2 actions, 3 photos', status: 'Dated', tone: 'ok' },
                { label: 'Assessor', detail: 'Priya S.', status: 'Signed', tone: 'ok' },
            ],
            toast: { title: 'Report issued', meta: 'First action due in 7 days' },
        },
    },
    rams: {
        name: 'RAMS',
        plan: 'Business plan',
        mock: {
            path: 'jobs/J-3088', crumb: 'Job J-3088 / Risk Assessment', heading: 'RAMS, revision 2', pill: ['Sent', 'Approved'],
            rows: [
                { label: 'Site RAMS', detail: 'Harbour View Care Home', status: 'Loaded', tone: 'info' },
                { label: 'Priya S.', detail: 'Read and understood', status: '08:12', tone: 'ok' },
                { label: 'Tom R.', detail: 'Read and understood', status: '08:15', tone: 'ok' },
                { label: 'Client approval', detail: 'M. Okafor', status: 'Approved', tone: 'ok' },
            ],
            toast: { title: 'RAMS approved', meta: 'M. Okafor, by email link' },
        },
    },
};

/** How features are grouped in the menu and on /features. Every slug appears once. */
export const featureGroups: { title: string; slugs: string[] }[] = [
    { title: 'Win and plan', slugs: ['quotations', 'jobs', 'service-contracts', 'customers', 'rams'] },
    { title: 'On site', slugs: ['field-service', 'certificates', 'defects', 'assets', 'fire-door-inspections', 'fire-risk-assessments'] },
    { title: 'Get paid', slugs: ['invoicing', 'purchase-orders', 'accounting-integration', 'customer-portal'] },
    { title: 'Run the office', slugs: ['dashboard', 'remote-monitoring', 'team', 'templates', 'data-import'] },
];

/** The tabs of the /features tour, in the order a job happens. */
export const tourStops: { slug: string; line: string }[] = [
    { slug: 'quotations', line: 'Customers accept from their email. No chasing.' },
    { slug: 'jobs', line: 'Accepted quotes become jobs on the planner.' },
    { slug: 'field-service', line: 'Engineers finish the job on their phone, even offline.' },
    { slug: 'certificates', line: 'Filled from the job, checked before it goes.' },
    { slug: 'defects', line: 'Faults found on site become the next quote.' },
    { slug: 'invoicing', line: 'Out the same day, built from the job.' },
];

/** In the product, without a feature page yet: linked to what does explain them. */
export const alsoInOpscel: { name: string; body: string; href: string }[] = [
    { name: 'The Planner', body: 'Every engineer’s week on one board. Book work by dragging it into place.', href: '/blog/introducing-the-planner' },
    { name: 'Job profitability', body: 'Estimated against actual on every job, with the labour rates behind it.', href: '/docs/job-profitability' },
    { name: 'Reports', body: 'Jobs and quotations reports with date ranges and export.', href: '/docs/reports' },
];
