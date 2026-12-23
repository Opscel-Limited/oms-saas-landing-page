import DocPageLayout from '@/components/DocPageLayout';
import { settingsTourGuide } from '@/data/docs/settings-tour-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/settings-tour' },
    title: docTitle(settingsTourGuide.title),
    description: settingsTourGuide.description,
};

export default function SettingsTourDocPage() {
    return <DocPageLayout guide={settingsTourGuide} />;
}
