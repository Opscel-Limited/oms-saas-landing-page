import DocPageLayout from '@/components/DocPageLayout';
import { fireRiskAssessmentsGuide } from '@/data/docs/fire-risk-assessments-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/fire-risk-assessments' },
    title: docTitle(fireRiskAssessmentsGuide.title),
    description: fireRiskAssessmentsGuide.description,
};

export default function FireRiskAssessmentsDocPage() {
    return <DocPageLayout guide={fireRiskAssessmentsGuide} />;
}
