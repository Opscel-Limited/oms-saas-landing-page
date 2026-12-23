import DocPageLayout from '@/components/DocPageLayout';
import { reportsGuide } from '@/data/docs/reports-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/reports' },
    title: docTitle(reportsGuide.title),
    description: reportsGuide.description,
};

export default function ReportsDocPage() {
    return <DocPageLayout guide={reportsGuide} />;
}
