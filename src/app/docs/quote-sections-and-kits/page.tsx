import DocPageLayout from '@/components/DocPageLayout';
import { quoteSectionsAndKitsGuide } from '@/data/docs/quote-sections-and-kits-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/quote-sections-and-kits' },
    title: docTitle(quoteSectionsAndKitsGuide.title),
    description: quoteSectionsAndKitsGuide.description,
};

export default function QuoteSectionsAndKitsDocPage() {
    return <DocPageLayout guide={quoteSectionsAndKitsGuide} />;
}
