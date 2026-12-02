import type { Metadata } from 'next';
import { FiMapPin, FiShield, FiWifiOff, FiCheck, FiArrowUp } from 'react-icons/fi';

import Container from '@/components/Container';
import DemoStage from '@/components/demo/DemoStage';
import DemoBooking from '@/components/demo/DemoBooking';
import { companyDetails } from '@/data/companyDetails';
import { ctaLinks } from '@/data/cta';

export const metadata: Metadata = {
    title: 'Book a 15-minute demo | Opscel',
    description: 'See a real fire safety or electrical job go from quote to certificate to paid invoice in Opscel. Pick a 15-minute slot that suits you.',
    alternates: { canonical: '/demo' },
};

const LEAVE_WITH = [
    'Your certificates in Opscel: BS 5839, BS 7671 and the rest of the 18 types',
    'Straight answers on pricing, importing your customers and sites, and how engineers use it',
    'No obligation. Start the 30-day free trial whenever you’re ready',
];

/**
 * Booking first: the page's one job is a booked slot. The calendar is on the
 * first screen (phones: right after the heading); the product walkthrough sits
 * below as optional context.
 */
const DemoPage: React.FC = () => (
    <>
        <section id="book" className="scroll-mt-20 bg-hero-background pt-28 pb-16 md:pt-32 md:pb-20">
            <Container>
                <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-8">
                    {/* heading: first on every screen size */}
                    <div className="lg:col-start-1 lg:row-start-1">
                        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-sm font-semibold text-foreground/80">
                            <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                            15 minutes · free · no obligation
                        </p>
                        <h1 className="mt-5 text-foreground text-balance" style={{ fontSize: 'clamp(2.25rem, 3vw + 1rem, 3.5rem)' }}>
                            Book your demo
                        </h1>
                        <p className="mt-4 text-xl leading-relaxed text-foreground/80">
                            We&apos;ll walk one real job from quote to paid invoice, answer your questions, and show you exactly how it fits your business.
                        </p>
                    </div>

                    {/* calendar: right column on desktop, straight after the heading on phones */}
                    <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2">
                        <DemoBooking />
                    </div>

                    {/* details: below the calendar on phones */}
                    <div className="lg:col-start-1 lg:row-start-2">
                        <p className="font-heading text-sm font-bold uppercase tracking-[0.08em] text-foreground/70">You&apos;ll leave with</p>
                        <ul className="mt-4 flex flex-col gap-3.5">
                            {LEAVE_WITH.map((t) => (
                                <li key={t} className="flex gap-3">
                                    <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-primary text-primary-foreground" aria-hidden="true"><FiCheck size={14} /></span>
                                    <span className="text-[1.0625rem] leading-relaxed text-foreground/85">{t}</span>
                                </li>
                            ))}
                        </ul>

                        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6 text-sm text-foreground/70">
                            <li className="flex items-center gap-2"><FiMapPin aria-hidden="true" className="text-secondary" />Data hosted in the UK</li>
                            <li className="flex items-center gap-2"><FiShield aria-hidden="true" className="text-secondary" />ICO registered · {companyDetails.compliance.icoRegistrationNumber}</li>
                            <li className="flex items-center gap-2"><FiWifiOff aria-hidden="true" className="text-secondary" />Works with no signal on site</li>
                        </ul>

                        <p className="mt-8 text-foreground/75" data-cta-placement="demo_trial_link">
                            Rather try it yourself first?{' '}
                            <a href={ctaLinks.trial} className="font-semibold text-foreground underline underline-offset-4 hover:text-secondary">
                                Start a 30-day free trial
                            </a>
                        </p>
                    </div>
                </div>
            </Container>
        </section>

        {/* optional context: what the 15 minutes look like */}
        <section
            aria-labelledby="walkthrough-heading"
            className="py-16 md:py-24 text-white"
            style={{
                background:
                    'radial-gradient(900px 500px at 75% 40%, rgba(48,79,255,0.32), transparent 70%), linear-gradient(rgba(169,176,214,0.06) 1px, transparent 1px) 0 0 / 32px 32px, linear-gradient(90deg, rgba(169,176,214,0.06) 1px, transparent 1px) 0 0 / 32px 32px, #0b1030',
            }}
        >
            <Container>
                <DemoStage
                    intro={
                        <h2 id="walkthrough-heading" className="mb-8 max-w-xl text-white text-balance">
                            Here&apos;s the job we&apos;ll walk through
                        </h2>
                    }
                />
                <div className="mt-12 flex justify-center lg:justify-start">
                    <a
                        href="#book"
                        className="inline-flex h-12 items-center gap-2 rounded-full border-[1.5px] border-white/35 px-6 font-heading font-bold text-white transition-colors duration-mechanical hover:border-white hover:bg-white/10"
                    >
                        <FiArrowUp aria-hidden="true" /> Back to the calendar
                    </a>
                </div>
            </Container>
        </section>
    </>
);

export default DemoPage;
