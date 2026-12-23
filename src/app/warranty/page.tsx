import type { Metadata } from "next";
import LegalDocumentPage, {
  type LegalSection,
} from "@/components/LegalDocumentPage";

export const metadata: Metadata = {
  title: null,
  description: null,
  keywords: null,
  alternates: null,
  openGraph: null,
  robots: null,
  twitter: null,
};

const sections: LegalSection[] = [
  {
    heading: "6-Month Service Warranty",
    paragraphs: [
      "Every completed service includes a 6-month service warranty starting on the service date. If the same issue returns within six months, contact us with your service summary to request a review under this policy.",
    ],
  },
  {
    heading: "What is not covered",
    paragraphs: [
      "New physical or liquid damage, tampering by anyone else, and problems unrelated to the service we performed.",
    ],
  },
  {
    heading: "How to claim",
    paragraphs: [
      "Call +91 86865 09563 with your service summary. We will arrange a visit or ask you to bring the device to our shop.",
    ],
  },
  {
    heading: "Refunds",
    paragraphs: [
      "If you decide not to go ahead after the diagnosis, you do not pay for the service. If we are unable to complete a service you approved, you will not be charged for that service. Any home visit charge is explained before the visit.",
    ],
  },
];

export default function WarrantyPage() {
  return (
    <LegalDocumentPage
      title="Warranty & Refund"
      sections={sections}
      accent="amber"
    />
  );
}
