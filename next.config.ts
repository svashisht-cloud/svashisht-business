import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Removed case studies (their figures can't be published).
      { source: "/work/fleet-dashboard", destination: "/#work", permanent: true },
      { source: "/work/yard-inventory", destination: "/#work", permanent: true },
      // Portfolio and Real Estate merged into one Websites service.
      { source: "/services/portfolios", destination: "/services/websites", permanent: true },
      { source: "/services/real-estate", destination: "/services/websites", permanent: true },
    ];
  },
};

export default nextConfig;
