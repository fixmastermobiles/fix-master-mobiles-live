// serviceSchemas.ts

export const serviceSchemas = {
  "screen-replacement": {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://www.fixmastermobiles.com/services/screen-replacement#service",
      "name": "Mobile Phone Screen Replacement Service",
      "serviceType": "Mobile Phone Screen Replacement",
      "description": "FixMaster Mobiles provides professional mobile phone screen replacement services in Hyderabad for cracked, shattered, flickering, unresponsive, and damaged displays. Repairs are completed using high-quality replacement parts by experienced technicians with a focus on quality and customer satisfaction.",
      "provider": {
        "@id": "https://www.fixmastermobiles.com/#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Hyderabad"
      },
      "availableChannel": {
        "@type": "ServiceChannel",
        "servicePhone": {
          "@type": "ContactPoint",
          "telephone": "+91 8686509563",
          "contactType": "Customer Support",
          "availableLanguage": [
            "English",
            "Hindi",
            "Telugu"
          ]
        }
      },
      "offers": {
        "@type": "Offer",
        "url": "https://www.fixmastermobiles.com/services/screen-replacement",
        "availability": "https://schema.org/InStock",
        "priceCurrency": "INR"
      },
      "providerMobility": "https://schema.org/Dynamic"
    },
    {
      "@type": "WebPage",
      "@id": "https://www.fixmastermobiles.com/services/screen-replacement#webpage",
      "url": "https://www.fixmastermobiles.com/services/screen-replacement",
      "name": "Mobile Phone Screen Replacement in Hyderabad | FixMaster Mobiles",
      "description": "Get fast and reliable mobile phone screen replacement services in Hyderabad for cracked, broken, flickering, or damaged displays. Professional repairs for all major smartphone brands.",
      "isPartOf": {
        "@id": "https://www.fixmastermobiles.com/#website"
      },
      "about": {
        "@id": "https://www.fixmastermobiles.com/services/screen-replacement#service"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://www.fixmastermobiles.com/images/services/screen-replacement.webp"
      },
      "breadcrumb": {
        "@id": "https://www.fixmastermobiles.com/services/screen-replacement#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.fixmastermobiles.com/services/screen-replacement#breadcrumb",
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
          "name": "Services",
          "item": "https://www.fixmastermobiles.com/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Screen Replacement",
          "item": "https://www.fixmastermobiles.com/services/screen-replacement"
        }
      ]
    }
  ]
},
  "battery-replacement": {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://www.fixmastermobiles.com/services/battery-replacement#service",
      "name": "Mobile Phone Battery Replacement Service",
      "serviceType": "Mobile Phone Battery Replacement",
      "description": "FixMaster Mobiles provides professional mobile phone battery replacement services in Hyderabad for smartphones experiencing fast battery drain, overheating, unexpected shutdowns, battery swelling, and charging issues. Our technicians install high-quality replacement batteries compatible with all major smartphone brands.",
      "provider": {
        "@id": "https://www.fixmastermobiles.com/#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Hyderabad"
      },
      "availableChannel": {
        "@type": "ServiceChannel",
        "servicePhone": {
          "@type": "ContactPoint",
          "telephone": "+91 8686509563",
          "contactType": "Customer Support",
          "availableLanguage": [
            "English",
            "Hindi",
            "Telugu"
          ]
        }
      },
      "offers": {
        "@type": "Offer",
        "url": "https://www.fixmastermobiles.com/services/battery-replacement",
        "availability": "https://schema.org/InStock",
        "priceCurrency": "INR"
      },
      "providerMobility": "https://schema.org/Dynamic"
    },
    {
      "@type": "WebPage",
      "@id": "https://www.fixmastermobiles.com/services/battery-replacement#webpage",
      "url": "https://www.fixmastermobiles.com/services/battery-replacement",
      "name": "Mobile Phone Battery Replacement in Hyderabad | FixMaster Mobiles",
      "description": "Professional mobile phone battery replacement services in Hyderabad for all major smartphone brands. Restore battery performance with expert battery replacement solutions from FixMaster Mobiles.",
      "isPartOf": {
        "@id": "https://www.fixmastermobiles.com/#website"
      },
      "about": {
        "@id": "https://www.fixmastermobiles.com/services/battery-replacement#service"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://www.fixmastermobiles.com/images/services/battery-replacement.webp"
      },
      "breadcrumb": {
        "@id": "https://www.fixmastermobiles.com/services/battery-replacement#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.fixmastermobiles.com/services/battery-replacement#breadcrumb",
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
          "name": "Services",
          "item": "https://www.fixmastermobiles.com/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Battery Replacement",
          "item": "https://www.fixmastermobiles.com/services/battery-replacement"
        }
      ]
    }
  ]
},
  "charging-issues": {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://www.fixmastermobiles.com/services/charging-issues#service",
      "name": "Mobile Charging Port Repair Service",
      "serviceType": "Mobile Charging Port Repair",
      "description": "FixMaster Mobiles provides professional mobile charging port repair services in Hyderabad for smartphones experiencing slow charging, loose charging ports, charging failures, damaged connectors, and intermittent charging problems. Our experienced technicians diagnose and repair charging-related issues for all major smartphone brands.",
      "provider": {
        "@id": "https://www.fixmastermobiles.com/#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Hyderabad"
      },
      "availableChannel": {
        "@type": "ServiceChannel",
        "servicePhone": {
          "@type": "ContactPoint",
          "telephone": "+91 8686509563",
          "contactType": "Customer Support",
          "availableLanguage": [
            "English",
            "Hindi",
            "Telugu"
          ]
        }
      },
      "offers": {
        "@type": "Offer",
        "url": "https://www.fixmastermobiles.com/services/charging-issues",
        "availability": "https://schema.org/InStock",
        "priceCurrency": "INR"
      },
      "providerMobility": "https://schema.org/Dynamic"
    },
    {
      "@type": "WebPage",
      "@id": "https://www.fixmastermobiles.com/services/charging-issues#webpage",
      "url": "https://www.fixmastermobiles.com/services/charging-issues",
      "name": "Mobile Charging Port Repair in Hyderabad | FixMaster Mobiles",
      "description": "Professional charging port repair services in Hyderabad for smartphones with charging failures, loose charging ports, slow charging, or damaged connectors. Expert repairs for all major mobile brands.",
      "isPartOf": {
        "@id": "https://www.fixmastermobiles.com/#website"
      },
      "about": {
        "@id": "https://www.fixmastermobiles.com/services/charging-issues#service"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://www.fixmastermobiles.com/images/services/charging-issues.webp"
      },
      "breadcrumb": {
        "@id": "https://www.fixmastermobiles.com/services/charging-issues#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.fixmastermobiles.com/services/charging-issues#breadcrumb",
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
          "name": "Services",
          "item": "https://www.fixmastermobiles.com/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Charging Issues",
          "item": "https://www.fixmastermobiles.com/services/charging-issues"
        }
      ]
    }
  ]
},
  "water-damage-repair": {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://www.fixmastermobiles.com/services/water-damage-repair#service",
      "name": "Mobile Water Damage Repair Service",
      "serviceType": "Mobile Water Damage Repair",
      "description": "FixMaster Mobiles provides professional water damage repair services in Hyderabad for smartphones exposed to water, moisture, or liquid spills. Our experienced technicians perform thorough diagnostics, corrosion treatment, component-level repairs, and device restoration for all major smartphone brands.",
      "provider": {
        "@id": "https://www.fixmastermobiles.com/#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Hyderabad"
      },
      "availableChannel": {
        "@type": "ServiceChannel",
        "servicePhone": {
          "@type": "ContactPoint",
          "telephone": "+91 8686509563",
          "contactType": "Customer Support",
          "availableLanguage": [
            "English",
            "Hindi",
            "Telugu"
          ]
        }
      },
      "offers": {
        "@type": "Offer",
        "url": "https://www.fixmastermobiles.com/services/water-damage-repair",
        "availability": "https://schema.org/InStock",
        "priceCurrency": "INR"
      },
      "providerMobility": "https://schema.org/Dynamic"
    },
    {
      "@type": "WebPage",
      "@id": "https://www.fixmastermobiles.com/services/water-damage-repair#webpage",
      "url": "https://www.fixmastermobiles.com/services/water-damage-repair",
      "name": "Mobile Water Damage Repair in Hyderabad | FixMaster Mobiles",
      "description": "Professional water damage repair services in Hyderabad for smartphones affected by liquid damage. Expert diagnostics and restoration for all major mobile phone brands.",
      "isPartOf": {
        "@id": "https://www.fixmastermobiles.com/#website"
      },
      "about": {
        "@id": "https://www.fixmastermobiles.com/services/water-damage-repair#service"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://www.fixmastermobiles.com/images/services/water-damage-repair.webp"
      },
      "breadcrumb": {
        "@id": "https://www.fixmastermobiles.com/services/water-damage-repair#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.fixmastermobiles.com/services/water-damage-repair#breadcrumb",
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
          "name": "Services",
          "item": "https://www.fixmastermobiles.com/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Water Damage Repair",
          "item": "https://www.fixmastermobiles.com/services/water-damage-repair"
        }
      ]
    }
  ]
},
  "software-issues-repair": {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://www.fixmastermobiles.com/services/software-issues-repair#service",
      "name": "Mobile Software Issues Repair Service",
      "serviceType": "Mobile Software Repair",
      "description": "FixMaster Mobiles provides professional mobile software repair services in Hyderabad for smartphones experiencing boot loops, software crashes, operating system errors, virus infections, app failures, performance issues, and other software-related problems. Our experienced technicians diagnose and resolve software issues for all major smartphone brands.",
      "provider": {
        "@id": "https://www.fixmastermobiles.com/#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Hyderabad"
      },
      "availableChannel": {
        "@type": "ServiceChannel",
        "servicePhone": {
          "@type": "ContactPoint",
          "telephone": "+91 8686509563",
          "contactType": "Customer Support",
          "availableLanguage": [
            "English",
            "Hindi",
            "Telugu"
          ]
        }
      },
      "offers": {
        "@type": "Offer",
        "url": "https://www.fixmastermobiles.com/services/software-issues-repair",
        "availability": "https://schema.org/InStock",
        "priceCurrency": "INR"
      },
      "providerMobility": "https://schema.org/Dynamic"
    },
    {
      "@type": "WebPage",
      "@id": "https://www.fixmastermobiles.com/services/software-issues-repair#webpage",
      "url": "https://www.fixmastermobiles.com/services/software-issues-repair",
      "name": "Mobile Software Repair in Hyderabad | FixMaster Mobiles",
      "description": "Professional mobile software repair services in Hyderabad for boot loops, software crashes, operating system issues, virus removal, and performance optimization for all major smartphone brands.",
      "isPartOf": {
        "@id": "https://www.fixmastermobiles.com/#website"
      },
      "about": {
        "@id": "https://www.fixmastermobiles.com/services/software-issues-repair#service"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://www.fixmastermobiles.com/images/services/software-issues-repair.webp"
      },
      "breadcrumb": {
        "@id": "https://www.fixmastermobiles.com/services/software-issues-repair#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.fixmastermobiles.com/services/software-issues-repair#breadcrumb",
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
          "name": "Services",
          "item": "https://www.fixmastermobiles.com/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Software Issues Repair",
          "item": "https://www.fixmastermobiles.com/services/software-issues-repair"
        }
      ]
    }
  ]
},
  "camera-speaker-repair": {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://www.fixmastermobiles.com/services/camera-speaker-repair#service",
      "name": "Mobile Camera & Speaker Repair Service",
      "serviceType": "Mobile Camera and Speaker Repair",
      "description": "FixMaster Mobiles provides professional mobile camera and speaker repair services in Hyderabad for smartphones experiencing blurry cameras, camera failures, distorted audio, low speaker volume, microphone issues, and sound-related problems. Our experienced technicians diagnose and repair hardware faults for all major smartphone brands.",
      "provider": {
        "@id": "https://www.fixmastermobiles.com/#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Hyderabad"
      },
      "availableChannel": {
        "@type": "ServiceChannel",
        "servicePhone": {
          "@type": "ContactPoint",
          "telephone": "+91 8686509563",
          "contactType": "Customer Support",
          "availableLanguage": [
            "English",
            "Hindi",
            "Telugu"
          ]
        }
      },
      "offers": {
        "@type": "Offer",
        "url": "https://www.fixmastermobiles.com/services/camera-speaker-repair",
        "availability": "https://schema.org/InStock",
        "priceCurrency": "INR"
      },
      "providerMobility": "https://schema.org/Dynamic"
    },
    {
      "@type": "WebPage",
      "@id": "https://www.fixmastermobiles.com/services/camera-speaker-repair#webpage",
      "url": "https://www.fixmastermobiles.com/services/camera-speaker-repair",
      "name": "Mobile Camera & Speaker Repair in Hyderabad | FixMaster Mobiles",
      "description": "Professional mobile camera and speaker repair services in Hyderabad for blurry cameras, camera failures, distorted audio, speaker issues, and microphone problems. Expert repairs for all major smartphone brands.",
      "isPartOf": {
        "@id": "https://www.fixmastermobiles.com/#website"
      },
      "about": {
        "@id": "https://www.fixmastermobiles.com/services/camera-speaker-repair#service"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://www.fixmastermobiles.com/images/services/camera-speaker-repair.webp"
      },
      "breadcrumb": {
        "@id": "https://www.fixmastermobiles.com/services/camera-speaker-repair#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.fixmastermobiles.com/services/camera-speaker-repair#breadcrumb",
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
          "name": "Services",
          "item": "https://www.fixmastermobiles.com/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Camera & Speaker Repair",
          "item": "https://www.fixmastermobiles.com/services/camera-speaker-repair"
        }
      ]
    }
  ]
},
};