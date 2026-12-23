import Breadcrumb from "@/components/Breadcrumb";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WhatsappButton from "@/components/WhatsappButton";
import WorkShowcase from "@/components/WorkShowcase";

export default function Page() {
  return (
    <>
      <Header />
      <div className="mx-auto w-full max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
        <Breadcrumb />
      </div>
      <WorkShowcase />
      <Footer />
      <div className="z-1"><WhatsappButton /></div>
    </>
  );
}
