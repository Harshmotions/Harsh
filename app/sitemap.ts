import type { MetadataRoute } from 'next';
import { servicePages } from '@/lib/services';
import { SITE_URL } from '@/lib/seo';
import { work, workUploadDate } from '@/lib/work';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/work`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    ...work.map((item) => ({
      url: `${SITE_URL}/work/${item.slug}`,
      lastModified: new Date(workUploadDate(item) ?? Date.now()),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/services`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    ...servicePages.map((s) => ({
      url: `${SITE_URL}/services/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
