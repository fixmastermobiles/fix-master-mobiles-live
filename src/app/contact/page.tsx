import Breadcrumb from "@/components/Breadcrumb";
import ContactUs from "@/components/ContactUs";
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
        <h1 className="sr-only">Contact FixMaster</h1>
        <ContactUs />
      </main>
      <Footer />
      <WhatsappButton />
    </>
  );
}
