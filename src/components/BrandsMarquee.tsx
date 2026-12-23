"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";

const brands = [
  { name: "Apple", logo: "/brands-images/apple.png" },
  { name: "Google", logo: "/brands-images/google-pixel.png" },
  { name: "Oneplus", logo: "/brands-images/oneplus.png" },
  { name: "motorola", logo: "/brands-images/motorola.png" },
  { name: "samsung", logo: "/brands-images/samsung.png" },
  { name: "oppo", logo: "/brands-images/oppo.png" },
  { name: "vivo", logo: "/brands-images/vivo.png" },
  { name: "xiaomi", logo: "/brands-images/xiaomi.png" },
  { name: "android", logo: "/brands-images/android.png" },
];

export default function BrandsMarquee() {
  return (
    <section className="relative overflow-hidden py-6">
      {/* Violet Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-violet-700 via-purple-600 to-fuchsia-600" />

      {/* Decorative Blur */}
      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-pink-300/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-4">
        <Marquee
          speed={40}
          gradient={false}
          pauseOnHover={false}
          autoFill={true}
          className="pointer-events-none select-none"
        >
          {brands.map((brand, index) => (
            <div
              key={`${brand.name}-${index}`}
              className={`mx-3 flex h-22 w-24 sm:h-26 sm:w-26 items-center justify-center rounded-2xl bg-white p-3 shadow-lg ${
                index === 0
                  ? "border-2 border-purple-600"
                  : "border border-white/20"
              }`}
            >
              <Image
                src={brand.logo}
                alt={brand.name}
                width={140}
                height={70}
                className="h-full w-full object-contain p-1"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}