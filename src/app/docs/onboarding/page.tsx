import DocPageLayout from '@/components/DocPageLayout';
import { onboardingGuide } from '@/data/docs/onboarding-guide';
import { docTitle } from '@/lib/pageTitle';

export const metadata = {
    alternates: { canonical: '/docs/onboarding' },
    title: docTitle(onboardingGuide.title),
    description: onboardingGuide.description,
};

export default function OnboardingDocPage() {
    return <DocPageLayout guide={onboardingGuide} />;
}
