import DocPageLayout from '@/components/DocPageLayout';
import { quotationsGuide } from '@/data/docs/quotations-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/quotations' },
    title: docTitle(quotationsGuide.title),
    description: quotationsGuide.description,
};

export default function QuotationsDocPage() {
    return <DocPageLayout guide={quotationsGuide} />;
}
