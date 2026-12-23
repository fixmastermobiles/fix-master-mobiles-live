"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";

const slides = [
  {
    name: "Smartphones",
    eyebrow: "Smartphone repairs, made simple",
    title: "Your phone,",
    accent: "back to its best.",
    description:
      "From cracked screens to battery issues, get expert smartphone repairs with genuine parts and convenient doorstep support.",
    image: "/hero-images/smartphone.png",
    alt: "Smartphone ready for expert repair",
  },
  {
    name: "iPads",
    eyebrow: "Reliable iPad repairs",
    title: "A better fix for",
    accent: "your iPad.",
    description:
      "Bring your iPad back to life with careful repairs, quality parts and service from trusted technicians in Hyderabad.",
    image: "/hero-images/ipad.png",
    alt: "iPad ready for professional repair",
  },
  {
    name: "Watches",
    eyebrow: "Specialist smartwatch care",
    title: "Keep every",
    accent: "moment moving.",
    description:
      "Get dependable smartwatch repairs for the devices you wear every day, backed by expert care and a 6-month warranty.",
    image: "/hero-images/watches.png",
    alt: "Smartwatch ready for professional repair",
  },
];

const benefits = [
  {
    icon: Clock3,
    label: "Same-day service",
    color: "text-sky-700",
    background: "bg-sky-100",
  },
  {
    icon: ShieldCheck,
    label: "6-month warranty",
    color: "text-emerald-700",
    background: "bg-emerald-100",
  },
  {
    icon: Star,
    label: "5/5 customer rating",
    color: "text-amber-600",
    background: "bg-amber-100",
  },
];

function SlidePagination({
  activeSlide,
  onSelect,
  className,
}: {
  activeSlide: number;
  onSelect: (index: number) => void;
  className: string;
}) {
  return (
    <nav
      aria-label="Choose a repair service"
      className={`flex justify-center border-t border-violet-200/80 pt-2 ${className}`}
    >
      <div className="flex items-center gap-2" role="group">
        {slides.map((slide, index) => {
          const isActive = index === activeSlide;
          return (
            <button
              key={slide.name}
              type="button"
              aria-label={`Show ${slide.name} slide`}
              aria-current={isActive ? "true" : undefined}
              onClick={() => onSelect(index)}
              className="flex h-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-7 bg-violet-700"
                    : "w-1.5 bg-violet-300 hover:bg-violet-500"
                }`}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = slides[activeSlide];

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % slides.length);
    }, 4000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section
      aria-label="FixMaster repair services"
      aria-roledescription="carousel"
      className="relative overflow-hidden bg-[#efecf7]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_48%,rgba(167,139,250,0.3),transparent_42%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-x-12 gap-y-2 px-4 py-4 sm:px-6 sm:py-7 lg:grid-cols-2 lg:gap-y-4 lg:px-8 lg:py-8">
        <div
          key={slide.name}
          className="relative z-10 max-w-xl self-center"
          role="group"
          aria-roledescription="slide"
          aria-label={`${activeSlide + 1} of ${slides.length}: ${slide.name}`}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-700 via-purple-600 to-fuchsia-600 px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm sm:text-sm">
            <BadgeCheck className="h-4 w-4 fill-white text-violet-700" />
            Trusted repair experts in Hyderabad
          </div>

          <p className="mt-3 h-5 text-xs font-semibold tracking-wide text-violet-700 sm:mt-5 sm:text-sm">
            {slide.eyebrow}
          </p>
          <h1 className="mt-1 h-[4.1rem] text-[1.9rem] font-extrabold leading-[1.08] tracking-[-0.045em] text-gray-950 sm:h-[5rem] sm:text-4xl lg:h-[7.8rem] lg:text-[3.6rem]">
            <span className="block">{slide.title}</span>
            <span className="block bg-gradient-to-r from-violet-600 to-purple-700 bg-clip-text text-transparent">
              {slide.accent}
            </span>
          </h1>
          <p className="mt-2 h-[3.75rem] max-w-lg overflow-hidden text-[13px] leading-5 text-gray-600 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:3] sm:mt-4 sm:h-[4.5rem] sm:text-sm sm:leading-6">
            {slide.description}
          </p>

          <div className="relative -mx-2 mt-1 flex h-[150px] items-end justify-center sm:h-[190px] lg:hidden">
            <div className="absolute h-[75%] w-[75%] rounded-full bg-violet-300/60 blur-3xl" />
            <div className="absolute inset-x-[10%] inset-y-[8%] rounded-[2rem] border border-white/50 bg-gradient-to-br from-[#d6c9e8] via-[#dcd5e8] to-[#c9bddc]" />
            <Image
              key={`mobile-${slide.image}`}
              src={slide.image}
              alt={slide.alt}
              width={900}
              height={700}
              priority={activeSlide === 0}
              sizes="(max-width: 640px) 100vw, 600px"
              className="relative z-10 h-full w-full object-contain object-bottom drop-shadow-[0_16px_28px_rgba(52,36,92,0.16)]"
            />
          </div>

          <SlidePagination
            activeSlide={activeSlide}
            onSelect={setActiveSlide}
            className="mt-0 lg:hidden"
          />

          <div className="mt-3 flex flex-col gap-3 sm:mt-5 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(16,185,129,0.22)] transition hover:bg-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              Book your repair
              <ArrowRight className="ml-2 h-4 w-4 motion-safe:animate-[hero-arrow-nudge_2s_ease-in-out_infinite]" />
            </Link>
            <a
              href="tel:+918686509563"
              className="hidden min-h-12 items-center justify-center rounded-xl border border-violet-200 bg-white/80 px-6 py-3 text-sm font-semibold text-gray-800 transition hover:border-violet-300 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 sm:inline-flex"
            >
              <Phone className="mr-2 h-4 w-4 text-violet-600" />
              Call now
            </a>
          </div>

          <ul className="mt-3 flex flex-nowrap items-center justify-center gap-x-1 whitespace-nowrap text-[10px] font-semibold text-gray-950 min-[360px]:text-[11px] sm:mt-5 sm:gap-x-6 sm:text-xs">
            {benefits.map(({ icon: Icon, label, color, background }) => (
              <li key={label} className="inline-flex items-center gap-0.5">
                <span
                  className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full ${background}`}
                >
                  <Icon className={`h-2.5 w-2.5 ${color}`} />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative hidden h-[430px] items-end justify-center lg:flex">
          <div className="absolute h-[75%] w-[75%] rounded-full bg-violet-300/60 blur-3xl" />
          <div className="absolute inset-x-[10%] inset-y-[8%] rounded-[2rem] border border-white/50 bg-gradient-to-br from-[#d6c9e8] via-[#dcd5e8] to-[#c9bddc]" />
          <Image
            key={slide.image}
            src={slide.image}
            alt={slide.alt}
            width={900}
            height={700}
            priority={activeSlide === 0}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
            className="relative z-10 h-full w-full object-contain object-bottom drop-shadow-[0_20px_35px_rgba(52,36,92,0.16)]"
          />
        </div>

        <SlidePagination
          activeSlide={activeSlide}
          onSelect={setActiveSlide}
          className="hidden lg:col-span-2 lg:flex lg:pt-3"
        />
      </div>
    </section>
  );
}
