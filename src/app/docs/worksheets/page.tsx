import DocPageLayout from '@/components/DocPageLayout';
import { worksheetsGuide } from '@/data/docs/worksheets-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/worksheets' },
    title: docTitle(worksheetsGuide.title),
    description: worksheetsGuide.description,
};

export default function WorksheetsDocPage() {
    return <DocPageLayout guide={worksheetsGuide} />;
}
