// src/data/blogData.ts

export interface BlogSection {
  heading: string;
  body: string;
}

export interface SEOData {
  title: string;
  description: string;
  keywords: string;
  canonical?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  alt: string; // Alt text for accessibility and SEO
  date: string;
  readTime: string;
  sections: BlogSection[];
  seo: SEOData;
}

// Import your 6 genuine blogs from the blogs folder
import { waterDamageMonsoonBlog } from './blogs/water-damage-monsoon';
import { genuineVsAftermarketBlog } from './blogs/genuine-vs-aftermarket-screens';
import { doorstepRepairBlog } from './blogs/doorstep-phone-repair-hyderabad';
import { hyderabadHeatBatteriesBlog } from './blogs/hyderabad-heat-phone-batteries';
import { sameDayFailuresBlog } from './blogs/why-same-day-phone-repairs-fail';
import { iphoneScreenRepairBlog } from './blogs/iphone-screen-repair-banjara-hills';
import { hiddenCostOfCheapRepairBlog } from './blogs/hidden-cost-of-cheap-phone-repair';
import { dataSafetyBlog } from './blogs/how-we-keep-your-data-safe-during-phone-repair';
import { oneplusAndPixelBlog } from './blogs/oneplus-and-pixel-repairs-to-never-delay';
import { repairJourneyBlog } from './blogs/from-banjara-hills-to-your-doorstep-repair-journey';
import { screenWarrantyClaimsBlog } from './blogs/screen-replacement-warranty-claims-guide';
import { chargingPortBlog } from './blogs/charging-port-problems-rising-hyderabad';

// Export the master array containing only your 6 active blogs
export const blogData: BlogPost[] = [
  iphoneScreenRepairBlog,
  sameDayFailuresBlog,
  hyderabadHeatBatteriesBlog,
  doorstepRepairBlog,
  genuineVsAftermarketBlog,
  waterDamageMonsoonBlog,
  hiddenCostOfCheapRepairBlog,
  dataSafetyBlog,
  oneplusAndPixelBlog,
  repairJourneyBlog,
  screenWarrantyClaimsBlog,
  chargingPortBlog,
  
];