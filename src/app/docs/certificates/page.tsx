import DocPageLayout from '@/components/DocPageLayout';
import { certificatesGuide } from '@/data/docs/certificates-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/certificates' },
    title: docTitle(certificatesGuide.title),
    description: certificatesGuide.description,
};

export default function CertificatesDocPage() {
    return <DocPageLayout guide={certificatesGuide} />;
}
