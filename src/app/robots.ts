import type { MetadataRoute } from 'next';
import { COMPANY } from '@/lib/company';

export default function robots(): MetadataRoute.Robots {
  const base = COMPANY.siteUrl.replace(/\/+$/, '');
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
