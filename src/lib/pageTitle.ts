import { siteDetails } from '@/data/siteDetails';

/** Google usually cuts a search result title at around 60 characters. */
const MAX_TITLE_LENGTH = 60;

/**
 * "<title> | Opscel" when it fits in a search result, otherwise the title alone,
 * so the brand suffix never pushes the end of the title out of view.
 */
export function pageTitle(title: string): string {
    const withBrand = `${title} | ${siteDetails.siteName}`;
    return withBrand.length <= MAX_TITLE_LENGTH ? withBrand : title;
}

/** Help pages: "- Opscel Documentation" when it fits, then "| Opscel", then the title alone. */
export function docTitle(title: string): string {
    const withDocs = `${title} - ${siteDetails.siteName} Documentation`;
    return withDocs.length <= MAX_TITLE_LENGTH ? withDocs : pageTitle(title);
}
