import DocPageLayout from '@/components/DocPageLayout';
import { assetLifecycleGuide } from '@/data/docs/asset-lifecycle-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/asset-lifecycle' },
    title: docTitle(assetLifecycleGuide.title),
    description: assetLifecycleGuide.description,
};

export default function AssetLifecycleDocPage() {
    return <DocPageLayout guide={assetLifecycleGuide} />;
}
