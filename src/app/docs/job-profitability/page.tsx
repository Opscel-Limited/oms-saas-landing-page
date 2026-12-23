import DocPageLayout from '@/components/DocPageLayout';
import { jobProfitabilityGuide } from '@/data/docs/job-profitability-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/job-profitability' },
    title: docTitle(jobProfitabilityGuide.title),
    description: jobProfitabilityGuide.description,
};

export default function JobProfitabilityDocPage() {
    return <DocPageLayout guide={jobProfitabilityGuide} />;
}
