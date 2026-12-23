import DocPageLayout from '@/components/DocPageLayout';
import { purchaseOrdersGuide } from '@/data/docs/purchase-orders-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/purchase-orders' },
    title: docTitle(purchaseOrdersGuide.title),
    description: purchaseOrdersGuide.description,
};

export default function PurchaseOrdersDocPage() {
    return <DocPageLayout guide={purchaseOrdersGuide} />;
}
