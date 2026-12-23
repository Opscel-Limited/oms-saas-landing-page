import DocPageLayout from '@/components/DocPageLayout';
import { documentNumberingGuide } from '@/data/docs/document-numbering-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/document-numbering' },
    title: docTitle(documentNumberingGuide.title),
    description: documentNumberingGuide.description,
};

export default function DocumentNumberingDocPage() {
    return <DocPageLayout guide={documentNumberingGuide} />;
}
