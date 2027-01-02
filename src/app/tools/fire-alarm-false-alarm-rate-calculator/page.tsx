import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

import Container from '@/components/Container';
import DataTable from '@/components/DataTable';
import FAQAccordion from '@/components/FAQAccordion';
import { CtaPair } from '@/components/CtaButtons';
import { inkBand } from '@/components/features/FeatureHero';
import FalseAlarmCalculator from '@/components/tools/FalseAlarmCalculator';
import { siteDetails } from '@/data/siteDetails';
import { pageTitle } from '@/lib/pageTitle';
import { generateBreadcrumbSchema, generateFAQSchema } from '@/lib/schema';

const PATH = '/tools/fire-alarm-false-alarm-rate-calculator';
const TITLE = 'Fire Alarm False Alarm Rate Calculator (BS 5839-1)';
const DESCRIPTION = 'Work out a fire alarm’s false alarm rate per 100 detectors, and see if BS 5839-1:2025 calls for a review, a preliminary or an in-depth investigation.';

export const metadata: Metadata = {
    alternates: { canonical: PATH },
    title: pageTitle(TITLE),
    description: DESCRIPTION,
    openGraph: { title: TITLE, description: DESCRIPTION, images: ['/images/og-image.jpg'] },
};

const faqs = [
    { question: 'Do false alarms from call points count?', answer: 'Not in the rate. The worked examples in BS 5839-1:2025 divide only the false alarms from automatic detectors. But call points do count towards the other limits, such as more than two false alarms a year on a small system.' },
    { question: 'What if the system has no automatic detectors?', answer: 'There is no rate to work out, because there is nothing to divide by. Put “not applicable” on the service certificate. You should still record and review each false alarm.' },
    { question: 'How do I count an aspirating or beam detector?', answer: 'Count each one as a single detector. The worked examples in the standard do the same, however large the area it covers.' },
    { question: 'How often should I work the rate out?', answer: 'At every service visit, using the 12 months before it. Write it in the logbook.' },
    { question: 'Who does the in-depth investigation?', answer: 'The customer arranges it, on your advice. It can be done by the servicing company, the system’s manufacturer or a qualified third party such as a consultant.' },
];

const FalseAlarmRatePage: React.FC = () => (
    <article>
        {[
            generateFAQSchema(faqs),
            generateBreadcrumbSchema([
                { name: 'Home', url: siteDetails.siteUrl },
                { name: 'False alarm rate calculator', url: `${siteDetails.siteUrl}${PATH}` },
            ]),
        ].map((schema, i) => (
            <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        ))}

        <Container className="pt-28 md:pt-36">
            <div className="mx-auto max-w-5xl">
                <h1 className="max-w-3xl text-balance text-foreground" style={{ fontSize: 'clamp(2rem, 2.6vw + 1rem, 3.25rem)' }}>Fire alarm false alarm rate calculator</h1>
                <p className="mb-8 mt-4 max-w-2xl text-lg leading-relaxed text-foreground/80">Get the rate per 100 detectors for your service certificate, and see what BS 5839-1:2025 says to do about it.</p>
                <FalseAlarmCalculator />
            </div>

            <div className="mx-auto max-w-3xl">
                <h2 className="mt-16 text-foreground">How do you calculate it?</h2>
                <p className="mt-4 text-lg leading-relaxed text-foreground/80">Take the false alarms from automatic detectors in the last 12 months. Multiply by 100, then divide by the number of automatic detectors.</p>
                <p className="mt-4 text-lg leading-relaxed text-foreground/80">For example, 7 false alarms on a system with 150 detectors: 7 × 100 ÷ 150 = <strong>4.67</strong>. That&apos;s over 4, so it needs a preliminary investigation.</p>

                <h2 className="mt-14 text-foreground">When do you need to investigate?</h2>
                <p className="mt-4 text-lg leading-relaxed text-foreground/80">The rate is only one of the triggers. Any one of these is enough.</p>
                <DataTable
                    head={['If there was…', 'Do this']}
                    rows={[
                        ['Any false alarm at all', 'Review'],
                        ['A rate over 4 per 100 detectors', 'Preliminary investigation'],
                        ['More than ten false alarms since the last service', 'Preliminary investigation'],
                        ['More than one from the same device since the last service', 'Preliminary investigation'],
                        ['A cause that keeps coming back', 'Preliminary investigation'],
                        ['More than two unwanted signals to the fire service in 12 months', 'Preliminary investigation'],
                        ['A rate over 5, on a system with more than 40 detectors', 'In-depth investigation'],
                        ['More than two from the same device in 12 months, on a system with more than 40 detectors', 'In-depth investigation'],
                        ['More than two false alarms in 12 months, on a system with 40 detectors or fewer', 'In-depth investigation'],
                    ]}
                />
                <p className="mt-4 leading-relaxed text-foreground/70">Small systems trip the limit quickly. One false alarm on 22 detectors is already a rate of 4.55.</p>
            </div>
        </Container>

        <section className="mt-16 py-16 text-white md:py-20" style={inkBand}>
            <Container>
                <div className="mx-auto max-w-3xl">
                    <h2 className="text-balance text-white">Let the certificate do the sum</h2>
                    <p className="mt-4 text-lg leading-relaxed text-white/80">In Opscel, the engineer fills in the fire alarm service certificate on their phone and the false alarm rate is worked out for them. Any faults they find can go straight into a quote.</p>
                    <Link href="/fire-alarm-certificate-software" className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-semibold text-primary hover:underline">
                        See the fire alarm certificate software <FiArrowRight aria-hidden="true" />
                    </Link>
                    <CtaPair placement="false_alarm_tool" tone="dark" className="mt-5" />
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
                        { label: 'Free fire alarm service certificate template', href: '/templates/fire-alarm-service-certificate' },
                        { label: 'Free fire alarm log book template', href: '/templates/fire-alarm-log-book' },
                        { label: 'Fire alarm category finder: L1 to L5, M, P1 and P2', href: '/tools/fire-alarm-category-finder' },
                        { label: 'Fire alarm servicing under BS 5839-1:2025: what changed', href: '/blog/fire-alarm-servicing-bs-5839-1-2025' },
                        { label: 'Fire alarm certificates explained: which one do you need?', href: '/blog/fire-alarm-certificates-bs-5839-1' },
                    ].map((r) => (
                        <li key={r.href}><Link href={r.href} className="inline-flex min-h-[44px] items-center text-secondary hover:underline">{r.label}</Link></li>
                    ))}
                </ul>
                <h2 className="mt-12 text-foreground">Sources</h2>
                <ul className="mt-4 space-y-1 text-[0.95rem]">
                    <li><a href="https://knowledge.bsigroup.com/products/fire-detection-and-fire-alarm-systems-for-buildings-code-of-practice-for-design-installation-commissioning-and-maintenance-of-systems-in-non-domestic-premises/standard" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-secondary hover:underline">BS 5839-1:2025, clause 31 and Annex F (BSI, paid)</a></li>
                    <li><a href="https://www.fia.uk.com/static/10e3c380-28c0-499b-887aafd51d12eff6/Guide-to-the-changes-in-BS-5839-1-2025.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-secondary hover:underline">FIA: Guide to the changes in BS 5839-1:2025 (free)</a></li>
                </ul>
                <p className="mt-8 text-sm leading-relaxed text-foreground/70">For systems in non-domestic buildings. General information, not technical advice: always work to the standard itself and your certification body&apos;s requirements. Opscel isn&apos;t connected with BSI.</p>
            </div>
        </Container>
    </article>
);

export default FalseAlarmRatePage;
