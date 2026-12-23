import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact FixMaster | Book Doorstep Mobile Repair Hyderabad",
  description:
    "Need urgent phone repair in Hyderabad? Contact FixMaster to book our 60-minute doorstep service. Call, WhatsApp, or visit our Banjara Hills lab today!",
  keywords: [

  ],
  openGraph: {
    title: "Contact FixMaster | Book Doorstep Mobile Repair Hyderabad",
    description:
      "Need urgent phone repair in Hyderabad? Contact FixMaster to book our 60-minute doorstep service. Call, WhatsApp, or visit our Banjara Hills lab today!",
    url: "https://www.fixmastermobiles.com/contact",
    siteName: "FixMaster Mobiles",
    type: "website",
  },
  alternates: {
    canonical: "https://www.fixmastermobiles.com/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Define your schema object for the contact page using LocalBusiness or ContactPage
  const contactSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": "https://www.fixmastermobiles.com/contact#contactpage",
        "url": "https://www.fixmastermobiles.com/contact",
        "name": "Contact FixMaster Mobiles | Mobile Repair in Hyderabad",
        "description": "Contact FixMaster Mobiles for professional mobile phone repair services in Hyderabad. Get in touch with our experienced technicians for screen replacement, battery replacement, charging issues, water damage repair, software repair, and camera & speaker repair.",
        "isPartOf": {
          "@id": "https://www.fixmastermobiles.com/#website"
        },
        "about": {
          "@id": "https://www.fixmastermobiles.com/#organization"
        },
        "breadcrumb": {
          "@id": "https://www.fixmastermobiles.com/contact#breadcrumb"
        },
        "mainEntity": {
          "@id": "https://www.fixmastermobiles.com/contact#contactpoint"
        }
      },
      {
        "@type": "ContactPoint",
        "@id": "https://www.fixmastermobiles.com/contact#contactpoint",
        "telephone": "+91 8686509563",
        "email": "info@fixmastermobiles.com",
        "contactType": "Customer Support",
        "availableLanguage": [
          "English",
          "Hindi",
          "Telugu"
        ],
        "areaServed": {
          "@type": "City",
          "name": "Hyderabad"
        },
        "hoursAvailable": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
          ],
          "opens": "08:00",
          "closes": "21:00"
        }
      },
      {
        "@type": "Place",
        "@id": "https://www.fixmastermobiles.com/contact#place",
        "name": "FixMaster Mobiles",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Shop #12, 12-2-825/3/A&B, Mawin My Home, Near Pillar 17 & Jaya Bhushan Hospital, M.S. College Road, Mehdipatnam",
          "addressLocality": "Hyderabad",
          "addressRegion": "Telangana",
          "postalCode": "500028",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 17.3942778,
          "longitude": 78.4389444
        },
        "hasMap": "https://maps.app.goo.gl/3hHZbREHQwVMSuRa6",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.fixmastermobiles.com/contact#webpage",
        "url": "https://www.fixmastermobiles.com/contact",
        "name": "Contact Us | FixMaster Mobiles",
        "description": "Visit or contact FixMaster Mobiles in Hyderabad for reliable smartphone repair services. Call, email, or visit our service center for expert mobile repairs.",
        "isPartOf": {
          "@id": "https://www.fixmastermobiles.com/#website"
        },
        "about": {
          "@id": "https://www.fixmastermobiles.com/#organization"
        },

        "breadcrumb": {
          "@id": "https://www.fixmastermobiles.com/contact#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.fixmastermobiles.com/contact#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.fixmastermobiles.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Contact",
            "item": "https://www.fixmastermobiles.com/contact"
          }
        ]
      }
    ]
  }
    ;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactSchema),
        }}
      />
      {children}
    </>
  );
}