import type { MetadataRoute } from 'next';
import { listComparisons } from '@/lib/compare';
import { listPlaybooks } from '@/lib/playbooks';
import { services } from '@/lib/services';
import { SITE_URL } from '@/lib/site-url';

// Every public page. Playbooks are added automatically from lib/playbooks.ts,
// using their updated (or published) date so crawlers know when to revisit.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const playbooks = await listPlaybooks();
  const comparisons = listComparisons();
  const latestPlaybook = playbooks.map((p) => p.updated ?? p.published).sort().at(-1);
  const buildTime = new Date();

  return [
    { url: SITE_URL, lastModified: buildTime, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/guaranteed-meetings`, lastModified: buildTime, changeFrequency: 'monthly', priority: 0.9 },
    ...services.map((s) => ({
      url: `${SITE_URL}/services/${s.slug}`,
      lastModified: buildTime,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/privacy`, lastModified: buildTime, changeFrequency: 'yearly', priority: 0.2 },
    {
      url: `${SITE_URL}/playbooks`,
      lastModified: latestPlaybook ? new Date(latestPlaybook) : buildTime,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    ...playbooks.map((p) => ({
      url: `${SITE_URL}/playbooks/${p.slug}`,
      lastModified: new Date(p.updated ?? p.published),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    // Comparisons use the date their facts were last checked; the index follows the newest one.
    { url: `${SITE_URL}/compare`, lastModified: new Date(comparisons[0].updated), changeFrequency: 'monthly', priority: 0.6 },
    ...comparisons.map((c) => ({
      url: `${SITE_URL}/compare/${c.slug}`,
      lastModified: new Date(c.updated),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
