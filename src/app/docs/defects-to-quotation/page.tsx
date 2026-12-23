import DocPageLayout from '@/components/DocPageLayout';
import { defectsToQuotationGuide } from '@/data/docs/defects-to-quotation-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/defects-to-quotation' },
    title: docTitle(defectsToQuotationGuide.title),
    description: defectsToQuotationGuide.description,
};

export default function DefectsToQuotationDocPage() {
    return <DocPageLayout guide={defectsToQuotationGuide} />;
}
