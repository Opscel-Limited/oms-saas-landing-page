import { IMenuItem, ISocials } from "@/types";
import { testimonials } from "@/data/testimonials";

export const footerDetails: {
    subheading: string;
    quickLinks: IMenuItem[];
    featureLinks: IMenuItem[];
    resourcesLinks: IMenuItem[];
    companyLinks: IMenuItem[];
    legalLinks: IMenuItem[];
    email: string;
    telephone: string;
    socials: ISocials;
    icoRegistrationNumber: string;
} = {
    subheading: "The first AI-native operations management platform for fire safety & electrical contractors.",
    quickLinks: [
        {
            text: "Features",
            url: "/features"
        },
        {
            text: "Pricing",
            url: "/#pricing"
        },
        // The homepage proof band only exists once there are real quotes.
        ...(testimonials.length > 0 ? [{ text: "Testimonials", url: "/#testimonials" }] : []),
        {
            text: "FAQs",
            url: "/#faq"
        }
    ],
    featureLinks: [
        {
            text: "For Fire Safety Contractors",
            url: "/job-management-software-fire-safety-contractors"
        },
        {
            text: "For Electrical Contractors",
            url: "/job-management-software-electrical-contractors"
        },
        {
            text: "Fire Alarm Certificates",
            url: "/fire-alarm-certificate-software"
        },
        {
            text: "Extinguisher Servicing",
            url: "/fire-extinguisher-service-software"
        },
        {
            text: "Fire Door Inspections",
            url: "/features/fire-door-inspections"
        },
        {
            text: "Fire Risk Assessments",
            url: "/features/fire-risk-assessments"
        },
        {
            text: "Digital Certificates",
            url: "/features/certificates"
        },
        {
            text: "Field Service App",
            url: "/features/field-service"
        },
        {
            text: "Jobs & Scheduling",
            url: "/features/jobs"
        },
        {
            text: "Service Contracts",
            url: "/features/service-contracts"
        },
        {
            text: "Remote Monitoring",
            url: "/features/remote-monitoring"
        },
        {
            text: "Quotes & Estimates",
            url: "/features/quotations"
        },
        {
            text: "Invoicing",
            url: "/features/invoicing"
        },
        {
            text: "Accounting Integration",
            url: "/features/accounting-integration"
        },
        {
            text: "Customer Portal",
            url: "/features/customer-portal"
        }
    ],
    resourcesLinks: [
        {
            text: "Free Templates",
            url: "/templates"
        },
        {
            text: "Fire Alarm Category Finder",
            url: "/tools/fire-alarm-category-finder"
        },
        {
            text: "False Alarm Calculator",
            url: "/tools/fire-alarm-false-alarm-rate-calculator"
        },
        {
            text: "Compare Opscel",
            url: "/compare"
        },
        {
            text: "Blog",
            url: "/blog"
        },
        {
            text: "Documentation",
            url: "/docs"
        },
        {
            text: "Certificates",
            url: "/docs/certificates"
        },
        {
            text: "Asset Tracking",
            url: "/docs/asset-tracking"
        },
        {
            text: "RAMS",
            url: "/docs/rams"
        },
        {
            text: "Customer Portal",
            url: "/docs/customer-portal"
        },
        {
            text: "Defects to Quotes",
            url: "/docs/defects-to-quotation"
        },
        {
            text: "Service Contracts",
            url: "/docs/service-contracts"
        },
        {
            text: "Invoicing",
            url: "/docs/invoicing"
        }
    ],
    companyLinks: [
        {
            text: "About Us",
            url: "/about"
        },
        {
            text: "Contact",
            url: "/contact"
        },
        {
            text: "Support",
            url: "/support"
        }
    ],
    legalLinks: [
        {
            text: "Privacy Policy",
            url: "/privacy"
        },
        {
            text: "Terms of Service",
            url: "/terms"
        },
        {
            text: "EULA",
            url: "/eula"
        },
        {
            text: "Cookie Policy",
            url: "/cookies"
        },
        {
            text: "Data Processing Addendum",
            url: "/dpa"
        }
    ],
    email: 'hello@opscel.com',
    telephone: '',
    socials: {
        facebook: 'https://www.facebook.com/profile.php?id=61575396313261',
        reddit: 'https://www.reddit.com/r/Opscel/',
        linkedin: 'https://www.linkedin.com/company/opscel',
        youtube: 'https://www.youtube.com/channel/UCG6rw49ob1qY--Vwr3TUMmg',
    },
    icoRegistrationNumber: 'ZC105961'
}