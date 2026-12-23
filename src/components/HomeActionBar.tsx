"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BatteryCharging,
  Camera,
  MapPin,
  Phone,
  Plug,
  Smartphone,
  X,
  Droplets,
  Cpu,
} from "lucide-react";
import { services } from "@/data/services";

const serviceIcons = [
  Smartphone,
  BatteryCharging,
  Plug,
  Droplets,
  Cpu,
  Camera,
];

const locationUrl = "https://maps.app.goo.gl/uQ9PqLR1vaVnuFzp9";

export default function HomeActionBar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!servicesOpen) return;

    const servicesButton = servicesButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setServicesOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      servicesButton?.focus();
    };
  }, [servicesOpen]);

  return (
    <>
      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#30203f] px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(20,12,30,0.24)] lg:hidden"
      >
        <div className="mx-auto grid max-w-sm grid-cols-3">
          <a
            href="tel:+918686509563"
            className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Phone className="h-5 w-5" />
            <span className="text-[11px] font-semibold">Call</span>
          </a>
          <button
            ref={servicesButtonRef}
            type="button"
            aria-haspopup="dialog"
            aria-expanded={servicesOpen}
            onClick={() => setServicesOpen(true)}
            className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Smartphone className="h-5 w-5" />
            <span className="text-[11px] font-semibold">Services</span>
          </button>
          <a
            href={locationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <MapPin className="h-5 w-5" />
            <span className="text-[11px] font-semibold">Location</span>
          </a>
        </div>
      </nav>

      {servicesOpen && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-5">
          <button
            type="button"
            aria-label="Close services"
            onClick={() => setServicesOpen(false)}
            className="absolute inset-0 bg-slate-950/45 backdrop-blur-sm"
          />
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-services-title"
            className="relative max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-t-[1.75rem] bg-white p-5 shadow-2xl sm:rounded-[1.75rem] sm:p-7"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-600">
                  FixMaster services
                </p>
                <h2
                  id="quick-services-title"
                  className="mt-1 text-2xl font-bold tracking-tight text-gray-950"
                >
                  What can we fix?
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Choose a service to see details and book a repair.
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close services"
                onClick={() => setServicesOpen(false)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-violet-100 hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-violet-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="grid gap-2 sm:grid-cols-2">
              {services.map((service, index) => {
                const Icon = serviceIcons[index];
                return (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      onClick={() => setServicesOpen(false)}
                      className="group flex min-h-[72px] items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50/70 p-3.5 transition hover:border-violet-200 hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-violet-700"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700 transition group-hover:bg-violet-600 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-gray-900">
                          {service.title}
                        </span>
                        <span className="mt-0.5 block text-xs text-gray-500">
                          Explore repair details
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-400 transition group-hover:text-violet-700" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/services"
              onClick={() => setServicesOpen(false)}
              className="mt-4 flex min-h-11 items-center justify-center rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white transition hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
            >
              View all services
            </Link>
          </section>
        </div>
      )}
    </>
  );
}
