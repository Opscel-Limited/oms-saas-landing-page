import DocPageLayout from '@/components/DocPageLayout';
import { variationsGuide } from '@/data/docs/variations-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/variations' },
    title: docTitle(variationsGuide.title),
    description: variationsGuide.description,
};

export default function VariationsDocPage() {
    return <DocPageLayout guide={variationsGuide} />;
}
