import type { MetadataRoute } from 'next';
import { listComparisons } from '@/lib/compare';
import { OFFER_PATH } from '@/lib/guarantee';
import { PAGE_UPDATED } from '@/lib/page-updated';
import { listPlaybooks } from '@/lib/playbooks';
import { services } from '@/lib/services';
import { SITE_URL } from '@/lib/site-url';

// Every public page. lastmod is the date the page's content last changed, never the build time,
// so search engines can trust it. Fixed pages take their dates from lib/page-updated.ts,
// services from lib/services.ts, playbooks from their updated (or published) date, and
// comparisons from the date their facts were last checked (lib/compare.ts).
// priority and changefreq are left out because Google and Bing ignore them.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const playbooks = await listPlaybooks();
  const playbookDates = playbooks.map((p) => p.updated ?? p.published);
  const comparisons = listComparisons();

  return [
    { url: SITE_URL, lastModified: PAGE_UPDATED.home },
    { url: `${SITE_URL}${OFFER_PATH}`, lastModified: PAGE_UPDATED.guaranteedMeetings },
    ...services.map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, lastModified: s.updated })),
    { url: `${SITE_URL}/privacy`, lastModified: PAGE_UPDATED.privacy },
    // Each index changes whenever one of its entries is added or updated.
    { url: `${SITE_URL}/playbooks`, lastModified: playbookDates.sort().at(-1) },
    ...playbooks.map((p) => ({ url: `${SITE_URL}/playbooks/${p.slug}`, lastModified: p.updated ?? p.published })),
    { url: `${SITE_URL}/compare`, lastModified: comparisons[0]?.updated },
    ...comparisons.map((c) => ({ url: `${SITE_URL}/compare/${c.slug}`, lastModified: c.updated })),
  ];
}
