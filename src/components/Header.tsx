"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  MapPin,
  House,
  LayoutGrid,
  Star,
  BookOpen,
  MessageCircle,
  Smartphone,
  BatteryCharging,
  Camera,
  Cpu,
  Droplets,
  PlugZap,
  ArrowRight,
} from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa6";

/* =========================
   NAVIGATION ROUTES
========================= */
const navItems = [
  { name: "Brands", href: "/brands", icon: LayoutGrid },
  { name: "Reviews", href: "/reviews", icon: Star },
  { name: "Blog", href: "/blog", icon: BookOpen },
  { name: "Contact", href: "/contact", icon: MessageCircle },
];

const serviceItems = [
  {
    name: "Screen Replacement",
    href: "/services/screen-replacement",
    icon: Smartphone,
  },
  {
    name: "Battery Replacement",
    href: "/services/battery-replacement",
    icon: BatteryCharging,
  },
  {
    name: "Charging Issues",
    href: "/services/charging-issues",
    icon: PlugZap,
  },
  {
    name: "Water Damage Repair",
    href: "/services/water-damage-repair",
    icon: Droplets,
  },
  {
    name: "Software Issues Repair",
    href: "/services/software-issues-repair",
    icon: Cpu,
  },
  {
    name: "Camera & Speaker Repair",
    href: "/services/camera-speaker-repair",
    icon: Camera,
  },
];

/* =========================
   CTA REDIRECTS
========================= */
const CALL_PHONE_LINK = "tel:+918686509563"; 
const storeMapLink = "https://maps.app.goo.gl/uQ9PqLR1vaVnuFzp9";
const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61590140452178",
    icon: FaFacebookF,
    color: "#1877F2",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/fixmastermobiles/",
    icon: FaInstagram,
    color: "#E4405F",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCXPQ5ezC14E-6mwIZ0Xn04Q",
    icon: FaYoutube,
    color: "#FF0000",
  },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return <HeaderContent key={pathname} scrolled={scrolled} />;
}

function HeaderContent({ scrolled }: { scrolled: boolean }) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
          scrolled
            ? "border-b border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
            : ""
        }`}
      >
        <div className="bg-gradient-to-r from-violet-700 via-purple-600 to-fuchsia-600 text-white">
          <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <nav aria-label="Social media" className="flex items-center gap-1">
              {socialLinks.map(({ name, href, icon: Icon, color }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
                >
                  <Icon className="h-3.5 w-3.5" style={{ color }} />
                </a>
              ))}
            </nav>
            <a
              href={storeMapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-rose-400 p-[1.5px] shadow-sm transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-violet-800">
                <MapPin className="h-3.5 w-3.5 text-fuchsia-600" />
                Mehdipatnam
              </span>
            </a>
          </div>
        </div>

        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-24 lg:px-8">
          
          {/* LOGO REDIRECT TO / */}
          <Link href="/" aria-label="Homepage" className="shrink-0">
            <Image
              src="/logo.png"
              alt="FixMaster Mobiles home page logo"
              width={220}
              height={80}
              priority
              className="h-auto w-[145px] sm:w-[170px] md:w-[190px] lg:w-[220px] object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-10 lg:flex">
            <Link
              href="/"
              className="relative text-[15px] font-medium text-gray-800 transition hover:text-purple-600"
            >
              Home
            </Link>

            <Link
              href="/brands"
              className="relative text-[15px] font-medium text-gray-800 transition hover:text-purple-600"
            >
              Brands
            </Link>

            <div className="group relative">
              <button className="flex items-center gap-1 text-[15px] font-medium text-gray-800 transition hover:text-purple-600">
                Services
                <ChevronDown className="h-4 w-4" />
              </button>

              <div className="invisible absolute left-0 top-full z-50 mt-4 w-72 rounded-2xl border border-gray-100 bg-white p-2 opacity-0 shadow-xl transition-all duration-300 group-hover:visible group-hover:opacity-100">
                {serviceItems.map(({ name, href, icon: Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-purple-50 hover:text-purple-600"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-violet-700">
                      <Icon className="h-4 w-4" />
                    </span>
                    {name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/reviews"
              className="relative text-[15px] font-medium text-gray-800 transition hover:text-purple-600"
            >
              Reviews
            </Link>

            <Link
              href="/blog"
              className="relative text-[15px] font-medium text-gray-800 transition hover:text-purple-600"
            >
              Blog
            </Link>

            <Link
              href="/contact"
              className="relative text-[15px] font-medium text-gray-800 transition hover:text-purple-600"
            >
              Contact
            </Link>
          </nav>

          {/* DESKTOP CALL NOW BUTTON */}
          <div className="hidden lg:block">
            <a
              href={CALL_PHONE_LINK}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-purple-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            aria-label="Open Menu"
            onClick={() => setOpen(true)}
            className="animated-gradient-border flex h-11 w-11 items-center justify-center rounded-xl transition hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm transition lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {/* Mobile Sidebar */}
        <aside
          className={`absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col rounded-l-[2rem] bg-[#fcfaff] shadow-2xl transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Mobile Header */}
          <div className="relative overflow-hidden rounded-tl-[2rem] bg-gradient-to-br from-violet-800 via-purple-700 to-fuchsia-700 px-5 pb-5 pt-6 text-white">
            <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
            <div className="relative flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                aria-label="FixMaster home"
                className="rounded-xl bg-white px-3 py-1.5 shadow-sm"
              >
                <Image
                  src="/logo.png"
                  alt="FixMaster"
                  width={150}
                  height={50}
                  className="h-auto w-[118px]"
                />
              </Link>

              <button
                aria-label="Close Menu"
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative mt-5">
              <p className="text-lg font-bold tracking-tight">
                Let&apos;s get it fixed.
              </p>
              <p className="mt-1 text-xs text-white/75">
                Expert repairs, right here in Hyderabad.
              </p>
            </div>
          </div>

          {/* Mobile Navigation */}
          <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-4">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="group flex min-h-12 items-center gap-3 rounded-2xl border-b border-violet-100 px-3 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-violet-200 hover:bg-gradient-to-r hover:from-violet-50 hover:to-fuchsia-50 hover:text-violet-800"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-700 transition group-hover:bg-violet-600 group-hover:text-white">
                <House className="h-4 w-4" />
              </span>
              <span className="flex-1">Home</span>
              <ArrowRight className="h-4 w-4 text-gray-300 transition group-hover:translate-x-1 group-hover:text-violet-600" />
            </Link>

            <div
              className={`overflow-hidden rounded-2xl transition-colors ${
                servicesOpen
                  ? "border border-violet-200 bg-white shadow-sm"
                  : "border-b border-violet-100"
              }`}
            >
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
                aria-controls="mobile-services-list"
                className="group flex min-h-14 w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm font-semibold text-gray-700 transition hover:bg-gradient-to-r hover:from-violet-50 hover:to-fuchsia-50 hover:text-violet-800"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-700 transition group-hover:bg-violet-600 group-hover:text-white">
                  <Smartphone className="h-4 w-4" />
                </span>
                <span className="flex-1">Services</span>
                <ChevronDown
                  className={`h-4 w-4 text-violet-600 transition-transform ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                id="mobile-services-list"
                className={`grid gap-1 px-3 pb-3 pl-14 ${
                  servicesOpen ? "" : "hidden"
                }`}
              >
                {serviceItems.map(({ name, href, icon: Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => {
                      setOpen(false);
                      setServicesOpen(false);
                    }}
                    className="flex min-h-11 items-center gap-2 border-b border-violet-100 py-2 text-sm font-medium text-gray-600 transition last:border-b-0 hover:bg-violet-50 hover:text-violet-700"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                      <Icon className="h-4 w-4" />
                    </span>
                    {name}
                  </Link>
                ))}
              </div>
            </div>

            {navItems.map(({ name, href, icon: Icon }) => (
              <Link
                key={name}
                href={href}
                onClick={() => setOpen(false)}
                className="group flex min-h-12 items-center gap-3 rounded-2xl border-b border-violet-100 px-3 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-violet-200 hover:bg-gradient-to-r hover:from-violet-50 hover:to-fuchsia-50 hover:text-violet-800"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-700 transition group-hover:bg-violet-600 group-hover:text-white">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="flex-1">{name}</span>
                <ArrowRight className="h-4 w-4 text-gray-300 transition group-hover:translate-x-1 group-hover:text-violet-600" />
              </Link>
            ))}

            <div className="mt-3 rounded-2xl bg-gradient-to-br from-violet-100 via-purple-50 to-fuchsia-100 p-4">
              <p className="text-sm font-bold text-violet-950">
                Need a quick repair?
              </p>
              <p className="mt-1 text-xs leading-5 text-violet-800/75">
                Same-day service and a 6-month warranty.
              </p>
            </div>
          </nav>

          {/* MOBILE CALL NOW BUTTON */}
          <div className="border-t border-violet-100 bg-white/90 p-4">
            <a
              href={CALL_PHONE_LINK}
              onClick={() => setOpen(false)}
              className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-700 via-purple-600 to-fuchsia-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(124,58,237,0.28)] transition hover:shadow-lg"
            >
              <Phone className="h-4 w-4" />
              Call FixMaster
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}