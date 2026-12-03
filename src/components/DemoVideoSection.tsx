import React from 'react';
import { FiCheck } from 'react-icons/fi';

import Container from '@/components/Container';
import DemoVideoGate from '@/components/DemoVideoGate';

/** Homepage: the 2-minute video, for visitors not ready to trial or book. */
const DemoVideoSection: React.FC = () => (
    <section id="watch" className="bg-hero-background py-16 md:py-24">
        <Container>
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
                <div>
                    <p className="font-heading text-sm font-bold uppercase tracking-[0.1em] text-secondary">2-minute demo</p>
                    <h2 className="mt-3 text-foreground text-balance">Not ready to try it? Watch it first.</h2>
                    <p className="mt-4 text-lg leading-relaxed text-foreground/80">
                        One job, start to finish: booked, done on site, certificate issued and invoiced. Pick your trade and press play.
                    </p>
                    <ul className="mt-6 flex flex-col gap-3">
                        {['Fire safety and electrical versions', 'No sales call, no sign-up', 'Takes less time than a brew'].map((t) => (
                            <li key={t} className="flex items-center gap-3 text-foreground/85">
                                <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-primary text-primary-foreground" aria-hidden="true"><FiCheck size={14} /></span>
                                {t}
                            </li>
                        ))}
                    </ul>
                </div>
                <DemoVideoGate placement="home_watch" />
            </div>
        </Container>
    </section>
);

export default DemoVideoSection;
