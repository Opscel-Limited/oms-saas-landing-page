import DocPageLayout from '@/components/DocPageLayout';
import { quoteToInvoiceWorkflowGuide } from '@/data/docs/quote-to-invoice-workflow-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/quote-to-invoice-workflow' },
    title: docTitle(quoteToInvoiceWorkflowGuide.title),
    description: quoteToInvoiceWorkflowGuide.description,
};

export default function QuoteToInvoiceWorkflowDocPage() {
    return <DocPageLayout guide={quoteToInvoiceWorkflowGuide} />;
}
