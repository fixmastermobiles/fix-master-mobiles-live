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
    heading: "Information we collect",
    paragraphs: [
      "When you call us or fill the call-back form, we collect your name, phone number and, for home visits, your address and details about your device.",
    ],
  },
  {
    heading: "How we use it",
    paragraphs: [
      "We use this information only to call you back, schedule and complete your home visit, explain charges, and keep a service record for your warranty.",
    ],
  },
  {
    heading: "Sharing",
    paragraphs: [
      "We do not sell your information. It is shared only with the technician assigned to your visit, or when required by law.",
    ],
  },
  {
    heading: "Data security",
    paragraphs: [
      "We take reasonable steps to keep your information safe and keep it only as long as needed for service records and legal requirements.",
    ],
  },
  {
    heading: "Your choices",
    paragraphs: [
      "You can ask us to correct or delete your information by calling +91 86865 09563 or visiting our shop.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "We may update this policy from time to time. The latest version is always on this page.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocumentPage
      title="Privacy Policy"
      sections={sections}
      accent="blue"
    />
  );
}
