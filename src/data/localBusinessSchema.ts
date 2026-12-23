export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "RepairService",
  "@id": "https://www.fixmastermobiles.com/#organization",
  name: "FixMaster Mobiles",
  url: "https://www.fixmastermobiles.com/",
  logo: "https://www.fixmastermobiles.com/logo.png",
  image: "https://www.fixmastermobiles.com/logo.png",
  description:
    "FixMaster Mobiles is a professional mobile phone repair center in Hyderabad offering screen replacement, battery replacement, charging port repair, water damage repair, software repair, and camera & speaker repair for all major smartphone brands.",
  telephone: "+91 8686509563",
  email: "info@fixmastermobiles.com",
  priceRange: "₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: [
    "Cash",
    "Credit Card",
    "Debit Card",
    "UPI",
    "Google Pay",
    "PhonePe",
    "Paytm",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Shop #12, 12-2-825/3/A&B, Mawin My Home, Near Pillar 17 & Jaya Bhushan Hospital, M.S. College Road, Mehdipatnam",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500028",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 17.3942778,
    longitude: 78.4389444,
  },
  hasMap: "https://maps.app.goo.gl/3hHZbREHQwVMSuRa6",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "21:00",
    },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91 8686509563",
    contactType: "Customer Support",
    email: "info@fixmastermobiles.com",
    availableLanguage: ["English", "Hindi", "Telugu"],
  },
  serviceArea: {
    "@type": "City",
    name: "Hyderabad",
  },
  areaServed: {
    "@type": "City",
    name: "Hyderabad",
  },
  sameAs: [
    "https://www.facebook.com/profile.php?id=61590140452178",
    "https://www.instagram.com/fixmastermobiles/",
    "https://www.youtube.com/channel/UCXPQ5ezC14E-6mwIZ0Xn04Q",
  ],
  knowsAbout: [
    "Mobile Phone Repair",
    "Screen Replacement",
    "Battery Replacement",
    "Charging Port Repair",
    "Water Damage Repair",
    "Software Repair",
    "Camera Repair",
    "Speaker Repair",
    "iPhone Repair",
    "Samsung Phone Repair",
    "Google Pixel Repair",
    "OnePlus Repair",
    "Xiaomi Repair",
    "Vivo Repair",
    "Oppo Repair",
    "Motorola Repair",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Mobile Phone Repair Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Screen Replacement",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Battery Replacement",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Charging Issues Repair",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Water Damage Repair",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Software Issues Repair",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Camera & Speaker Repair",
        },
      },
    ],
  },
};
