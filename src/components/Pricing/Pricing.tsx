import PricingPlans from "./PricingPlans";

import { generateSoftwareApplicationSchema } from "@/lib/schema";

const Pricing: React.FC = () => {
    return (
        <div>
            {/* Structured data for the pricing tiers rendered below — offers
                are derived from the same `tiers` array so this can never
                drift from the displayed prices. */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSoftwareApplicationSchema()) }}
            />
            <PricingPlans />
            <p className="text-center text-foreground/70 mt-10">
                Growing fast? <a href="/contact" className="text-secondary hover:underline">Get in touch for volume pricing</a>.
            </p>
        </div>
    )
}

export default Pricing
