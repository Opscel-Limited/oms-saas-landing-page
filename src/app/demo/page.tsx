import type { Metadata } from 'next';
import Image from 'next/image';
import { FiCheck, FiArrowUp } from 'react-icons/fi';

import Container from '@/components/Container';
import DemoStage from '@/components/demo/DemoStage';
import DemoBooking from '@/components/demo/DemoBooking';
import DemoVideoGate from '@/components/DemoVideoGate';
import CustomerLogos from '@/components/CustomerLogos';
import { ctaLinks } from '@/data/cta';

export const metadata: Metadata = {
    title: 'Book a demo | Opscel',
    description: 'A 30-minute call with Opscel’s founder: see how fire safety and electrical contractors finish certificates on site, invoice the same day and stop doing paperwork at night.',
    alternates: { canonical: '/demo' },
};

// Outcomes, not features: each line is a promise the site already makes
// (hero, WorkflowProof, FAQ), said in the contractor's terms.
const YOU_WILL_SEE = [
    'Finish certificates on site, signed and emailed before the van leaves',
    'Get invoices out the same day, straight into Xero or QuickBooks',
    'Turn defects found on site into quotes for next month’s work',
    'Know if it fits your business, and what it would cost your team',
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
                    {/* heading + who they'll talk to: first on every screen size */}
                    <div className="lg:col-start-1 lg:row-start-1">
                        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-sm font-semibold text-foreground/80">
                            <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                            30-minute call · free · no obligation
                        </p>
                        <h1 className="mt-5 text-foreground text-balance" style={{ fontSize: 'clamp(2.25rem, 3vw + 1rem, 3.5rem)' }}>
                            Get your evenings back.
                        </h1>
                        <p className="mt-4 text-lg md:text-xl leading-relaxed text-foreground/80">
                            Bring a job you did last week. We&apos;ll show you how Opscel turns it into a signed certificate, an invoice and the follow-on quote, the same day, without typing anything twice.
                        </p>

                        <div className="mt-7 flex items-center gap-4 rounded-2xl border border-border bg-card p-4 pr-5">
                            <Image
                                src="/images/animesh-chowdhury-founder.webp"
                                alt="Ani Chowdhury, founder of Opscel"
                                width={160}
                                height={160}
                                className="h-16 w-16 flex-none rounded-full object-cover ring-2 ring-primary ring-offset-2 ring-offset-card"
                            />
                            <div>
                                <p className="font-heading font-bold text-foreground">You&apos;ll talk to Ani, our founder</p>
                                <p className="mt-0.5 text-[0.95rem] leading-snug text-foreground/70">
                                    Spent years setting up systems for fire safety and electrical contractors before building Opscel.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* calendar: right column on desktop, straight after the heading on phones */}
                    <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2">
                        <DemoBooking />
                    </div>

                    {/* details: below the calendar on phones */}
                    <div className="lg:col-start-1 lg:row-start-2">
                        <p className="font-heading text-sm font-bold uppercase tracking-[0.08em] text-foreground/70">In 30 minutes you&apos;ll see how to</p>
                        <ul className="mt-4 flex flex-col gap-3.5">
                            {YOU_WILL_SEE.map((t) => (
                                <li key={t} className="flex gap-3">
                                    <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-primary text-primary-foreground" aria-hidden="true"><FiCheck size={14} /></span>
                                    <span className="text-[1.0625rem] leading-relaxed text-foreground/85">{t}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-8 border-t border-border pt-6">
                            <p className="font-heading font-bold text-foreground">Not ready for a call?</p>
                            <p className="mt-1 text-foreground/70">Watch the 2-minute version first.</p>
                            <DemoVideoGate placement="demo_page" className="mt-4" />
                        </div>

                        <CustomerLogos tone="light" title="Contractors using Opscel" className="mt-8" />

                        <p className="mt-8 border-t border-border pt-6 text-foreground/75" data-cta-placement="demo_trial_link">
                            Rather try it yourself first?{' '}
                            <a href={ctaLinks.trial} className="font-semibold text-foreground underline underline-offset-4 hover:text-secondary">
                                Start a 30-day free trial
                            </a>
                        </p>
                    </div>
                </div>
            </Container>
        </section>

        {/* optional context: the job the call walks through */}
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
