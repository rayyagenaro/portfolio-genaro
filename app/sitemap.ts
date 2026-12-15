import type { MetadataRoute } from 'next';
import { projects } from '@/src/data/projects';
import { siteUrl } from '@/src/data/profile';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    ...projects.flatMap((project): MetadataRoute.Sitemap => project.caseStudy
      ? [{ url: `${siteUrl}${project.caseStudy}`, changeFrequency: 'monthly' }]
      : []),
  ];
}
