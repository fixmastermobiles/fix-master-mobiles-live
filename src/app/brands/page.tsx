import Breadcrumb from "@/components/Breadcrumb";
import Brand from "@/components/brand/Brand";
import BrandContent from "@/components/BrandContent";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WhatsappButton from "@/components/WhatsappButton";

export default function Page() {
  return (
    <>
      <Header />
      <div className="mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <Breadcrumb />
      </div>
      <main>
        <h1 className="sr-only">Select Your Device</h1>
        <Brand />
        <BrandContent />
      </main>
      <Footer />
      <WhatsappButton />
    </>
  );
}
