import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FixMaster Reviews | 4.9★ Mobile Repair in Hyderabad",
  description:
    "See why Hyderabad trusts FixMaster! Read real customer reviews for our 60-min doorstep phone repairs. Book your screen or battery fix with confidence today.",
  keywords: [

  ],
  openGraph: {
    title: "FixMaster Reviews | 4.9★ Mobile Repair in Hyderabad",
  description:
    "See why Hyderabad trusts FixMaster! Read real customer reviews for our 60-min doorstep phone repairs. Book your screen or battery fix with confidence today.",
    url: "https://www.fixmastermobiles.com/reviews",
    siteName: "FixMaster Mobiles",
    type: "website",
  },
  alternates: {
    canonical: "https://www.fixmastermobiles.com/reviews",
  },
};

export default function ReviewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}