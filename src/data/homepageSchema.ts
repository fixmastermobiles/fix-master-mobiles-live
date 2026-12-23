
export const homepageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.fixmastermobiles.com/#website",
      "url": "https://www.fixmastermobiles.com/",
      "name": "FixMaster Mobiles",
      "alternateName": "FixMaster Mobiles Hyderabad",
      "description": "FixMaster Mobiles provides professional mobile phone repair services in Hyderabad, including screen replacement, battery replacement, charging issues repair, water damage repair, software troubleshooting, and camera & speaker repair.",
      "publisher": {
        "@id": "https://www.fixmastermobiles.com/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "WebPage",
      "@id": "https://www.fixmastermobiles.com/#webpage",
      "url": "https://www.fixmastermobiles.com/",
      "name": "FixMaster Mobiles | Professional Mobile Phone Repair in Hyderabad",
      "description": "FixMaster Mobiles is a trusted mobile phone repair center in Hyderabad offering expert repairs for Apple iPhone, Samsung, Google Pixel, OnePlus, Xiaomi, Vivo, Oppo, Motorola and other smartphone brands.",
      "isPartOf": {
        "@id": "https://www.fixmastermobiles.com/#website"
      },
      "about": {
        "@id": "https://www.fixmastermobiles.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://www.fixmastermobiles.com/#breadcrumb"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.fixmastermobiles.com/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.fixmastermobiles.com/"
        }
      ]
    }
  ]
};
