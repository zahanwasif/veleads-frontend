// When each fixed page's content last changed, used as <lastmod> in the sitemap.
// Bump a date only when that page's visible content changes (copy, offer, sections),
// not for styling or code-only deploys. Search engines stop trusting lastmod if it
// moves without a real change. Service pages keep their date in lib/services.ts,
// and playbooks use `updated` (or `published`) in their MDX meta.
export const PAGE_UPDATED = {
  home: '2026-11-06',
  guaranteedMeetings: '2026-11-06',
  privacy: '2026-12-05',
} as const;
