import DocPageLayout from '@/components/DocPageLayout';
import { remoteMonitoringGuide } from '@/data/docs/remote-monitoring-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/remote-monitoring' },
    title: docTitle(remoteMonitoringGuide.title),
    description: remoteMonitoringGuide.description,
};

export default function RemoteMonitoringDocPage() {
    return <DocPageLayout guide={remoteMonitoringGuide} />;
}
