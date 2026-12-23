import DocPageLayout from '@/components/DocPageLayout';
import { jobsGuide } from '@/data/docs/jobs-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/jobs' },
    title: docTitle(jobsGuide.title),
    description: jobsGuide.description,
};

export default function JobsDocPage() {
    return <DocPageLayout guide={jobsGuide} />;
}
