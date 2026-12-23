// BookingModal.tsx

"use client";

import { X, CheckCircle2, CalendarCheck2 } from "lucide-react";
import { useState } from "react";

interface BookingModalProps {
  selectedBrand?: string;
  selectedModel?: string;

  formData: {
    customerName: string;
    mobileNumber: string;
    emailAddress: string;
  };

  setFormData: React.Dispatch<
    React.SetStateAction<{
      customerName: string;
      mobileNumber: string;
      emailAddress: string;
    }>
  >;

  onClose: () => void;
}

const BookingModal = ({
  selectedBrand = "",
  selectedModel = "",
  formData,
  setFormData,
  onClose,
}: BookingModalProps) => {
  const [showSuccess, setShowSuccess] =
    useState(false);
  const [submissionError, setSubmissionError] =
    useState("");
  const [isSubmitting, setIsSubmitting] =
    useState(false);

const handleSubmit = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();
  setSubmissionError("");
  setIsSubmitting(true);
  const startedAt = Date.now();

  try {
    const response = await fetch("/api/booking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
        selectedBrand,
        selectedModel,
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      setSubmissionError(
        data.message || "We couldn't submit your booking. Please try again."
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
      onClose();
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

          <div className="w-full max-w-sm sm:max-w-md rounded-[24px] sm:rounded-[32px] bg-white p-5 sm:p-8 text-center shadow-2xl animate-in fade-in zoom-in-95 duration-300">

            <div className="mx-auto flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2
                size={40}
                className="text-green-600"
              />
            </div>

            <h2 className="mt-5 text-2xl font-bold text-black sm:text-3xl">
              Booking Confirmed
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-[15px] sm:leading-7">
              Your booking request has been
              submitted successfully.
              Confirmation email will be sent
              shortly.
            </p>

            <button
              onClick={() => {
                setShowSuccess(false);
                onClose();
              }}
              className="mt-6 h-12 w-full rounded-2xl bg-gradient-to-r from-violet-800 to-purple-700 text-sm font-semibold text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* MODAL */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="instant-booking-title"
        className="fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-slate-950/60 p-2 backdrop-blur-sm sm:p-5"
      >

        <div className="flex min-h-full items-center justify-center">

          <div className="relative flex max-h-[calc(100dvh-1rem)] w-full max-w-lg flex-col overflow-hidden rounded-[24px] border border-violet-100 bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-300 sm:max-h-[calc(100dvh-2.5rem)]">

            <div className="relative shrink-0 overflow-hidden bg-gradient-to-br from-violet-800 via-purple-700 to-fuchsia-700 px-4 py-3 text-white sm:px-7 sm:py-6">
              <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
              <button
                type="button"
                aria-label="Close booking dialog"
                onClick={onClose}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X size={18} />
              </button>

              <div className="relative flex items-center gap-3 pr-10">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 sm:h-12 sm:w-12 sm:rounded-2xl">
                  <CalendarCheck2 className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">
                    Quick &amp; easy
                  </p>
                  <h2
                    id="instant-booking-title"
                    className="mt-1 text-xl font-bold tracking-tight sm:text-2xl"
                  >
                    Instant Booking
                  </h2>
                  <p className="mt-1 text-[11px] leading-4 text-white/85 sm:text-sm sm:leading-5">
                    Booking a {selectedBrand} repair for {selectedModel}. Share your details and our team will follow up.
                  </p>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex min-h-0 flex-1 flex-col"
            >
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 md:p-7">
              {/* BRAND + MODEL */}
              <div className="mb-4 grid grid-cols-2 gap-2 sm:mb-6 sm:gap-3">

                <div className="min-w-0 rounded-xl border border-violet-100 bg-violet-50/70 p-3 sm:rounded-2xl sm:p-4">
                  <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.15em] text-violet-700 sm:text-[10px] sm:tracking-[0.2em]">
                    Brand
                  </p>

                  <h3 className="truncate text-xs font-semibold text-black sm:text-base">
                    {selectedBrand}
                  </h3>
                </div>

                <div className="min-w-0 rounded-xl border border-violet-100 bg-violet-50/70 p-3 sm:rounded-2xl sm:p-4">
                  <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.15em] text-violet-700 sm:text-[10px] sm:tracking-[0.2em]">
                    Model
                  </p>

                  <h3 className="truncate text-xs font-semibold text-black sm:text-base">
                    {selectedModel}
                  </h3>
                </div>
              </div>

              <div className="space-y-4 sm:space-y-5">

                {/* NAME */}
                <div>
                  <label
                    htmlFor="booking-customer-name"
                    className="mb-2 block text-sm font-semibold text-gray-900"
                  >
                    Customer Name
                  </label>

                  <input
                    id="booking-customer-name"
                    type="text"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    value={
                      formData?.customerName ||
                      ""
                    }
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        customerName:
                          e.target.value,
                      })
                    }
                    className="h-12 w-full rounded-2xl border border-gray-300 px-4 text-[16px] text-gray-900 outline-none transition-all placeholder:text-gray-500 focus:border-violet-600 focus:ring-4 focus:ring-violet-100 sm:h-14"
                    required
                  />
                </div>

                {/* MOBILE */}
                <div>
                  <label
                    htmlFor="booking-mobile-number"
                    className="mb-2 block text-sm font-semibold text-gray-900"
                  >
                    Mobile Number
                  </label>

                  <div className="flex overflow-hidden rounded-2xl border border-gray-300 bg-white transition-all duration-300 focus-within:border-violet-600 focus-within:ring-4 focus-within:ring-violet-100">

                    <div className="flex h-12 items-center border-r border-gray-200 bg-violet-50 px-4 text-sm font-semibold text-violet-900 sm:h-14">
                      +91
                    </div>

                    <input
                      id="booking-mobile-number"
                      type="tel"
                      placeholder="9876543210"
                      autoComplete="tel-national"
                      value={
                        formData?.mobileNumber ||
                        ""
                      }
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
                            mobileNumber:
                              value,
                          });
                        }
                      }}
                      className="h-12 w-full px-4 text-[16px] text-gray-900 outline-none placeholder:text-gray-500 sm:h-14"
                      required
                      maxLength={10}
                      inputMode="numeric"
                      pattern="[0-9]{10}"
                      aria-describedby="booking-mobile-hint"
                    />
                  </div>

                  <p id="booking-mobile-hint" className="mt-2 text-xs text-gray-600">
                    Only 10 digits allowed
                  </p>
                </div>

                {/* EMAIL */}
                <div>
                  <label
                    htmlFor="booking-email-address"
                    className="mb-2 block text-sm font-semibold text-gray-900"
                  >
                    Email Address
                  </label>

                  <input
                    id="booking-email-address"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    value={
                      formData?.emailAddress ||
                      ""
                    }
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        emailAddress:
                          e.target.value,
                      })
                    }
                    className="h-12 w-full rounded-2xl border border-gray-300 px-4 text-[16px] text-gray-900 outline-none transition-all placeholder:text-gray-500 focus:border-violet-600 focus:ring-4 focus:ring-violet-100 sm:h-14"
                    required
                  />
                </div>

                {submissionError && (
                  <p role="alert" className="text-sm font-medium text-red-700">
                    {submissionError}
                  </p>
                )}
              </div>
              </div>

              <div className="shrink-0 border-t border-slate-100 bg-white px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:px-6 sm:py-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-800 via-purple-700 to-fuchsia-700 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition-all duration-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 disabled:cursor-wait disabled:opacity-80 sm:h-14"
                >
                  {isSubmitting && (
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent"
                    />
                  )}
                  {isSubmitting ? "Submitting booking..." : "Confirm Booking"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookingModal;