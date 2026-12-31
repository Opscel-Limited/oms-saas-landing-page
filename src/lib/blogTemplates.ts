import { templates, type ITemplate } from '@/data/templates';

// Which free template each post offers at the top. Posts not listed show nothing.
const TEMPLATE_FOR_POST: Record<string, string> = {
    'bs-7671-eicr-codes-explained': 'eicr',
    'what-is-an-eicr': 'eicr',
    'bs-7671-amendment-4-2026-changes': 'eicr',
    'eic-vs-eicr-vs-minor-works-certificate': 'minor-works-certificate',
    'pat-testing-requirements-uk': 'pat-testing-register',
    'fire-alarm-certificates-bs-5839-1': 'fire-alarm-service-certificate',
    'fire-alarm-servicing-bs-5839-1-2025': 'fire-alarm-service-certificate',
    'how-to-write-a-fire-alarm-service-report': 'fire-alarm-service-certificate',
    'emergency-lighting-testing-bs-5266': 'emergency-lighting-log-book',
    'fire-door-inspections': 'fire-door-inspection-checklist',
};

export const templateForPost = (post: string): ITemplate | undefined =>
    templates.find((t) => t.slug === TEMPLATE_FOR_POST[post]);
