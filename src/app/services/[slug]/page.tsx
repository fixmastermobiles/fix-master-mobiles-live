import { services } from "@/data/services";
import { notFound } from "next/navigation";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import type { Metadata } from "next";
import { serviceSchemas } from "@/data/serviceSchemas";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

const SITE_URL = "https://www.fixmastermobiles.com";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found | FixMaster",
      description: "The requested service could not be found.",
    };
  }

  // Fallback to a dynamic canonical string if not explicitly defined in the data
  const canonicalUrl = `${SITE_URL}/services/${service.slug}`;

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: service.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: canonicalUrl,
      type: "website",
      images: [
        {
          url: service.image,
          alt: service.alt || service.title,
        },
      ],
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;

  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  // Get schema directly inside the page component
  const schema = serviceSchemas[slug as keyof typeof serviceSchemas];

  return (
    <>
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      )}

      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased selection:bg-purple-500 selection:text-white">
        {/* Global Navigation Header */}
        <Header />

        <div className="mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
          <Breadcrumb />
        </div>

        <main className="flex-grow">
          {/* Hero Banner Section */}
          <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 py-12 px-4 text-white sm:py-24 md:py-32 sm:px-6 lg:px-8">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl sm:h-96 sm:w-96" />

            <div className="relative mx-auto max-w-7xl">
              <div className="max-w-4xl text-center md:text-left">
                <span className="inline-flex items-center rounded-full bg-purple-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-purple-300 ring-1 ring-inset ring-purple-500/30">
                  Certified Technical Expertise
                </span>
                <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                  {service.title}
                </h1>
                <p className="mt-4 text-sm font-normal leading-relaxed text-slate-300 sm:mt-6 sm:text-lg md:text-xl">
                  {service.content.intro}
                </p>
              </div>
            </div>
          </section>

          {/* Content Body Container */}
          <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
            {/* Hero Showcase Image Cover */}
            <div className="relative -mt-6 overflow-hidden rounded-xl border border-slate-200/60 bg-white p-1 shadow-md sm:-mt-16 md:-mt-20 sm:rounded-2xl sm:p-1.5 sm:shadow-xl lg:p-2.5">
              <div className="overflow-hidden rounded-lg sm:rounded-xl bg-slate-100">
                <Image
                  src={service.image}
                  alt={service.alt || service.title}
                  width={1400}
                  height={800}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.015] sm:aspect-[16/9] md:aspect-[21/9]"
                  priority
                />
              </div>
            </div>

            {/* Feature Grid Split Columns */}
            <div className="mt-12 grid gap-10 lg:mt-24 lg:grid-cols-2 lg:gap-16 xl:gap-24">
              {/* Value Propositions / Benefits Grid Panel */}
              <div className="flex flex-col">
                <div className="relative pl-3 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:rounded-full before:bg-purple-600 sm:pl-4">
                  <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
                    Why Choose This Service?
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 sm:text-base">
                    Expect unmatched precision and modern standards at every turn.
                  </p>
                </div>

                <ul className="mt-6 space-y-3 sm:mt-10 sm:space-y-4">
                  {service.content.benefits.map((item) => (
                    <li
                      key={item}
                      className="group flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-sm transition-all duration-300 hover:border-purple-200 hover:shadow-md sm:gap-4 sm:p-5"
                    >
                      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-50 text-purple-600 transition-all duration-300 group-hover:bg-purple-600 group-hover:text-white sm:h-6 sm:w-6">
                        <span className="text-[10px] font-bold sm:text-sm">✓</span>
                      </div>
                      <span className="text-xs font-medium text-slate-600 transition-colors group-hover:text-slate-900 sm:text-base">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Service & Process Pipeline Panel */}
              <div className="flex flex-col">
                <div className="relative pl-3 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:rounded-full before:bg-slate-800 sm:pl-4">
                  <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
                    Our Repair Process
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 sm:text-base">
                    A transparent journey charting how we restore excellence step-by-step.
                  </p>
                </div>

                <ul className="mt-6 space-y-3 sm:mt-10 sm:space-y-4">
                  {service.content.process.map((step, index) => (
                    <li
                      key={step}
                      className="flex gap-3 rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-sm transition-all duration-300 hover:border-slate-300 hover:shadow-md sm:gap-4 sm:p-5"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-slate-900 font-mono text-xs font-bold text-white shadow-sm sm:h-10 sm:w-10 sm:rounded-lg sm:text-sm">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      <div className="flex flex-col justify-center">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-purple-600 sm:text-xs">
                          Step {index + 1}
                        </span>
                        <p className="mt-0.5 text-xs font-medium text-slate-600 leading-relaxed sm:mt-1 sm:text-base sm:text-slate-700">
                          {step}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </main>

        {/* Global Site Footer */}
        <Footer />
      </div>
    </>
  );
}