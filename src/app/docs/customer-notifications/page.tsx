import DocPageLayout from '@/components/DocPageLayout';
import { customerNotificationsGuide } from '@/data/docs/customer-notifications-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/customer-notifications' },
    title: docTitle(customerNotificationsGuide.title),
    description: customerNotificationsGuide.description,
};

export default function CustomerNotificationsDocPage() {
    return <DocPageLayout guide={customerNotificationsGuide} />;
}
