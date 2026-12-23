import DocPageLayout from '@/components/DocPageLayout';
import { fireSafetyFeaturesGuide } from '@/data/docs/fire-safety-features-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/fire-safety-features' },
    title: docTitle(fireSafetyFeaturesGuide.title),
    description: fireSafetyFeaturesGuide.description,
};

export default function FireSafetyFeaturesDocPage() {
    return <DocPageLayout guide={fireSafetyFeaturesGuide} />;
}
