import type { NextConfig } from "next";
import { links } from "./content/site";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Removed case studies (their figures can't be published).
      { source: "/work/fleet-dashboard", destination: "/#work", permanent: true },
      { source: "/work/yard-inventory", destination: "/#work", permanent: true },
      // Portfolio and Real Estate merged into one Websites service.
      { source: "/services/portfolios", destination: "/services/websites", permanent: true },
      { source: "/services/real-estate", destination: "/services/websites", permanent: true },
      // AI software moved off the main (creators) site to its own landing page;
      // Automation, Dashboards and Apps were merged into it earlier.
      { source: "/services/ai", destination: "/solutions/ai", permanent: true },
      { source: "/services/automation", destination: "/solutions/ai", permanent: true },
      { source: "/services/dashboards", destination: "/solutions/ai", permanent: true },
      { source: "/services/product-development", destination: "/solutions/ai", permanent: true },
      // Branded booking link (links.booking); points at the booking tool.
      { source: links.booking, destination: links.calendly, permanent: false },
    ];
  },
};

export default nextConfig;
