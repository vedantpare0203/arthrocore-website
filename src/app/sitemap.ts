import type { MetadataRoute } from 'next';
import { COMPANY } from '@/lib/company';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = COMPANY.siteUrl.replace(/\/+$/, '');
  const routes = [
    '',
    '/about',
    '/pricing',
    '/contact',
    '/terms',
    '/privacy',
    '/refund-policy',
    '/service-delivery',
    '/delete-account',
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date('2026-11-28'),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.7,
  }));
}
