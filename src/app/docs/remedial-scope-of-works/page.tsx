import DocPageLayout from '@/components/DocPageLayout';
import { remedialScopeOfWorksGuide } from '@/data/docs/remedial-scope-of-works-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/remedial-scope-of-works' },
    title: docTitle(remedialScopeOfWorksGuide.title),
    description: remedialScopeOfWorksGuide.description,
};

export default function RemedialScopeOfWorksDocPage() {
    return <DocPageLayout guide={remedialScopeOfWorksGuide} />;
}
