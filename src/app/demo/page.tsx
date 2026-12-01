import type { Metadata } from 'next';
import { FiMapPin, FiShield, FiWifiOff, FiCheck } from 'react-icons/fi';

import Container from '@/components/Container';
import DemoStage from '@/components/demo/DemoStage';
import DemoBooking from '@/components/demo/DemoBooking';
import SitePhoto from '@/components/SitePhoto';
import { TrialButton } from '@/components/CtaButtons';
import { companyDetails } from '@/data/companyDetails';
import { trialReassurance } from '@/data/cta';

export const metadata: Metadata = {
    title: 'Book a 15-minute demo | Opscel',
    description: 'See a real fire safety or electrical job go from quote to certificate to paid invoice in Opscel. Pick a 15-minute slot that suits you.',
    alternates: { canonical: '/demo' },
};

const LEAVE_WITH = [
    'The certificates you issue, built in Opscel: BS 5839, BS 7671 and the rest of the 18 types',
    'Straight answers on pricing, importing your customers and sites, and how your engineers would use it',
    'No obligation. Start the 30-day free trial whenever you’re ready',
];

const DemoPage: React.FC = () => (
    <>
        <section
            className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24 text-white"
            style={{
                background:
                    'radial-gradient(900px 500px at 75% 40%, rgba(48,79,255,0.32), transparent 70%), linear-gradient(rgba(169,176,214,0.06) 1px, transparent 1px) 0 0 / 32px 32px, linear-gradient(90deg, rgba(169,176,214,0.06) 1px, transparent 1px) 0 0 / 32px 32px, #0b1030',
            }}
        >
            <Container>
                <DemoStage
                    intro={
                    <div className="mb-10 max-w-2xl">
                        <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-sm font-semibold text-white/85">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                            15-minute walkthrough
                        </p>
                        <h1 className="mt-5 text-white text-balance" style={{ fontSize: 'clamp(2.25rem, 3.4vw + 1rem, 3.75rem)' }}>See one real job go from quote to paid.</h1>
                        <p className="mt-5 text-xl text-white/80 leading-relaxed">
                            Pick a time that suits you. We&apos;ll walk through a real certificate workflow, answer your questions, and show you exactly how it fits your business.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row gap-3" data-cta-placement="demo_hero">
                            <a href="#book" className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 font-heading font-bold text-primary-foreground transition-all duration-mechanical ease-mechanical hover:bg-primary-accent">
                                Pick a time
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="transition-transform duration-mechanical group-hover:translate-y-0.5"><path d="M8 3v10M4 9l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </a>
                        </div>
                    </div>
                    }
                />
            </Container>
        </section>

        <section id="book" className="scroll-mt-24 py-16 md:py-24 bg-hero-background">
            <Container>
                <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16 items-start">
                    <div>
                        <SitePhoto
                            src="/images/fire-alarm-engineer-control-panel.webp"
                            alt="A fire alarm engineer in a plant room checking a fire alarm control panel while holding a tablet"
                            status={{ title: 'Panel check logged', meta: 'Synced to the office' }}
                            className="mb-14"
                        />
                        <h2 className="text-foreground">What you&apos;ll leave with</h2>
                        <ul className="mt-8 flex flex-col gap-5">
                            {LEAVE_WITH.map((t) => (
                                <li key={t} className="flex gap-3.5">
                                    <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-primary text-primary-foreground" aria-hidden="true"><FiCheck /></span>
                                    <span className="text-lg leading-relaxed text-foreground/85">{t}</span>
                                </li>
                            ))}
                        </ul>

                        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6 text-sm text-foreground/70">
                            <li className="flex items-center gap-2"><FiMapPin aria-hidden="true" className="text-secondary" />Data hosted in the UK</li>
                            <li className="flex items-center gap-2"><FiShield aria-hidden="true" className="text-secondary" />ICO registered · {companyDetails.compliance.icoRegistrationNumber}</li>
                            <li className="flex items-center gap-2"><FiWifiOff aria-hidden="true" className="text-secondary" />Works with no signal on site</li>
                        </ul>

                        <div className="mt-10 rounded-2xl border border-border bg-card p-6" data-cta-placement="demo_trial">
                            <p className="font-heading text-lg font-bold text-foreground">Rather try it yourself first?</p>
                            <p className="mt-1 text-foreground/70">Full access for 30 days. {trialReassurance.split(' · ')[0]}.</p>
                            <TrialButton className="mt-5" />
                        </div>
                    </div>

                    <DemoBooking />
                </div>
            </Container>
        </section>
    </>
);

export default DemoPage;
