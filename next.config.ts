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
      // Automation, Dashboards and Apps merged into AI Solutions.
      { source: "/services/automation", destination: "/services/ai", permanent: true },
      { source: "/services/dashboards", destination: "/services/ai", permanent: true },
      { source: "/services/product-development", destination: "/services/ai", permanent: true },
    ];
  },
};

export default nextConfig;
