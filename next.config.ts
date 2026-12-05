import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { COMPARE_REDIRECTS, comparisons } from "./lib/compare";

const nextConfig: NextConfig = {
  // Dev only: let phones on the local network load the dev server's scripts.
  // Without this, a phone at http://<your-mac-ip>:3000 renders the HTML but runs no JavaScript.
  // Update the IP if your Mac's address on the network changes.
  allowedDevOrigins: ["192.168.100.130"],
  // The 90-Day Pipeline Sprint became Guaranteed Meetings; keep old links and rankings working.
  async redirects() {
    return [
      { source: "/pipeline-sprint", destination: "/guaranteed-meetings", permanent: true },
      // There is no comparison index; /compare opens the first comparison. Temporary, so an index can come back.
      { source: "/compare", destination: `/compare/${comparisons[0].slug}`, permanent: false },
      // Renamed comparisons keep their old links and rankings.
      ...Object.entries(COMPARE_REDIRECTS).map(([from, to]) => ({
        source: `/compare/${from}`,
        destination: `/compare/${to}`,
        permanent: true,
      })),
    ];
  },
};

// Playbooks are MDX files in content/playbooks. Plugins are named as strings so they work with Turbopack:
// remark-gfm adds tables and checklists, rehype-slug gives every heading an id for linking.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: ["rehype-slug"],
  },
});

export default withMDX(nextConfig);
