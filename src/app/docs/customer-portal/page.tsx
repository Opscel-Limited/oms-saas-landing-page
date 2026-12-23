import DocPageLayout from '@/components/DocPageLayout';
import { customerPortalGuide } from '@/data/docs/customer-portal-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/customer-portal' },
    title: docTitle(customerPortalGuide.title),
    description: customerPortalGuide.description,
};

export default function CustomerPortalDocPage() {
    return <DocPageLayout guide={customerPortalGuide} />;
}
