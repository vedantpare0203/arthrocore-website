import type { Metadata } from 'next';
import { COMPANY } from './company';

export function buildMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const baseUrl = COMPANY.siteUrl.replace(/\/+$/, '');
  const canonicalUrl = `${baseUrl}${path === '/' ? '' : path}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: COMPANY.brand,
      locale: 'en_IN',
      type: 'website',
    },
  };
}
