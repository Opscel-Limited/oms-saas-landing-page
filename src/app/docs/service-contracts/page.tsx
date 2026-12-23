import DocPageLayout from '@/components/DocPageLayout';
import { serviceContractsGuide } from '@/data/docs/service-contracts-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/service-contracts' },
    title: docTitle(serviceContractsGuide.title),
    description: serviceContractsGuide.description,
};

export default function ServiceContractsDocPage() {
    return <DocPageLayout guide={serviceContractsGuide} />;
}
