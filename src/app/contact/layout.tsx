import type { Metadata } from 'next';

import { siteDetails } from '@/data/siteDetails';

// The contact page's metadata lives here, beside its canonical. Without a
// title and description it inherited the homepage's, giving two pages the
// same title in search results.
export const metadata: Metadata = {
  alternates: { canonical: '/contact' },
  title: `Contact Us | ${siteDetails.siteName}`,
  description:
    'Get in touch with Opscel. Book a 30-minute demo, email the team, or send a message about job management for fire safety and electrical contractors.',
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
