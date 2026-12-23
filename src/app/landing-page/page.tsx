import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = {
  title: null,
  description: null,
  keywords: null,
  alternates: null,
  openGraph: null,
  robots: null,
  twitter: null,
};

export default function LandingPageRoute() {
  return <LandingPage />;
}
