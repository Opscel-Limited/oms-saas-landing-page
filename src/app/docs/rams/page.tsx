import DocPageLayout from '@/components/DocPageLayout';
import { ramsGuide } from '@/data/docs/rams-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/rams' },
    title: docTitle(ramsGuide.title),
    description: ramsGuide.description,
};

export default function RamsDocPage() {
    return <DocPageLayout guide={ramsGuide} />;
}
