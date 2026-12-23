"use client";

import {
  Mail,
  MapPin,
  Phone,
  CheckCircle2,
} from "lucide-react";

import { useState } from "react";

const contactInfo = [
  {
    title: "Phone Support",
    value: "+91 8686509563",
    href: "tel:+918686509563",
    icon: Phone,
    iconStyle: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "Email Address",
    value: "info@fixmastermobiles.com",
    href: "mailto:info@fixmastermobiles.com",
    icon: Mail,
    iconStyle: "bg-violet-100 text-violet-700",
  },
  {
    title: "Service Location",
    value: "Shop #12, 12-2-825/3/A&B, MAWIN MY HOME, Near Pillar 17 & Jaya Bhushan Hospital, M.S. College Road, Mehdipatnam, Hyderabad - 500 028, Telangana.",
    href: "https://maps.app.goo.gl/uQ9PqLR1vaVnuFzp9",
    icon: MapPin,
    iconStyle: "bg-sky-100 text-sky-700",
    external: true,
  },
];

const inputClass =
  "w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[16px] text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100";

const ContactUs = () => {
  const [showSuccess, setShowSuccess] =
    useState(false);
  const [submissionError, setSubmissionError] =
    useState("");
  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [formData, setFormData] =
    useState({
      fullName: "",
      phoneNumber: "",
      email: "",
      brand: "",
      model: "",
      issue: "",
    });

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setSubmissionError("");
    setIsSubmitting(true);
    const startedAt = Date.now();

    try {
      const response = await fetch(
        "/api/contact-booking",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        setSubmissionError(
          data.message || "We couldn't submit your request. Please try again."
        );
        return;
      }

      const remainingDelay = 1000 - (Date.now() - startedAt);
      if (remainingDelay > 0) {
        await new Promise((resolve) => setTimeout(resolve, remainingDelay));
      }

      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);

        setFormData({
          fullName: "",
          phoneNumber: "",
          email: "",
          brand: "",
          model: "",
          issue: "",
        });
      }, 3500);
    } catch (error) {
      console.error(error);
      setSubmissionError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* SUCCESS POPUP */}
      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-md px-4">

          <div className="w-full max-w-sm sm:max-w-md rounded-[24px] sm:rounded-[32px] bg-white p-5 sm:p-8 text-center shadow-2xl">

            <div className="mx-auto flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2
                size={40}
                className="text-green-600"
              />
            </div>

            <h2 className="mt-5 text-2xl font-bold text-black sm:text-3xl">
              Request Submitted
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-[15px] sm:leading-7">
              Your repair request has been
              submitted successfully.
              Confirmation email will be sent
              shortly.
            </p>

            <button
              onClick={() =>
                setShowSuccess(false)
              }
              className="mt-6 h-12 w-full rounded-2xl bg-gradient-to-r from-purple-600 to-violet-500 text-sm font-semibold text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <section
        className="scroll-mt-24 overflow-hidden bg-gradient-to-br from-violet-50 via-slate-50 to-indigo-50 py-10 sm:py-14 lg:py-20"
        id="contact-us"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-stretch lg:gap-12 lg:px-8">

          {/* LEFT SIDE WRAPPER (Intro Copy & Contact Cards) */}
          <div className="flex w-full flex-col justify-between gap-8 lg:max-w-[480px]">

            {/* SEQUENCE 1: INTRO CONTENT (Top on mobile) */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-violet-800 shadow-sm sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-violet-600 ring-4 ring-violet-100" />
                Get In Touch
              </span>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[2.8rem]">
                Professional Mobile Repair Services{" "}
                <span className="text-violet-700">You Can Trust</span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-slate-600 sm:text-base">
                At FixMaster Mobiles, we provide
                fast, reliable, and affordable
                smartphone repair solutions.
              </p>
            </div>

            {/* SEQUENCE 3: CONTACT DETAILS (Bottom on mobile via lg:flex block rendering) */}
            <div className="hidden grid-cols-1 gap-4 sm:grid-cols-2 lg:grid lg:grid-cols-1">
              {contactInfo.map(
                ({
                  title,
                  value,
                  href,
                  icon: Icon,
                  iconStyle,
                  external,
                }) => (
                  <a
                    key={title}
                    href={href}
                    target={
                      external
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      external
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex min-h-[88px] items-center gap-4 rounded-2xl border border-white bg-white/90 p-4 shadow-[0_8px_24px_rgba(30,27,75,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_14px_32px_rgba(91,33,182,0.12)]"
                  >
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconStyle}`}>
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                        {title}
                      </p>

                      <p className="mt-1 break-words text-sm font-semibold leading-5 text-slate-900">
                        {value}
                      </p>
                    </div>
                  </a>
                )
              )}
            </div>
          </div>

          {/* SEQUENCE 2: BOOKING FORM (Middle on mobile) */}
          <div className="w-full rounded-[24px] border border-white/80 bg-white p-4 shadow-[0_24px_70px_rgba(49,31,91,0.12)] sm:rounded-[30px] sm:p-6 md:p-8 lg:flex-1">

            <div className="mb-6 rounded-2xl bg-gradient-to-r from-violet-900 via-violet-800 to-indigo-800 p-5 text-white sm:p-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-200">
                We’re here to help
              </span>
              <h2 className="mt-2 text-xl font-bold sm:text-2xl">
                Book a Repair Appointment
              </h2>

              <p className="mt-2 text-sm leading-6 text-violet-100">
                Fill out the form below and our
                support team will contact you
                shortly.
              </p>
            </div>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* ROW */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">

                <input
                  type="text"
                  placeholder="Full Name"
                  className={inputClass}
                  required
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      fullName:
                        e.target.value,
                    })
                  }
                />

                <input
                  type="tel"
                  placeholder="9876543210"
                  className={inputClass}
                  required
                  value={formData.phoneNumber}
                  onChange={(e) => {
                    const value =
                      e.target.value.replace(
                        /\D/g,
                        ""
                      );

                    if (
                      value.length <= 10
                    ) {
                      setFormData({
                        ...formData,
                        phoneNumber:
                          value,
                      });
                    }
                  }}
                  maxLength={10}
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                />
              </div>

              {/* EMAIL */}
              <input
                type="email"
                placeholder="Email Address"
                className={inputClass}
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email:
                      e.target.value,
                  })
                }
              />

              {/* ROW */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">

                <input
                  type="text"
                  placeholder="Device Brand"
                  className={inputClass}
                  value={formData.brand}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      brand:
                        e.target.value,
                    })
                  }
                />

                <input
                  type="text"
                  placeholder="Device Model"
                  className={inputClass}
                  value={formData.model}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      model:
                        e.target.value,
                    })
                  }
                />
              </div>

              {/* ISSUE */}
              <textarea
                rows={4}
                placeholder="Describe the issue..."
                className={`${inputClass} resize-none`}
                value={formData.issue}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    issue:
                      e.target.value,
                  })
                }
              />

              {submissionError && (
                <p role="alert" className="text-sm font-medium text-red-700">
                  {submissionError}
                </p>
              )}

              {/* BUTTON */}
              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-800 to-violet-600 px-6 text-sm font-bold text-white shadow-lg shadow-violet-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-200 sm:h-14 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-300 disabled:cursor-wait disabled:opacity-80"
              >
                {isSubmitting && (
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent"
                  />
                )}
                {isSubmitting ? "Submitting request..." : "Submit Repair Request"}
              </button>
            </form>
          </div>

          {/* SEQUENCE 3 (Mobile Duplicate Block): Rendered only on mobile screens underneath the form */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
            {contactInfo.map(
              ({
                title,
                value,
                href,
                icon: Icon,
                iconStyle,
                external,
              }) => (
                <a
                  key={title}
                  href={href}
                  target={
                    external
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    external
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex min-h-[88px] items-center gap-4 rounded-2xl border border-white bg-white/90 p-4 shadow-[0_8px_24px_rgba(30,27,75,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_14px_32px_rgba(91,33,182,0.12)]"
                >
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconStyle}`}>
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                      {title}
                    </p>

                    <p className="mt-1 break-words text-sm font-semibold leading-5 text-slate-900">
                      {value}
                    </p>
                  </div>
                </a>
              )
            )}
          </div>

        </div>
      </section>
    </>
  );
};

export default ContactUs;