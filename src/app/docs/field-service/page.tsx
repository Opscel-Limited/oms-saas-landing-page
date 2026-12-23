import DocPageLayout from '@/components/DocPageLayout';
import { fieldServiceGuide } from '@/data/docs/field-service-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/field-service' },
    title: docTitle(fieldServiceGuide.title),
    description: fieldServiceGuide.description,
};

export default function FieldServiceDocPage() {
    return <DocPageLayout guide={fieldServiceGuide} />;
}
