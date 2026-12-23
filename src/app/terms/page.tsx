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
    heading: "Services",
    paragraphs: [
      "FixMaster Mobiles provides mobile, tablet and smart watch home services in Hyderabad, as described on this website.",
    ],
  },
  {
    heading: "Booking and home visits",
    paragraphs: [
      "Visits are booked by phone or the call-back form. Home visit starts from Rs.99*/- only. *Terms apply: final charges depend on location and service, and are always explained before the service begins.",
    ],
  },
  {
    heading: "Approval and payment",
    paragraphs: [
      "No work begins without your approval. You pay only after the service is completed.",
    ],
  },
  {
    heading: "Parts",
    paragraphs: [
      "We use quality replacement parts and explain the part and its price to you before service.",
    ],
  },
  {
    heading: "Your responsibilities",
    paragraphs: [
      "Please back up your data before the visit and tell us about any earlier damage or problems with the device.",
    ],
  },
  {
    heading: "Liability",
    paragraphs: [
      "We take care while handling your device. We are not liable for data loss, or for damage that existed before our service. Our liability is limited to the amount paid for the service.",
    ],
  },
  {
    heading: "Governing law",
    paragraphs: [
      "These terms are governed by the laws of India. Courts in Hyderabad, Telangana have jurisdiction.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalDocumentPage
      title="Terms & Conditions"
      sections={sections}
      accent="green"
    />
  );
}
