import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

import Container from '@/components/Container';
import DataTable from '@/components/DataTable';
import FAQAccordion from '@/components/FAQAccordion';
import { CtaPair } from '@/components/CtaButtons';
import { inkBand } from '@/components/features/FeatureHero';
import CategoryFinder, { CategoryExplorer } from '@/components/tools/CategoryFinder';
import { siteDetails } from '@/data/siteDetails';
import { CATEGORY, CODES } from '@/lib/fireAlarmCategory';
import { pageTitle } from '@/lib/pageTitle';
import { generateBreadcrumbSchema, generateFAQSchema } from '@/lib/schema';

const PATH = '/tools/fire-alarm-category-finder';
const TITLE = 'Fire Alarm Categories: L1 to L5, M, P1 and P2 Finder';
const DESCRIPTION = 'Pick the building and see which fire alarm category is usual under BS 5839-1:2025, L1 to L5, M, P1 or P2, and where the detectors go. Free, no sign-up.';

export const metadata: Metadata = {
    alternates: { canonical: PATH },
    title: pageTitle(TITLE),
    description: DESCRIPTION,
    openGraph: { title: TITLE, description: DESCRIPTION, images: ['/images/og-image.jpg'] },
};

const faqs = [
    { question: 'Who decides the fire alarm category?', answer: 'A fire safety specialist, such as the fire risk assessor, or the authority that enforces fire safety law for the building. The Fire Industry Association says it isn’t the job of the alarm designer or contractor. If nobody has told you the category, state the one you are quoting for and ask the customer to have it confirmed before they order.' },
    { question: 'What is the difference between L1 and P1?', answer: 'Both put detectors almost everywhere. L1 is there to get people out. P1 is there to get firefighters in before the building is badly damaged, so it may not have sounders loud enough to wake people. If you need both, the system is L1/P1.' },
    { question: 'Is L5 the lowest level of protection?', answer: 'No. L5 is designed around one particular risk, so it can be a single detector or cover most of a building. Always write down exactly what it has to protect.' },
    { question: 'What does a category like L2/P2 or M/L5 mean?', answer: 'The system does two jobs and has to meet the recommendations for both. M/L5, for example, is call points throughout plus detectors for one particular risk.' },
    { question: 'Did the categories change in BS 5839-1:2025?', answer: 'The eight categories are the same. L2 now includes early warning for people in rooms where they sleep, so heat detectors are no longer preferred in bedrooms. L4 now includes a detector at the top of shafts such as lift wells.' },
    { question: 'Do these categories apply to houses and flats?', answer: 'Not inside them. Alarms in homes come under BS 5839-6, which uses grades and its own categories, such as LD2.' },
];

const SOURCES = [
    { label: 'BS 5839-1:2025, clauses 4 and 7 and Annex A (BSI, paid)', href: 'https://knowledge.bsigroup.com/products/fire-detection-and-fire-alarm-systems-for-buildings-code-of-practice-for-design-installation-commissioning-and-maintenance-of-systems-in-non-domestic-premises/standard' },
    { label: 'Fire Industry Association: selecting a fire alarm category (PDF, 2026)', href: 'https://www.fia.uk.com/static/0a7e11ea-ab5d-46b1-af30d8e32b25cc5a/FIA-Guidance-Fire-Alarm-Categories-Final.pdf' },
    { label: 'Fire Industry Association: guide to the changes in BS 5839-1:2025 (PDF)', href: 'https://www.fia.uk.com/static/10e3c380-28c0-499b-887aafd51d12eff6/Guide-to-the-changes-in-BS-5839-1-2025.pdf' },
    { label: 'GOV.UK: Approved Document B, fire safety in England', href: 'https://www.gov.uk/government/publications/fire-safety-approved-document-b' },
    { label: 'Scottish Government: building standards for fire alarms in non-domestic buildings', href: 'https://gov.scot/publications/building-standards-2017-non-domestic/2-fire/211-communication' },
];

const P = 'mt-4 text-lg leading-relaxed text-foreground/80';

const CategoryFinderPage: React.FC = () => (
    <article>
        {[
            generateFAQSchema(faqs),
            generateBreadcrumbSchema([
                { name: 'Home', url: siteDetails.siteUrl },
                { name: 'Fire alarm category finder', url: `${siteDetails.siteUrl}${PATH}` },
            ]),
        ].map((schema, i) => (
            <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        ))}

        <Container className="pt-28 md:pt-36">
            <div className="mx-auto max-w-6xl">
                <h1 className="max-w-3xl text-balance text-foreground" style={{ fontSize: 'clamp(2rem, 2.6vw + 1rem, 3.25rem)' }}>Which fire alarm category do you need?</h1>
                <p className="mb-8 mt-4 max-w-2xl text-lg leading-relaxed text-foreground/80">Pick the building and see the category that is usual under BS 5839-1:2025, and where the detectors go.</p>
                <CategoryFinder />
            </div>

            <div className="mx-auto max-w-3xl">
                <h2 className="mt-16 text-foreground">What do the fire alarm categories mean?</h2>
                <p className={P}>The letter says what the system is for. <strong>M</strong> is manual, <strong>L</strong> protects life and <strong>P</strong> protects property. The number says how much of the building has detectors. Tap one to see it.</p>
                <CategoryExplorer />
                <DataTable head={['Category', 'Where the detectors go', 'What it is for']} rows={CODES.map((c) => [c, CATEGORY[c].where, CATEGORY[c].aim])} />
                <p className={P}>L1 to L4 systems have call points as well as detectors.</p>

                <h2 className="mt-14 text-foreground">Which category is usual for each building?</h2>
                <p className={P}>These are starting points. The fire risk assessment can ask for more or less, and an insurer may want P1 or P2 added.</p>
                <DataTable
                    head={['Building', 'Usual category']}
                    rows={[
                        ['Offices, shops, factories, warehouses and restaurants', 'M'],
                        ['Hotels, hostels, student housing and HMOs', 'L1 or L2'],
                        ['Residential care homes and hospitals', 'L1'],
                        ['Clinics and health centres without beds', 'L2 or L3'],
                        ['Schools', 'M, often with P2, L4 or L5'],
                        ['Large pubs', 'M, or L2 if anyone sleeps there'],
                        ['Cinemas, theatres, clubs and leisure centres', 'M for fewer than 300 people, L1 to L4 above that'],
                        ['Covered shopping centres', 'L1 to L3'],
                        ['Stations and terminals', 'M/L5'],
                        ['Buildings where people leave in stages', 'L3'],
                    ]}
                />
                <p className={P}>Scotland has its own building standards for new buildings, and they can ask for a different category.</p>

                <h2 className="mt-14 text-foreground">What is the difference between L2 and L3?</h2>
                <p className={P}>L3 covers the escape routes and the rooms that open onto them. L2 starts with that and adds other rooms where a fire is more likely, or would put people in more danger, such as a plant room or bedrooms. An L2 specification has to name those extra rooms.</p>
            </div>
        </Container>

        <section className="mt-16 py-16 text-white md:py-20" style={inkBand}>
            <Container>
                <div className="mx-auto max-w-3xl">
                    <h2 className="text-balance text-white">Keep the category with the panel</h2>
                    <p className="mt-4 text-lg leading-relaxed text-white/80">In Opscel, each panel on the site register records its system category, zones and loops. It stays on the record, so nobody has to dig out the old certificate.</p>
                    <Link href="/fire-alarm-certificate-software" className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-semibold text-primary hover:underline">
                        See the fire alarm certificate software <FiArrowRight aria-hidden="true" />
                    </Link>
                    <CtaPair placement="category_finder_product" tone="dark" className="mt-5" />
                </div>
            </Container>
        </section>

        <Container className="py-16 md:py-20">
            <div className="mx-auto max-w-3xl">
                <h2 className="mb-6 text-foreground">Questions</h2>
                <FAQAccordion faqs={faqs} />
                <h2 className="mt-14 text-foreground">Related</h2>
                <ul className="mt-4 space-y-1">
                    {[
                        { label: 'Fire alarm zone plan template and maker', href: '/templates/fire-alarm-zone-plan' },
                        { label: 'Fire risk assessments explained', href: '/blog/fire-risk-assessment-uk' },
                        { label: 'Fire alarm certificates explained: which one do you need?', href: '/blog/fire-alarm-certificates-bs-5839-1' },
                        { label: 'False alarm rate calculator', href: '/tools/fire-alarm-false-alarm-rate-calculator' },
                    ].map((r) => (
                        <li key={r.href}><Link href={r.href} className="inline-flex min-h-[44px] items-center text-secondary hover:underline">{r.label}</Link></li>
                    ))}
                </ul>
                <h2 className="mt-12 text-foreground">Sources</h2>
                <ul className="mt-4 space-y-1 text-[0.95rem]">
                    {SOURCES.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-secondary hover:underline">{s.label}</a></li>)}
                </ul>
                <p className="mt-8 text-sm leading-relaxed text-foreground/70">General information, not technical advice: always work to the standard itself and the fire risk assessment. Opscel isn&apos;t connected with BSI. Checked 2 January 2027.</p>
            </div>
        </Container>
    </article>
);

export default CategoryFinderPage;
