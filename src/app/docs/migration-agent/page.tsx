import DocPageLayout from '@/components/DocPageLayout';
import { migrationAgentGuide } from '@/data/docs/migration-agent-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/migration-agent' },
    title: docTitle(migrationAgentGuide.title),
    description: migrationAgentGuide.description,
};

export default function MigrationAgentDocPage() {
    return <DocPageLayout guide={migrationAgentGuide} />;
}
