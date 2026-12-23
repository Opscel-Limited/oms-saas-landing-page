import type { DocMockupName } from '@/components/docs/mockups/DocMockup';
import type { IVideoClip } from '@/data/videos';
export interface IMenuItem {
    text: string;
    url: string;
    /** Grouped submenu: columns on desktop, headed lists in the mobile drawer. */
    groups?: { title: string; items: IMenuItem[] }[];
}

export interface IBenefit {
    title?: string;
    description: string;
    imageSrc: string;
    bullets: IBenefitBullet[]
}

export interface IBenefitBullet {
    title?: string;
    description: string;
    icon: JSX.Element;
}

export interface IPricing {
    name: string;
    price: number | string;
    priceGBP: number;
    usersIncluded: number;
    features: string[];
}

export interface IFAQ {
    question: string;
    answer: string;
}

export interface ITestimonial {
    /** The customer's real name, as they approved it. */
    name: string;
    /** Their role, e.g. "Owner" or "Operations manager". */
    role: string;
    company: string;
    /** e.g. "BAFE SP203-1" or "NICEIC Approved Contractor". Optional. */
    accreditation?: string;
    /** Their words, approved by them. No edits beyond trimming. */
    message: string;
    /** Path under /images (.webp). Initials are shown when there's no photo. */
    avatar?: string;
}

export interface IStats {
    title?: string;
    icon: JSX.Element;
    description: string;
}

export interface ISocials {
    facebook?: string;
    github?: string;
    instagram?: string;
    linkedin?: string;
    threads?: string;
    twitter?: string;
    youtube?: string;
    x?: string;
    [key: string]: string | undefined;
}

export interface IFeatureDetailSection {
    eyebrow?: string;
    title?: string;
    description: string;
    imageSrc?: string;
    imageAlt?: string;
    imageWidth?: number;
    imageHeight?: number;
    /** A working demo from the support guides, shown instead of an image. */
    mockup?: DocMockupName;
    bullets?: string[];
    stat?: {
        value: string;
        label: string;
    };
}

export interface IFeatureHighlight {
    iconId: string;
    title?: string;
    description: string;
}

export interface IHowItWorksStep {
    stepNumber: number;
    title?: string;
    description: string;
}

export interface IPersonaBenefit {
    persona: string;
    benefits: string[];
}

export interface IStatBlock {
    value: string;
    label: string;
}

export interface IComparisonRow {
    feature: string;
    opscel: boolean;
    others: 'Yes' | 'No' | 'Some';
}

export interface IFeatureGalleryImage {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
}

export interface IFeatureDetail {
    slug: string;
    title: string;
    subtitle: string;
    /** Search title and description; default to title and heroDescription. */
    metaTitle?: string;
    metaDescription?: string;
    heroDescription: string;
    iconId: string;
    screenshotImage?: string;
    sections?: IFeatureDetailSection[];
    ctaText: string;
    ctaUrl: string;
    // Enhanced sections (optional)
    featureHighlights?: IFeatureHighlight[];
    howItWorksSteps?: IHowItWorksStep[];
    personaBenefits?: IPersonaBenefit[];
    stats?: IStatBlock[];
    comparison?: IComparisonRow[];
    faq?: IFAQ[];
    testimonial?: {
        quote: string;
        author: string;
        company: string;
    };
    // Real screenshots (optional) — rendered in a "The real thing" gallery section
    gallery?: IFeatureGalleryImage[];
    // Hand-built UI illustration to render instead of/alongside a screenshot (optional)
    showcase?: 'customer-portal';
}

// Documentation types
export interface IDocSection {
    id: string;
    title?: string;
    content?: string;
    subsections?: IDocSubsection[];
    table?: IDocTable;
}

export interface IDocSubsection {
    title?: string;
    content?: string;
    bullets?: string[];
    table?: IDocTable;
    steps?: string[] | IDocStep[];
    mockup?: DocMockupName;
    // A product video or one of its chapters. Build it with clip() from '@/data/videos'.
    video?: IVideoClip;
}

export interface IDocTable {
    headers: string[];
    rows: string[][];
}

export interface IDocStep {
    step: string;
    description: string;
}

export interface IDocGuide {
    slug: string;
    title?: string;
    description: string;
    lastUpdated: string;
    sections: IDocSection[];
    relatedGuides?: {
        title: string;
        description: string;
        href: string;
    }[];
}

// Blog types
export interface IBlogPostMeta {
    slug: string;
    title: string;
    description: string;
    date: string;
    lastUpdated?: string;
    author: string;
    tags: string[];
    heroImage?: string;
    draft?: boolean;
    readingTime: number;
    /** The product page the post's closing CTA points to. */
    cta?: IBlogPostCta;
}

export interface IBlogPostCta {
    href: string;
    label: string;
}

export interface IAuthor {
    id: string;
    name: string;
    role: string;
    bio: string;
    avatar?: string;
    linkedin?: string;
}