"use client";

import React, { useState } from "react";
import { ChevronDown, CheckCircle2 } from "lucide-react";

const BrandContent: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const services = [
    {
      title: "Expert Apple iPhone Repair in Hyderabad",
      text: "Your iPhone holds your entire life, and repairing it requires precision, premium parts, and strict data security. Our technicians are specially trained to handle all iPhone models, from the latest iPhone 15 Pro Max to older legacy models. We ensure your device looks and performs exactly as it did when it was new.",
      queriesTitle: "Common iPhone Queries We Solve:",
      queries: [
        "iPhone Screen Replacement: Cracked glass or unresponsive touch? We replace iPhone screens quickly while retaining the original True Tone and display quality.",
        "iPhone Battery Replacement: Is your iPhone dying by 2 PM or shutting down randomly? We install premium, high-capacity batteries to restore your all-day battery life.",
        "Water Damage & Motherboard Repair: Dropped your iPhone in water? We perform advanced micro-cleaning to save your motherboard and recover your precious data.",
        "Camera & Speaker Fixes: Muffled audio or blurry photos? We safely replace internal modules without compromising your phone’s water resistance."
      ]
    },
    {
      title: "Samsung Galaxy Screen & Battery Replacement",
      text: "Samsung devices are known for their stunning displays and powerful cameras, but they require specialized care—especially curved-edge and foldable screens. From the flagship Galaxy S24 Ultra to the everyday Galaxy A-series, we have the exact parts and tools needed for a flawless Samsung repair.",
      queriesTitle: "Common Samsung Queries We Solve:",
      queries: [
        "Galaxy Screen Repair: We specialize in replacing shattered Samsung screens, including complex curved-edge displays and the delicate inner screens of Galaxy Z Fold and Z Flip models.",
        "Samsung Battery Fix: Experiencing rapid battery drain or a swollen battery pushing your screen out? We safely extract and replace Samsung batteries in under 45 minutes.",
        "Charging Port & Button Repair: If your Samsung phone isn’t charging or the power button is stuck, we replace the faulty flex cables quickly and affordably."
      ]
    },
    {
      title: "OnePlus Repair Specialists: Fast & Reliable",
      text: "OnePlus phones are built for speed, and our repair service matches that pace. We understand the specific hardware quirks of OnePlus devices, ensuring your Warp Charge capabilities and smooth display refresh rates remain intact after the fix.",
      queriesTitle: "Common OnePlus Queries We Solve:",
      queries: [
        "OnePlus Screen Replacement: From the affordable OnePlus Nord series to the flagship OnePlus 12, we replace cracked displays with high-refresh-rate OEM-quality panels.",
        "OnePlus Battery Replacement: Restore your phone’s lightning-fast charging speeds with a genuine-quality battery replacement.",
        "Back Glass Repair: Dropped your phone and cracked the back panel? We replace the rear glass to make your OnePlus look brand new again."
      ]
    },
    {
      title: "Google Pixel Repair & Diagnostics",
      text: "Google Pixel phones offer incredible camera software and a clean Android experience, but finding a reliable repair center for them in Hyderabad can be tough. FixMaster is one of the few specialized services equipped to handle Pixel hardware with the utmost care.",
      queriesTitle: "Common Pixel Queries We Solve:",
      queries: [
        "Pixel Screen & Battery Fix: We source high-quality parts for Pixel 6, 7, 8, and Pro models to fix shattered screens and degraded batteries.",
        "Camera Lens Replacement: Cracked the rear camera glass? We replace it to ensure your Pixel’s famous camera stays protected and clear."
      ]
    },
    {
      title: "Budget & Mid-Range Phone Repairs (Xiaomi, Vivo, Oppo, Realme & More)",
      text: "You don’t need to spend a fortune to get your phone fixed. We offer highly affordable, transparent pricing for all popular mid-range and budget smartphones. We keep a massive inventory of parts for these brands to ensure we can fix your phone on the very same day.",
      queriesTitle: "Common Queries We Solve:",
      queries: [
        "Redmi & Poco Screen/Battery Fixes: Quick, affordable replacements for the highly popular Redmi Note and Poco X/F series.",
        "Vivo & Oppo Charging Issues: Fixing loose charging ports and replacing swollen batteries safely.",
        "Realme Display & Back Panel Replacement: Restoring your phone's look and feel without breaking the bank."
      ]
    }
  ];

  const faqs = [
    { question: "Do you use genuine parts for Apple and Samsung repairs?", answer: "Yes. We strictly use premium, OEM-grade parts that match the original specifications of your device. For screens, this means maintaining the original color accuracy and touch sensitivity." },
    { question: "Will repairing my phone at FixMaster void my original company warranty?", answer: "If your phone is already out of its official manufacturer warranty, our repair will not affect it. If your phone is still under the original 1-year company warranty, we always advise checking with the brand first, as opening the device at a third-party service center may void it." },
    { question: "Can you fix water-damaged Xiaomi, Vivo, or Oppo phones?", answer: "Absolutely. Water damage requires immediate professional attention. We completely disassemble the device, disconnect the battery, and use specialized ultrasonic cleaners to remove corrosion from the motherboard, giving your phone the best chance of survival." },
    { question: "Is my data safe during a screen or battery replacement?", answer: "100%. Your privacy is our top priority. For 95% of our repairs (including screens and batteries), your data remains completely untouched. We never ask for your lock screen password unless absolutely necessary for post-repair testing, and we advise our customers to back up their data as a standard precaution." }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      {/* Service Sections */}
      {services.map((section, idx) => (
        <section key={idx} className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-purple-700 mb-4">{section.title}</h2>
          <p className="text-base sm:text-lg text-slate-600 mb-6 leading-relaxed">{section.text}</p>
          <h3 className="text-lg sm:text-xl font-semibold mb-4 text-slate-900">{section.queriesTitle}</h3>
          <ul className="space-y-4">
            {section.queries.map((q, i) => (
              <li key={i} className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base text-slate-700 leading-relaxed">{q}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {/* Trending Repairs */}
      <section className="mb-16 p-6 sm:p-8 bg-purple-50 rounded-2xl border border-purple-100">
        <h3 className="text-xl sm:text-2xl font-bold text-purple-800 mb-4">Trending Repairs We Handle Daily</h3>
        <p className="mb-6 text-slate-700">Looking for a specific fix? Click below to learn more about our most requested services:</p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            "iPhone 14 & 15 Pro Max Screen Replacement",
            "Samsung S23 & S24 Ultra Battery Replacement",
            "OnePlus Nord CE Screen Repair Cost",
            "Google Pixel 7 Pro Water Damage Recovery",
            "Redmi Note 12 Charging Port Fix",
            "Vivo V-Series Back Glass Replacement"
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-2 font-medium text-purple-900 bg-white px-4 py-3 rounded-lg shadow-sm border border-purple-100 text-sm sm:text-base">
              <span className="text-purple-500">•</span> {item}
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ Section */}
      <section className="py-6">
        <h2 className="text-3xl sm:text-3xl font-bold text-center mb-8 text-slate-900">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className={`rounded-xl border transition-all ${isOpen ? "border-purple-500 bg-purple-50/30" : "border-slate-200"}`}>
                <button onClick={() => setOpenIndex(isOpen ? null : index)} className="flex w-full items-center justify-between p-5 text-left">
                  <h3 className="font-semibold text-sm sm:text-base pr-4 text-slate-900">{faq.question}</h3>
                  <ChevronDown className={`w-5 h-5 flex-shrink-0 transition-transform ${isOpen ? "rotate-180 text-purple-600" : "text-slate-400"}`} />
                </button>
                {isOpen && <p className="px-5 pb-5 text-sm sm:text-base text-slate-700 leading-relaxed">{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default BrandContent;