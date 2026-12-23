import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Brands Mobile Repair Hyderabad | iPhone, Samsung & More | FixMaster ",
  description:
    "Expert mobile repair for all brands in Hyderabad. We fix iPhone, Samsung, OnePlus, Pixel & more. 60-min doorstep service & 6-month warranty. Book now!",
  keywords: [
    
  ],
  openGraph: {
    title: "All Brands Mobile Repair Hyderabad | iPhone, Samsung & More | FixMaster ",
  description:
    "Expert mobile repair for all brands in Hyderabad. We fix iPhone, Samsung, OnePlus, Pixel & more. 60-min doorstep service & 6-month warranty. Book now!",
    url: "https://www.fixmastermobiles.com/brands",
    siteName: "FixMaster Mobiles",
    type: "website",
  },
  alternates: {
    canonical: "https://www.fixmastermobiles.com/brands",
  },
};

export default function BrandsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Define your schema object for the brands collection page
  const brandsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://www.fixmastermobiles.com/brands#collectionpage",
      "url": "https://www.fixmastermobiles.com/brands",
      "name": "Mobile Phone Repair Brands | FixMaster Mobiles",
      "description": "Browse all supported mobile phone brands repaired by FixMaster Mobiles in Hyderabad. Select your device brand to explore compatible models and available repair services.",
      "isPartOf": {
        "@id": "https://www.fixmastermobiles.com/#website"
      },
      "about": {
        "@id": "https://www.fixmastermobiles.com/#organization"
      },
      "mainEntity": {
        "@id": "https://www.fixmastermobiles.com/brands#itemlist"
      }
    },
    {
      "@type": "ItemList",
      "@id": "https://www.fixmastermobiles.com/brands#itemlist",
      "name": "Supported Mobile Phone Repair Brands",
      "numberOfItems": 13,
      "itemListOrder": "https://schema.org/ItemListOrderAscending",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "Service",
            "name": "Apple iPhone Repair",
            "provider": {
              "@id": "https://www.fixmastermobiles.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "Service",
            "name": "Samsung Repair",
            "provider": {
              "@id": "https://www.fixmastermobiles.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "Service",
            "name": "Google Pixel Repair",
            "provider": {
              "@id": "https://www.fixmastermobiles.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "Service",
            "name": "OnePlus Repair",
            "provider": {
              "@id": "https://www.fixmastermobiles.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 5,
          "item": {
            "@type": "Service",
            "name": "Xiaomi Repair",
            "provider": {
              "@id": "https://www.fixmastermobiles.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 6,
          "item": {
            "@type": "Service",
            "name": "Vivo Repair",
            "provider": {
              "@id": "https://www.fixmastermobiles.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 7,
          "item": {
            "@type": "Service",
            "name": "Oppo Repair",
            "provider": {
              "@id": "https://www.fixmastermobiles.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 8,
          "item": {
            "@type": "Service",
            "name": "Motorola Repair",
            "provider": {
              "@id": "https://www.fixmastermobiles.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 9,
          "item": {
            "@type": "Service",
            "name": "Nothing Phone Repair",
            "provider": {
              "@id": "https://www.fixmastermobiles.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 10,
          "item": {
            "@type": "Service",
            "name": "Realme Repair",
            "provider": {
              "@id": "https://www.fixmastermobiles.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 11,
          "item": {
            "@type": "Service",
            "name": "Huawei Repair",
            "provider": {
              "@id": "https://www.fixmastermobiles.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 12,
          "item": {
            "@type": "Service",
            "name": "Asus Repair",
            "provider": {
              "@id": "https://www.fixmastermobiles.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 13,
          "item": {
            "@type": "Service",
            "name": "Nokia Repair",
            "provider": {
              "@id": "https://www.fixmastermobiles.com/#organization"
            }
          }
        }
      ]
    },
    {
      "@type": "WebPage",
      "@id": "https://www.fixmastermobiles.com/brands#webpage",
      "url": "https://www.fixmastermobiles.com/brands",
      "name": "Mobile Phone Repair Brands in Hyderabad | FixMaster Mobiles",
      "description": "Explore all supported smartphone brands repaired by FixMaster Mobiles in Hyderabad. Filter your preferred brand to view compatible models and available repair services.",
      "isPartOf": {
        "@id": "https://www.fixmastermobiles.com/#website"
      },
      "about": {
        "@id": "https://www.fixmastermobiles.com/brands#collectionpage"
      },
      "breadcrumb": {
        "@id": "https://www.fixmastermobiles.com/brands#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.fixmastermobiles.com/brands#breadcrumb",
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
          "name": "Brands",
          "item": "https://www.fixmastermobiles.com/brands"
        }
      ]
    }
  ]
};

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(brandsSchema),
        }}
      />
      {children}
    </>
  );
}