import DocPageLayout from '@/components/DocPageLayout';
import { assetTrackingGuide } from '@/data/docs/asset-tracking-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/asset-tracking' },
    title: docTitle(assetTrackingGuide.title),
    description: assetTrackingGuide.description,
};

export default function AssetTrackingDocPage() {
    return <DocPageLayout guide={assetTrackingGuide} />;
}
