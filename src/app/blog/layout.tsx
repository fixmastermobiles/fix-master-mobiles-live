import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mobile Repair Tips & Tech Guides Hyderabad | FixMaster",
  description:
    "Expert mobile repair tips, troubleshooting guides, and phone care advice from FixMaster Hyderabad. Learn how to extend battery life and protect your device.",
  keywords: [
    
  ],
  openGraph: {
    title: "Mobile Repair Tips & Tech Guides Hyderabad | FixMaster",
  description:
    "Expert mobile repair tips, troubleshooting guides, and phone care advice from FixMaster Hyderabad. Learn how to extend battery life and protect your device.",
    url: "https://www.fixmastermobiles.com/blog",
    siteName: "FixMaster Mobiles",
    type: "website",
  },
  alternates: {
    canonical: "https://www.fixmastermobiles.com/blog",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Define your blog listing schema object here
  const blogSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://www.fixmastermobiles.com/blog#collectionpage",
      "url": "https://www.fixmastermobiles.com/blog",
      "name": "Mobile Repair Blog | FixMaster Mobiles",
      "description": "Read the latest smartphone repair guides, mobile maintenance tips, troubleshooting articles, and technology updates from the experts at FixMaster Mobiles in Hyderabad.",
      "isPartOf": {
        "@id": "https://www.fixmastermobiles.com/#website"
      },
      "about": {
        "@id": "https://www.fixmastermobiles.com/#organization"
      },
      "mainEntity": {
        "@id": "https://www.fixmastermobiles.com/blog#itemlist"
      }
    },
    {
      "@type": "ItemList",
      "@id": "https://www.fixmastermobiles.com/blog#itemlist",
      "name": "Latest Mobile Repair Articles",
      "itemListOrder": "https://schema.org/ItemListOrderDescending",
      "numberOfItems": 0,
      "itemListElement": []
    },
    {
      "@type": "WebPage",
      "@id": "https://www.fixmastermobiles.com/blog#webpage",
      "url": "https://www.fixmastermobiles.com/blog",
      "name": "FixMaster Mobiles Blog",
      "description": "Explore expert mobile repair articles, smartphone troubleshooting guides, maintenance tips, and the latest technology insights from FixMaster Mobiles.",
      "isPartOf": {
        "@id": "https://www.fixmastermobiles.com/#website"
      },
      "about": {
        "@id": "https://www.fixmastermobiles.com/blog#collectionpage"
      },
      "breadcrumb": {
        "@id": "https://www.fixmastermobiles.com/blog#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.fixmastermobiles.com/blog#breadcrumb",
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
          "name": "Blog",
          "item": "https://www.fixmastermobiles.com/blog"
        }
      ]
    }
  ]
};

  return (
    <>
      {/* Inject Schema into the layout head */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogSchema),
        }}
      />
      {children}
    </>
  );
}