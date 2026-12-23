import DocPageLayout from '@/components/DocPageLayout';
import { calendarIntegrationGuide } from '@/data/docs/calendar-integration-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/calendar-integration' },
    title: docTitle(calendarIntegrationGuide.title),
    description: calendarIntegrationGuide.description,
};

export default function CalendarIntegrationDocPage() {
    return <DocPageLayout guide={calendarIntegrationGuide} />;
}
