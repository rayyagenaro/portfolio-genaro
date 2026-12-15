import type { MetadataRoute } from 'next';
import { umrahCaseStudyPath } from '@/src/data/projects';
import { siteUrl } from '@/src/data/profile';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${siteUrl}${umrahCaseStudyPath}`, changeFrequency: 'monthly' },
  ];
}
