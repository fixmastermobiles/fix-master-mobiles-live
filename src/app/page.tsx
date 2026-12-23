import Blog from "@/components/BlogHomeSection";
import BrandsMarquee from "@/components/BrandsMarquee";
import Brand from "@/components/brand/Brand";
import ContactUs from "@/components/ContactUs";
import Coverage from "@/components/Coverage";
import Disclaimer from "@/components/Disclaimer";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhatsappButton from "@/components/WhatsappButton";
import WhyChooseFixMaster from "@/components/WhyChooseFixMaster";
import GoogleReviewInvite from "@/components/GoogleReviewInvite";

import { homepageSchema } from "@/data/homepageSchema";
import { homepageFaqSchema } from "@/data/homepageFaqSchema";

export default function Home() {
  return (
    <>
      {/* Homepage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homepageSchema),
        }}
      />

      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homepageFaqSchema),
        }}
      />

      <Header />

      <div>
        <main>
          <Hero />
          <BrandsMarquee />
          <Brand />
          <Services />
          <WhyChooseFixMaster />
          <GoogleReviewInvite />
          <Coverage />
          <Faq />
          <Blog />
          <ContactUs />
          <Disclaimer />
        </main>

        <Footer />
      </div>
      <WhatsappButton />
    </>
  );
}