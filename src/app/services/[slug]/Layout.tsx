import React from "react";
import type { Metadata } from "next";

const SITE_URL = "https://www.fixmastermobiles.com";

export const metadata: Metadata = {
  title: "Professional Mobile Repair Services in Hyderabad | FixMaster",
  description:
    "Explore professional doorstep smartphone repair services in Hyderabad by FixMaster. Certified technicians for screen, battery, and water damage repairs.",
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: "Professional Mobile Repair Services in Hyderabad | FixMaster",
    description:
      "Explore professional doorstep smartphone repair services in Hyderabad by FixMaster. Certified technicians for screen, battery, and water damage repairs.",
    url: `${SITE_URL}/services`,
    siteName: "FixMaster Mobiles",
    type: "website",
  },
};

export default function ServiceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}