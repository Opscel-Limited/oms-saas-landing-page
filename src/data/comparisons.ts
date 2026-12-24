import type { IFAQ } from '@/types';
import { featureShowcase, type IFeatureMock } from '@/data/featureShowcase';
import { EXTRA_USER_GBP, tiers } from '@/data/pricing';

// Comparison pages. UK rules on naming a competitor (CAP Code 3.33 to 3.43 and
// the 2008 marketing regulations) want every point fair, relevant and checkable:
// - take each fact about them from their own public site and list the page in `sources`
// - if their site doesn't say, write that we couldn't find it, never that they lack it
// - say plainly where they are cheaper or better
// - re-read their pages and move `checked` forward at least every three months

export interface IComparison {
    slug: string;
    name: string;
    metaTitle: string;
    metaDescription: string;
    title: string;
    intro: string;
    /** One line for the /compare card and the table there. */
    summary: string;
    priceFrom: string;
    mock: IFeatureMock;
    mockLabel: string;
    pickOpscel: string[];
    pickThem: string[];
    cost: { intro: string; rows: [team: string, opscel: string, them: string][]; note: string };
    features: { intro: string; rows: [feature: string, opscel: string, them: string][] };
    faqs: IFAQ[];
    sources: { label: string; href: string }[];
    checked: string;
}

/** The cheapest Opscel plan for this many users, from the live prices. */
function opscelCost(users: number): string {
    const [best] = tiers
        .map((t) => ({ name: t.name, total: t.priceGBP + Math.max(0, users - t.usersIncluded) * EXTRA_USER_GBP }))
        .sort((a, b) => a.total - b.total);
    return `£${best.total} (${best.name})`;
}

const priceOf = (name: string) => tiers.find((t) => t.name === name)!.priceGBP;
const halfPrice = 'New Opscel plans are half price for the first 3 months, not counting extra users.';

const switchFaq: IFAQ = {
    question: 'Can I bring my data across?',
    answer: 'Yes. Export your customers, sites and jobs as a spreadsheet and import them into Opscel. It matches the columns and flags duplicates first. Assets can be imported too, on the Business plan.',
};

export const comparisons: IComparison[] = [
    {
        slug: 'firecert',
        name: 'FireCert',
        metaTitle: 'FireCert Alternative for UK Fire Contractors',
        metaDescription: 'Opscel and FireCert compared for UK fire contractors: prices by team size, certificates, risk assessments and electrical work, and when FireCert is the better buy.',
        title: 'Opscel or FireCert: which suits your firm?',
        intro: 'Both are made for UK fire contractors, and both do BS 5839-1:2025 certificates on site. FireCert goes deeper on fire and security, and costs less for most teams. Opscel covers more kinds of work, including electrical.',
        summary: 'A fire and security certificate system with jobs, quotes and stock.',
        priceFrom: '£39 a month for 1 engineer, certificates only. £79 for up to 5 engineers',
        mock: featureShowcase['fire-risk-assessments'].mock,
        mockLabel: 'a fire risk assessment',
        pickOpscel: [
            'You do electrical work too, and need EICRs and EICs',
            'You carry out fire risk assessments',
            'You work alone and want jobs, quotes and invoices as well as certificates',
            'You want RAMS signed by your engineers in the same system',
        ],
        pickThem: [
            'You only do fire and security work',
            'You have several engineers and want the lowest monthly bill',
            'You certify domestic alarms, smoke control or dry risers',
            'You need to track stock in the warehouse and vans',
        ],
        cost: {
            intro: 'Opscel charges for each user, office staff included. FireCert charges by the number of engineers.',
            rows: [
                ['1 person, certificates only', opscelCost(1), '£39 (Certificates)'],
                ['1 person, with scheduling, quotes and invoicing', opscelCost(1), '£79 (Professional)'],
                ['3 engineers and 1 in the office', opscelCost(4), '£79 (Professional)'],
                ['10 engineers and 5 in the office', opscelCost(15), '£129 (Business)'],
            ],
            note: `Per month, on the cheapest Opscel plan for that many users. Opscel's asset register and customer portal need Business, from £${priceOf('Business')}. FireCert includes both in Professional. Opscel prices are plus VAT, and FireCert says it adds none. ${halfPrice}`,
        },
        features: {
            intro: 'The things that differ most, and the plan you need for each.',
            rows: [
                ['BS 5839-1:2025 fire alarm certificates', 'Yes, every plan', 'Yes, every plan'],
                ['Emergency lighting and extinguishers', 'Yes, every plan', 'Yes, every plan'],
                ['Certificates for domestic alarms, smoke control and dry risers', 'No', 'Yes, every plan'],
                ['Electrical certificates (BS 7671)', 'EIC, EICR and Minor Works, every plan', 'Minor Works is the only one we found named'],
                ['Fire risk assessments', 'Yes, every plan', 'No. Its site says it isn\'t built for them'],
                ['RAMS', 'Business', 'We couldn\'t find it listed'],
                ['Fire door inspections', 'Business', 'Yes, every plan'],
                ['Asset register with QR labels', 'Business', 'Professional and up'],
                ['Quotes', 'Customers accept online and can pay a deposit, every plan', 'Customers accept online, Professional and up'],
                ['Service contracts', 'Team and Business', 'Business and Unlimited'],
                ['Customer portal', 'Business', 'Professional and up'],
                ['Stock control', 'No', 'Business and Unlimited'],
                ['Xero and QuickBooks', 'Team and Business', 'Professional and up'],
                ['Works without signal', 'Yes', 'Yes, for signing certificates'],
                ['Free trial', '30 days, card needed', '14 days'],
            ],
        },
        faqs: [
            { question: 'Is Opscel cheaper than FireCert?', answer: `Sometimes. If you work alone and want jobs, quotes and invoices, Opscel is £${priceOf('Starter')} a month plus VAT and FireCert is £79. If you only need certificates, or you have a team, FireCert costs less.` },
            { question: 'Do both cover BS 5839-1:2025?', answer: 'Yes. Both have certificates for design, installation, commissioning, acceptance, verification and servicing.' },
            { question: 'Which is better for fire and electrical work?', answer: 'Opscel. EICs, EICRs, Minor Works and PAT are on every plan beside the fire certificates. On FireCert\'s site, Minor Works is the only BS 7671 certificate we found named.' },
            switchFaq,
        ],
        sources: [
            { label: 'FireCert: home page, plans and prices', href: 'https://firecert.uk/' },
            { label: 'FireCert: fire and security software, with FAQs', href: 'https://firecert.uk/fire-and-security-software' },
            { label: 'FireCert: fire alarm certificate software', href: 'https://firecert.uk/fire-alarm-certificate-software' },
            { label: 'FireCert: comparison with Joblogic, with certificate types', href: 'https://firecert.uk/joblogic-alternative' },
            { label: 'FireCert: certificate list, on its simPRO page', href: 'https://firecert.uk/simpro-alternative' },
        ],
        checked: '2026-12-24',
    },
    {
        slug: 'joblogic',
        name: 'Joblogic',
        metaTitle: 'Joblogic Alternative for Fire and Electrical Firms',
        metaDescription: 'Opscel and Joblogic compared for UK fire and electrical contractors: price for 1, 5 and 10 users, contracts, certificates, and when Joblogic is the better choice.',
        title: 'Opscel or Joblogic: which suits your firm?',
        intro: 'Joblogic is a large system for many trades, from sole traders to national contractors. Opscel is smaller and made for UK fire and electrical firms. You can see the price of every Opscel plan before you talk to anyone.',
        summary: 'Field service software for many trades, up to national contractors.',
        priceFrom: '£49 per user a month, billed yearly. Higher plans on request',
        mock: featureShowcase.defects.mock,
        mockLabel: 'defects becoming a remedial quote',
        pickOpscel: [
            'You do fire safety or electrical work and want the certificates ready to use',
            'You want service contracts at a price you can see',
            'You don\'t want to sign up for a year',
            'You have a small or growing team',
        ],
        pickThem: [
            'You cover many trades, or run facilities management contracts',
            'You need stock control, schedules of rates or route planning',
            'You use Sage for your accounts',
            'You want support at any hour of the day or night',
        ],
        cost: {
            intro: 'Joblogic\'s Standard plan is the only one with a published price.',
            rows: [
                ['1 user', opscelCost(1), '£49 (Standard)'],
                ['5 users', opscelCost(5), '£245 (Standard)'],
                ['10 users', opscelCost(10), '£490 (Standard)'],
            ],
            note: `Per month, on the cheapest Opscel plan for that many users. Opscel prices are plus VAT. Joblogic's page doesn't mention VAT, and its price is for yearly billing. The plans don't match exactly: Joblogic puts service contracts in Premium, which is priced on request. ${halfPrice}`,
        },
        features: {
            intro: 'Joblogic also sells add-ons through its Marketplace, so ask what a feature costs on the plan you want.',
            rows: [
                ['Published prices', 'All 3 plans', 'Standard only'],
                ['How long you sign up for', 'Cancel any time', 'Yearly packages, with offers for longer terms'],
                ['Free trial', '30 days, card needed', 'Yes on Standard, no card. A demo for higher plans'],
                ['Fire alarm certificates', 'BS 5839-1:2025, from design to servicing, every plan', 'Certificates stored against the site and asset. Ask which come ready-made'],
                ['Electrical certificates', 'EIC, EICR, Minor Works and PAT, every plan', 'Handles EICR and PAT records'],
                ['Service contracts', 'Team and Business', 'Premium and Enterprise, or an add-on'],
                ['Purchase orders', 'Team and Business', 'Premium and Enterprise'],
                ['Asset register', 'Business', 'Every plan'],
                ['Customer portal', 'Business', 'Enterprise, or an add-on'],
                ['Stock control', 'No', 'Enterprise'],
                ['Accounts software', 'Xero and QuickBooks, on Team and Business', 'Xero, Sage and QuickBooks, through its Marketplace'],
                ['Getting started', 'Set yourself up, with guides and videos', 'Guides on Standard, guided setup on Premium'],
            ],
        },
        faqs: [
            { question: 'Is Opscel cheaper than Joblogic?', answer: `For most small teams, on published prices. Five users cost £${priceOf('Business')} a month plus VAT on Opscel Business, and £245 on Joblogic Standard. For one user both start at £49.` },
            { question: 'Can I leave Opscel at any time?', answer: 'Yes. There is no yearly contract, and you can cancel during the 30-day trial without paying.' },
            { question: 'Is Joblogic better for a large company?', answer: 'It may well be. It offers a named account team, stock control and set-up help for firms with several sites. Opscel suits small and growing fire and electrical teams.' },
            switchFaq,
        ],
        sources: [
            { label: 'Joblogic: pricing, plan comparison and FAQs', href: 'https://www.joblogic.com/pricing' },
            { label: 'Joblogic: fire and security software', href: 'https://www.joblogic.com/industries/fire-and-security-software' },
            { label: 'Joblogic: electrical software', href: 'https://www.joblogic.com/industries/electrical-software' },
        ],
        checked: '2026-12-24',
    },
    {
        slug: 'commusoft',
        name: 'Commusoft',
        metaTitle: 'Commusoft Alternative for Fire and Electrical',
        metaDescription: 'Opscel and Commusoft compared for UK fire and electrical contractors: pricing, contract length, certificates and features, and when Commusoft is the better choice.',
        title: 'Opscel or Commusoft: which suits your firm?',
        intro: 'Commusoft is built mainly for plumbing, heating and gas firms, and electricians use it too. Opscel is made for fire safety and electrical contractors, with the certificates for both trades on every plan.',
        summary: 'Job management for plumbing, heating, gas and electrical firms.',
        priceFrom: 'No price on its UK site. You book a call',
        mock: featureShowcase.certificates.mock,
        mockLabel: 'a certificate being filled in',
        pickOpscel: [
            'You service fire alarms, emergency lighting or extinguishers',
            'You want to see the price and start today',
            'You don\'t want a 12-month contract',
            'You do both fire and electrical work',
        ],
        pickThem: [
            'You mainly do gas, plumbing or heating work',
            'You need stock control or vehicle tracking',
            'You use Sage for your accounts',
            'You want training included when you start',
        ],
        cost: {
            intro: 'We found no prices on Commusoft\'s UK site, so we can only show ours. Ask them for a quote for the same number of users.',
            rows: [
                ['1 user', opscelCost(1), 'Ask for a quote'],
                ['5 users', opscelCost(5), 'Ask for a quote'],
                ['10 users', opscelCost(10), 'Ask for a quote'],
            ],
            note: `Per month plus VAT, on the cheapest Opscel plan for that many users. Commusoft says all office staff, managers and engineers who use it need a licence. ${halfPrice}`,
        },
        features: {
            intro: 'Some Commusoft features depend on the plan. Its site says larger contracts and stock in several places need a higher one, so check when you ask for a price.',
            rows: [
                ['Published prices', 'All 3 plans', 'No'],
                ['How long you sign up for', 'Cancel any time', '12 months. Extra monthly and daily licences can be added'],
                ['Fire alarm certificates', 'BS 5839-1:2025, from design to servicing, every plan', 'We found none named. It has a form builder'],
                ['Electrical certificates', 'EIC, EICR, Minor Works and PAT, every plan', 'Yes. Its site doesn\'t list which'],
                ['Gas certificates', 'No', 'Yes, including landlord certificates (CP12)'],
                ['Free trial', '30 days, card needed', 'Mentioned on its site. You book a call first'],
                ['Works without signal', 'Yes, every plan', 'Yes, every plan'],
                ['Quotes with several options', 'Team and Business', 'Yes, every plan'],
                ['Service contracts', 'Team and Business', 'Yes'],
                ['Customer portal', 'Business', 'Yes'],
                ['Stock control', 'No', 'Yes'],
                ['Vehicle tracking', 'No', 'Fleet+ add-on'],
                ['Accounts software', 'Xero and QuickBooks, on Team and Business', 'Xero, QuickBooks and Sage'],
                ['Getting started', 'Set yourself up, with guides and videos', 'Training is part of the package'],
            ],
        },
        faqs: [
            { question: 'How much does Commusoft cost?', answer: 'We found no prices on its UK site on 24 December 2026. It asks you to book a call. Ask for the total for your team, the contract length and any set-up cost.' },
            { question: 'Does Opscel do gas certificates?', answer: 'No. If gas work is a big part of what you do, Commusoft or another gas system will suit you better.' },
            { question: 'Can I leave Opscel at any time?', answer: 'Yes. There is no yearly contract, and you can cancel during the 30-day trial without paying.' },
            switchFaq,
        ],
        sources: [
            { label: 'Commusoft: plans, licences and FAQs', href: 'https://www.commusoft.com/en-gb/plans/' },
            { label: 'Commusoft: industries', href: 'https://www.commusoft.com/en-gb/industries/' },
            { label: 'Commusoft: electrical contractor software', href: 'https://www.commusoft.com/en-gb/industries/electrical-contractor-software/' },
            { label: 'Commusoft: gas engineer software', href: 'https://www.commusoft.com/en-gb/industries/gas-engineer-software/' },
            { label: 'Commusoft: digital forms', href: 'https://www.commusoft.com/en-gb/features/digital-forms-software/' },
            { label: 'Commusoft: integrations', href: 'https://www.commusoft.com/en-gb/integrations/' },
            { label: 'Commusoft: FAQs', href: 'https://www.commusoft.com/en-gb/faqs/' },
        ],
        checked: '2026-12-24',
    },
];

export const getComparison = (slug: string) => comparisons.find((c) => c.slug === slug);
