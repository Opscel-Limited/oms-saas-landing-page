import DocPageLayout from '@/components/DocPageLayout';
import { plannerGuide } from '@/data/docs/planner-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/planner' },
    title: docTitle(plannerGuide.title),
    description: plannerGuide.description,
};

export default function PlannerDocPage() {
    return <DocPageLayout guide={plannerGuide} />;
}
