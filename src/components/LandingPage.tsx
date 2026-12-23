import Image from "next/image";
import Link from "next/link";
import WhatsappButton from "@/components/WhatsappButton";
import {
  Check,
  MapPin,
  MessageCircle,
  Phone,
  PlugZap,
  Settings,
  Smartphone,
  Star,
  Tablet,
  Watch,
  Zap,
} from "lucide-react";

const campaignImages = {
  hero: "/campaing-images/c-hero-image.png",
  hardware: "/campaing-images/c-hardware.png",
  crackedScreen: "/campaing-images/c-cracked-screen.png",
  battery: "/campaing-images/c-battery.png",
};

const services = [
  {
    title: "Mobile Screen & Battery",
    detail: "Screen | Battery | All Models",
    image: "/services/screen-replacement.jpeg",
    color: "from-violet-600 to-fuchsia-500",
  },
  {
    title: "Tablet Service",
    detail: "Display | Battery | Performance",
    image: campaignImages.hardware,
    color: "from-blue-600 to-teal-500",
  },
  {
    title: "Smart Watch Service",
    detail: "Screen | Battery | Software",
    image: "/hero-images/watches.png",
    color: "from-pink-600 to-violet-500",
  },
  {
    title: "Charging Issues",
    detail: "Charging Port | Battery Problems",
    image: "/services/charging-issues.jpeg",
    color: "from-orange-500 to-rose-500",
  },
  {
    title: "Software & Hardware Solutions",
    detail: "Diagnostics | Fixes | Optimization",
    image: "/services/software-issues.jpeg",
    color: "from-teal-600 to-emerald-500",
  },
];

const serviceAreas = [
  { name: "Mehdipatnam", pin: "500028", color: "from-violet-600 to-pink-500" },
  { name: "Tolichowki", pin: "500008", color: "from-blue-600 to-teal-500" },
  { name: "Banjara Hills", pin: "500034", color: "from-orange-500 to-pink-500" },
];

const serviceHighlights = [
  { label: "Mobile Screen & Battery", Icon: Smartphone },
  { label: "Tablet Service", Icon: Tablet },
  { label: "Smart Watch Service", Icon: Watch },
  { label: "Charging Issues", Icon: PlugZap },
  { label: "Software & Hardware Solutions", Icon: Settings },
  { label: "Fast Service", Icon: Zap },
];

const pinCodes = [
  "500001", "500002", "500003", "500004", "500005", "500006", "500007",
  "500008", "500012", "500013", "500015", "500016", "500017", "500018",
  "500020", "500022", "500023", "500024", "500025", "500026", "500027",
  "500028", "500029", "500030", "500031", "500033", "500034", "500035",
  "500036", "500038", "500039", "500040", "500041", "500044", "500045",
  "500048", "500051", "500052", "500053", "500057", "500058", "500059",
  "500060", "500061", "500062", "500063", "500064", "500065", "500066",
  "500067", "500068", "500069", "500070", "500071", "500073", "500074",
  "500076", "500077", "500079", "500080", "500081", "500082", "500085",
  "500095", "501101", "501201", "501301",
];

const reviews = [
  {
    name: "Mohdsameer Ahmed",
    initial: "M",
    date: "Oct 2026",
    text: "Good service better price service on time. Technician Sameer well done.",
    color: "from-orange-500 to-pink-500",
  },
  {
    name: "Saniya Firdouse",
    initial: "S",
    date: "Oct 2026",
    text: "The overall experience was good, and the staff were helpful throughout the process. They handled the phone carefully. The service was satisfactory.",
    color: "from-pink-500 to-violet-600",
  },
  {
    name: "Anand Nandu",
    initial: "A",
    date: "Sep 2026",
    text: "Excellent work and polite response to price are also affordable thank a lot Sami bhai",
    color: "from-blue-600 to-teal-500",
  },
  {
    name: "Shaik Haji",
    initial: "S",
    date: "Jul 2026",
    text: "The technician arrived on time, replaced the display professionally, and the display quality feels just like the original. The entire process was smooth, quick, and hassle-free. Highly recommended.",
    color: "from-violet-600 to-blue-600",
  },
  {
    name: "Vemula Rajkumar",
    initial: "V",
    date: "Nov 2026",
    text: "They came to my location and changed the battery within two hours. Good service and nice gesture, thank you.",
    color: "from-teal-600 to-emerald-500",
  },
];

const policyLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/warranty", label: "Warranty & Refund" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-amber-50 text-slate-900">
      <div className="bg-purple-950 px-4 py-2 text-xs text-purple-100 sm:text-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-x-6 gap-y-1">
          <span>book.fixmastermobiles.com | +91 86865 09563</span>
          <span>Mehdipatnam, Hyderabad – 500 028, Telangana, India</span>
        </div>
      </div>

      <nav className="sticky top-0 z-20 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" aria-label="FixMaster Mobiles home">
            <Image
              src="/logo.png"
              alt="FixMaster Mobiles"
              width={250}
              height={64}
              priority
              className="h-14 w-auto object-contain sm:h-16"
            />
          </Link>
          <a
            href="tel:+918686509563"
            className="inline-flex items-center gap-2 rounded-full bg-purple-800 px-5 py-3 text-xs font-bold tracking-wide text-white transition hover:bg-purple-900 sm:text-sm"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
            CALL: +91 86865 09563
          </a>
        </div>
      </nav>

      <main>
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-purple-950 via-violet-900 to-fuchsia-900 text-white">
          <div className="pointer-events-none absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-fuchsia-400/15 blur-3xl" />
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:min-h-[620px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8 lg:py-24">
            <div className="page-motion-fade-up order-2 relative z-10 mx-auto w-full max-w-2xl text-center lg:order-1 lg:mx-0 lg:text-left">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-amber-300 sm:text-sm">
                Doorstep mobile care
              </p>
              <h1 className="text-[2.5rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-[4.25rem]">
                Mobile Home Services
                <span className="mt-2 block text-amber-300">Hyderabad</span>
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-purple-100 sm:mt-6 sm:text-base sm:leading-8 lg:mx-0 lg:text-lg">
                FixMaster Mobiles provides expert mobile service at your
                doorstep. Our trained technicians offer transparent service,
                quality replacement parts explained before service, and
                same-day home visits in Hyderabad.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-medium text-purple-50 sm:text-sm lg:justify-start">
                <span className="inline-flex items-center gap-1.5">
                  <Check aria-hidden="true" className="h-4 w-4 text-emerald-300" />
                  No Hidden Charges
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check aria-hidden="true" className="h-4 w-4 text-emerald-300" />
                  Home Visit Starts from Rs.99*/- Only
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check aria-hidden="true" className="h-4 w-4 text-emerald-300" />
                  Quality Service at Your Doorstep
                </span>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                <a
                  href="tel:+918686509563"
                  className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600 sm:px-6 sm:py-3.5 sm:text-base"
                >
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  Call Now: 86865 09563
                </a>
                <a
                  href="https://wa.me/918686509563"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-600 sm:px-6 sm:py-3.5 sm:text-base"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
            <div className="page-motion-float order-1 relative mx-auto w-full max-w-xl lg:order-2 lg:max-w-none">
              <div className="absolute inset-8 rounded-full bg-fuchsia-400/20 blur-3xl" />
              <Image
                src={campaignImages.hero}
                alt="Phones, tablets and watches supported by FixMaster"
                width={760}
                height={560}
                priority
                className="relative mx-auto h-[250px] w-full object-contain sm:h-[340px] lg:h-[460px]"
              />
            </div>
          </div>
        </section>

        <section className="px-4 py-8 sm:px-6 lg:px-8">
          <div className="page-motion-fade-up mx-auto flex max-w-7xl flex-col gap-4 rounded-2xl border border-purple-100 bg-purple-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="text-sm font-semibold text-purple-700">
                Quick Call Back for Service
              </p>
              <h2 className="mt-1 text-2xl font-bold text-purple-950">
                Get Doorstep Service
              </h2>
            </div>
            <a
              href="tel:+918686509563"
              className="inline-flex w-fit items-center justify-center rounded-full bg-purple-800 px-6 py-3 font-bold text-white transition hover:bg-purple-900"
            >
              Request a Call Back
            </a>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
            <div className="grid grid-cols-2 gap-4">
              <Image
                src={campaignImages.hardware}
                alt="Mobile devices serviced by FixMaster"
                width={420}
                height={360}
                className="h-64 w-full rounded-3xl bg-purple-50 object-contain p-5"
              />
              <Image
                src="/services/battery-replacement.jpeg"
                alt="Careful mobile hardware service"
                width={420}
                height={360}
                className="mt-8 h-64 w-full rounded-3xl object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-700">
                About
              </p>
              <h2 className="mt-2 text-3xl font-bold text-purple-950 sm:text-4xl">
                FixMaster Mobiles
              </h2>
              <p className="mt-5 leading-7 text-slate-600">
                FixMaster Mobiles is a trusted mobile home service provider
                based in Mehdipatnam, Hyderabad. We offer easy, safe, and
                professional mobile solutions for individuals, households, and
                small businesses.
              </p>
              <p className="mt-5 font-semibold text-slate-900">Our focus is on:</p>
              <ul className="mt-3 grid gap-2 text-slate-600 sm:grid-cols-2">
                {[
                  "Honest diagnosis",
                  "Clear pricing",
                  "Trained technicians",
                  "Quality work",
                  "Customer satisfaction",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check aria-hidden="true" className="h-4 w-4 text-emerald-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="#services"
                className="mt-7 inline-flex rounded-full bg-purple-800 px-6 py-3 font-bold text-white transition hover:bg-purple-900"
              >
                Explore Services
              </a>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Request a Visit", "Call us or request a call back."],
              ["02", "Expert Diagnosis", "A trained expert checks your mobile."],
              ["03", "Clear Approval", "We explain the issue and charges first."],
              ["04", "Service & Warranty", "Get a service summary after your visit."],
            ].map(([step, title, description]) => (
              <div
                key={step}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <span className="text-sm font-extrabold text-purple-700">
                  STEP {step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div
          aria-hidden="true"
          className="overflow-hidden bg-purple-800 py-4 text-sm font-bold text-white"
        >
          <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-8 gap-y-3 px-4">
            {serviceHighlights.map(({ label, Icon }) => (
              <span key={label} className="inline-flex items-center gap-2">
                <Icon aria-hidden="true" className="h-4 w-4 text-amber-300" />
                {label}
              </span>
            ))}
          </div>
        </div>

        <section id="services" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-700">
              Our Services
            </p>
            <h2 className="mt-2 text-3xl font-bold text-purple-950 sm:text-4xl">
              Mobile Care, Done Right
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className={`bg-gradient-to-br ${service.color} p-4`}>
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={520}
                      height={320}
                      className="h-48 w-full rounded-2xl bg-white/90 object-contain p-3"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-purple-950">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {service.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-br from-purple-950 via-purple-900 to-indigo-950 px-4 py-16 text-white sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
                FixMaster Mobiles
              </p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                Why Choose Us
              </h2>
              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  "Professional Mobile Technicians",
                  "Home Visit Available",
                  "Transparent Service Process",
                  "Quality Replacement Parts",
                  "Affordable Pricing",
                  "6-Month Service Warranty",
                ].map((benefit) => (
                  <span
                    key={benefit}
                    className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium"
                  >
                    {benefit}
                  </span>
                ))}
              </div>
            </div>
            <Image
              src="/hero-images/smartphone.png"
              alt="Watch, phone and accessories"
              width={640}
              height={420}
              className="mx-auto max-h-80 w-full max-w-xl object-contain"
            />
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
            <article className="rounded-3xl bg-violet-50 p-7 sm:p-9">
              <h2 className="text-2xl font-bold text-purple-950">
                Doorstep Service
              </h2>
              <p className="mt-3 leading-7 text-slate-600">
                Our technicians visit your location, diagnose the issue, explain
                the problem, and fix the device on-site whenever possible.
              </p>
              <a
                href="tel:+918686509563"
                className="mt-6 inline-flex rounded-full bg-purple-800 px-5 py-3 font-bold text-white"
              >
                Call +91 86865 09563
              </a>
            </article>
            <article className="rounded-3xl bg-amber-50 p-7 sm:p-9">
              <h2 className="text-2xl font-bold text-purple-950">
                Pricing Policy
              </h2>
              <p className="mt-3 leading-7 text-slate-600">
                Home visit starts from <strong>Rs.99*/- only</strong>. Pricing
                depends on the issue, service time, and parts required. We
                explain charges before service begins. No hidden charges or
                forced add-ons; you only pay after the service is completed.
              </p>
              <a
                href="https://wa.me/918686509563"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex rounded-full bg-orange-500 px-5 py-3 font-bold text-white"
              >
                Ask for a Quote
              </a>
            </article>
          </div>
        </section>

        <section
          id="areas"
          className="scroll-mt-24 bg-slate-50 px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-700">
              Service Areas
            </p>
            <h2 className="mt-2 text-3xl font-bold text-purple-950 sm:text-4xl">
              Areas We Serve in Hyderabad
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              Same-day home visits across Hyderabad. Our main service areas and
              every PIN code we cover are below.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {serviceAreas.map((area, index) => (
                <article
                  key={area.name}
                  style={{ animationDelay: `${index * 100}ms` }}
                  className={`page-motion-fade-up rounded-3xl bg-gradient-to-br ${area.color} p-7 text-white shadow-lg`}
                >
                  <MapPin aria-hidden="true" className="h-8 w-8" />
                  <h3 className="mt-3 text-2xl font-bold">{area.name}</h3>
                  <p className="mt-1 font-bold tracking-wide">PIN {area.pin}</p>
                  <p className="mt-2 text-sm text-white/90">
                    Same-day home visit
                  </p>
                </article>
              ))}
            </div>
            <h3 className="mt-10 text-xl font-bold text-purple-950">
              All PIN codes we cover
            </h3>
            <div className="mt-4 flex flex-wrap gap-2" aria-label="PIN codes covered">
              {pinCodes.map((pin) => (
                <span
                  key={pin}
                  className="rounded-full bg-white px-4 py-2 text-sm font-bold text-purple-800 shadow-sm ring-1 ring-purple-100"
                >
                  {pin}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="font-semibold text-slate-700">
                Not sure if we reach your PIN code?
              </span>
              <a
                href="tel:+918686509563"
                className="rounded-full bg-purple-800 px-5 py-3 font-bold text-white"
              >
                Call +91 86865 09563
              </a>
            </div>
          </div>
        </section>

        <section
          id="reviews"
          className="scroll-mt-24 overflow-hidden bg-gradient-to-br from-purple-950 via-violet-800 to-pink-800 px-4 py-16 text-white sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Reviews
            </p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              What Our Customers Say
            </h2>
            <p className="mt-2 text-purple-100">Real words from our customers.</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((review, index) => (
                <article
                  key={review.name}
                  style={{ animationDelay: `${index * 90}ms` }}
                  className="page-motion-fade-up rounded-3xl border-t-4 border-amber-300 bg-white p-6 text-purple-950 shadow-xl"
                >
                  <p
                    className="flex gap-1 text-amber-500"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        aria-hidden="true"
                        className="h-5 w-5 fill-current"
                      />
                    ))}
                  </p>
                  <p className="mt-4 min-h-24 leading-7 text-slate-700">
                    {review.text}
                  </p>
                  <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${review.color} font-bold text-white`}
                    >
                      {review.initial}
                    </span>
                    <span>
                      <strong className="block text-sm">{review.name}</strong>
                      <small className="text-slate-500">{review.date}</small>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-24 bg-purple-50 px-4 py-16 text-center sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-purple-950 sm:text-4xl">
              Book A Home Visit
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Just give us a call, confirm your appointment and our executive
              will be at your door the same day. Home visit starts from
              Rs.99*/- only.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href="tel:+918686509563"
                className="rounded-full bg-orange-500 px-6 py-3.5 font-bold text-white"
              >
                +91 86865 09563
              </a>
              <a
                href="https://wa.me/918686509563"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-emerald-600 px-6 py-3.5 font-bold text-white"
              >
                Chat With Us
              </a>
            </div>
            <p className="mt-5 text-sm font-medium text-slate-600">
              Open Monday – Sunday, 9:00 AM – 9:00 PM
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-purple-950 px-4 py-10 text-purple-100 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-lg font-bold text-white">FixMaster Mobiles</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-purple-100/80">
            Shop #12, 12-2-825/3/A&amp;B, MAWIN MY HOME, Near Pillar 17 &amp;
            Jaya Bhushan Hospital, M.S. College Road, Mehdipatnam, Hyderabad –
            500 028, Telangana.
          </p>
          <p className="mt-3 text-sm">
            +91 86865 09563 | book.fixmastermobiles.com
          </p>
          <p className="mt-1 text-sm">
            Open Monday – Sunday, 9:00 AM – 9:00 PM
          </p>
          <p className="mt-1 text-sm">GSTIN: 36IQYPS1369N2ZF</p>
          <nav aria-label="Legal pages" className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {policyLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="underline decoration-purple-300/50 underline-offset-4 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="mt-5 border-t border-white/10 pt-5 text-xs text-purple-100/70">
            *Terms apply. Final charges are explained before any service begins.
          </p>
          <p className="mt-3 text-center text-xs text-purple-100/50">
            Copyright © 2026 FixMaster Mobiles. All rights reserved.
          </p>
        </div>
      </footer>

      <WhatsappButton />
    </div>
  );
}
