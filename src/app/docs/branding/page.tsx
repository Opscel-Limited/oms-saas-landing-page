import DocPageLayout from '@/components/DocPageLayout';
import { brandingGuide } from '@/data/docs/branding-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/branding' },
    title: docTitle(brandingGuide.title),
    description: brandingGuide.description,
};

export default function BrandingDocPage() {
    return <DocPageLayout guide={brandingGuide} />;
}
