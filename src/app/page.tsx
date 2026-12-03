import type { Metadata } from "next";

import Hero from "@/components/Hero";
import WorkflowProof from "@/components/WorkflowProof/WorkflowProof";
import FeatureSets from "@/components/FeatureSets";
import CustomerProof from "@/components/CustomerProof";
import CustomerLogos from "@/components/CustomerLogos";
import DemoVideoSection from "@/components/DemoVideoSection";
import Pricing from "@/components/Pricing/Pricing";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Container from "@/components/Container";
import Section from "@/components/Section";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Homepage order is the conversion argument: the promise (Hero), the proof
// (WorkflowProof — the promise happening, office ⇄ phone, one laptop screen
// tall), who says so (CustomerProof — renders once real quotes exist), the breadth it can't show (FeatureSets, each links to its feature
// page), then price,
// objections and the ask. Anything that repeats one of those doesn't belong here.
const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <CustomerLogos />
      <WorkflowProof />
      <CustomerProof />
      <FeatureSets />
      <DemoVideoSection />

      <Container>
        <Section
          id="pricing"
          title="Pick your plan. Try it free for 30 days."
          description="30-day free trial, card required. Full access from day one. Cancel anytime."
        >
          <Pricing />
        </Section>

        <FAQ />

        <CTA />
      </Container>
    </>
  );
};

export default HomePage;
