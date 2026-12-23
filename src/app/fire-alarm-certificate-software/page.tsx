import React from 'react';
import { Metadata } from 'next';

import SoftwarePage from '@/components/SoftwarePage';
import { fireAlarmCertificatePage as page } from '@/data/softwarePages';
import { pageTitle } from '@/lib/pageTitle';

export const metadata: Metadata = {
    alternates: { canonical: page.path },
    title: pageTitle(page.metaTitle),
    description: page.metaDescription,
    openGraph: { title: page.metaTitle, description: page.metaDescription, images: ['/images/og-image.jpg'] },
};

const Page: React.FC = () => <SoftwarePage page={page} />;

export default Page;
