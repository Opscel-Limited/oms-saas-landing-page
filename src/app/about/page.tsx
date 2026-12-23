import { Metadata } from 'next';
import Image from 'next/image';
import { FiTarget, FiSmartphone, FiEye, FiHeart } from 'react-icons/fi';

import Container from '@/components/Container';
import CTA from '@/components/CTA';
import { DemoButton } from '@/components/CtaButtons';
import SectionHeading from '@/components/SectionHeading';
import { siteDetails } from '@/data/siteDetails';
import { companyDetails } from '@/data/companyDetails';

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: `About Us | ${siteDetails.siteName}`,
  description: `Learn about ${siteDetails.siteName} - ${companyDetails.about.tagline}. We're on a mission to simplify operations for fire safety and electrical contractors.`,
};

const valueIcons = [
  <FiTarget key="target" size={20} />,
  <FiSmartphone key="mobile" size={20} />,
  <FiEye key="eye" size={20} />,
  <FiHeart key="heart" size={20} />,
];

const AboutPage: React.FC = () => {
  return (
    <>
      {/* ── FOUNDER ── the story, told by a person */}
      <section className="bg-hero-background pt-28 pb-16 md:pt-36 md:pb-24">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-20">
            <div className="flex items-center gap-5 lg:sticky lg:top-32 lg:flex-col lg:items-start">
              <Image
                src="/images/animesh-chowdhury-founder.webp"
                alt="Ani Chowdhury, founder of Opscel"
                width={555}
                height={555}
                priority
                className="h-28 w-28 flex-none rounded-full ring-4 ring-primary ring-offset-4 ring-offset-[color:var(--hero-background)] lg:h-64 lg:w-64"
              />
              <div className="lg:mt-3">
                <p className="font-heading text-xl font-bold text-foreground">Ani Chowdhury</p>
                <p className="text-foreground/75">Founder, {companyDetails.about.location}</p>
              </div>
            </div>
            <div className="max-w-2xl">
              <h1 className="text-foreground text-balance">Built by people who&apos;ve lived the problem</h1>
              <div className="mt-8 flex flex-col gap-5">
                {companyDetails.about.story.split('\n\n').map((paragraph, i) => (
                  <p key={i} className={i === 0 ? 'text-xl leading-relaxed text-foreground' : 'text-lg leading-relaxed text-foreground/80'}>
                    {paragraph.trim()}
                  </p>
                ))}
              </div>
              <DemoButton label="Book 30 minutes with Ani" placement="about_founder" className="mt-9" />
            </div>
          </div>
        </Container>
      </section>

      {/* ── MISSION ── Muted background, blockquote */}
      <section style={{ padding: 'clamp(3.5rem, 6vw, 6rem) 0', background: 'var(--muted)' }}>
        <div className="mx-auto px-5 w-full max-w-[48rem] text-center">
          <SectionHeading eyebrow="Mission" title="What we're here to do" />
          <blockquote
            className="font-heading font-semibold text-foreground italic leading-[1.5] text-left max-w-[42rem] mx-auto"
            style={{
              fontSize: 'clamp(1.125rem, 2vw, 1.5rem)',
              borderLeft: '4px solid var(--primary)',
              paddingLeft: '1.5rem',
            }}
          >
            &ldquo;{companyDetails.about.mission}&rdquo;
          </blockquote>
        </div>
      </section>

      {/* ── VALUES ── White, 2x2 grid */}
      <section className="bg-white" style={{ padding: 'clamp(3.5rem, 6vw, 6rem) 0' }}>
        <div className="mx-auto px-5 w-full" style={{ maxWidth: '80rem' }}>
          <SectionHeading eyebrow="Values" title="What we believe" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-[50rem] mx-auto">
            {companyDetails.about.values.map((value, i) => (
              <div
                key={i}
                className="bg-white border border-border rounded-[0.75rem] p-6"
              >
                <div
                  className="w-11 h-11 rounded-[0.75rem] flex items-center justify-center text-foreground mb-3.5"
                  style={{ background: 'rgba(254,216,53,0.25)' }}
                >
                  {valueIcons[i]}
                </div>
                <h3 className="font-heading font-bold text-[1.0625rem] text-foreground mb-1.5">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-[1.6]">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── UK-BASED ── Muted background, credentials chips */}
      <section style={{ padding: 'clamp(3.5rem, 6vw, 6rem) 0', background: 'var(--muted)' }}>
        <div className="mx-auto px-5 w-full max-w-[40rem] text-center">
          <SectionHeading
            eyebrow="UK-Based"
            title="Proudly built in London"
            description={`Opscel is headquartered in ${companyDetails.about.location}, United Kingdom. We understand UK fire safety regulations, British Standards, and the day-to-day realities of running a UK contracting business.`}
          />
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {companyDetails.credentials.ukDataCentres && (
              <div className="inline-flex items-center gap-2 bg-white border border-border rounded-full px-4 py-2 text-sm text-muted-foreground">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                UK Data Centres
              </div>
            )}
            {companyDetails.credentials.gdprCompliant && (
              <div className="inline-flex items-center gap-2 bg-white border border-border rounded-full px-4 py-2 text-sm text-muted-foreground">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <polyline points="9 11 12 14 22 4" />
                </svg>
                GDPR Compliant
              </div>
            )}
            <div className="inline-flex items-center gap-2 bg-white border border-border rounded-full px-4 py-2 text-sm text-muted-foreground">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
              </svg>
              UK Support Team
            </div>
            <div className="inline-flex items-center gap-2 bg-white border border-border rounded-full px-4 py-2 text-sm text-muted-foreground">
              Companies House {companyDetails.companiesHouseNumber}
            </div>
          </div>
        </div>
      </section>

      <Container>
        <CTA />
      </Container>
    </>
  );
};

export default AboutPage;
