import DocPageLayout from '@/components/DocPageLayout';
import { teamManagementGuide } from '@/data/docs/team-management-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/team-management' },
    title: docTitle(teamManagementGuide.title),
    description: teamManagementGuide.description,
};

export default function TeamManagementDocPage() {
    return <DocPageLayout guide={teamManagementGuide} />;
}
