import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import MetaPixel from "@/components/MetaPixel";
import SiteActionBar from "@/components/SiteActionBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.fixmastermobiles.com"),

  title: {
    default:
      "Mobile Phone Repair in Hyderabad | 60-Min Doorstep | FixMaster",
    template: "%s | FixMaster Mobiles",
  },

  description:
    "FixMaster Mobiles offers fast, reliable, and affordable doorstep mobile phone repair services in Hyderabad. Specialists in iPhone, Google Pixel, Samsung, OnePlus, screen replacement, battery replacement, charging issues, and motherboard repairs.",

  keywords: [],

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },

  openGraph: {
    title: "Mobile Phone Repair in Hyderabad | 60-Min Doorstep | FixMaster",
    description:
      "FixMaster Mobiles offers fast, reliable, and affordable doorstep mobile phone repair services in Hyderabad. Specialists in iPhone, Google Pixel, Samsung, OnePlus, screen replacement, battery replacement, charging issues, and motherboard repairs.",
    url: "https://www.fixmastermobiles.com",
    siteName: "FixMaster Mobiles",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "FixMaster Mobiles Hyderabad",
      },
    ],
  },

  alternates: {
    canonical: "https://www.fixmastermobiles.com",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-JNF4GVPN40"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-init" strategy="afterInteractive">
          {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-JNF4GVPN40');
            `}
        </Script>

      </head>
      <body className="min-h-full flex flex-col">
        <MetaPixel />
        <SiteActionBar>{children}</SiteActionBar>
      </body>
    </html>
  );
}