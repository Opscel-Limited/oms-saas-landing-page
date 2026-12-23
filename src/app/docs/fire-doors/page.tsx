import DocPageLayout from '@/components/DocPageLayout';
import { fireDoorsGuide } from '@/data/docs/fire-doors-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/fire-doors' },
    title: docTitle(fireDoorsGuide.title),
    description: fireDoorsGuide.description,
};

export default function FireDoorsDocPage() {
    return <DocPageLayout guide={fireDoorsGuide} />;
}
