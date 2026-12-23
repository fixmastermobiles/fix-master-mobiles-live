import Breadcrumb from "@/components/Breadcrumb";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Services from "@/components/Services";
import WhatsappButton from "@/components/WhatsappButton";

export default function Page() {
  return (
    <>
      <Header />
      <div className="mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <Breadcrumb />
      </div>
      <Services />
      <Footer />
      <WhatsappButton />
    </>
  );
}
