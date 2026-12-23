"use client";

import Image from "next/image";
import { Check } from "lucide-react";

interface BrandCardProps {
  brand: {
    name: string;
    image?: string;
  };

  active: boolean;

  onClick: () => void;
}

const BrandCard = ({
  brand,
  active,
  onClick,
}: BrandCardProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={`Select ${brand.name}`}
      className={`group relative flex min-h-[132px] flex-col items-center justify-center rounded-2xl border p-4 text-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 sm:min-h-[160px] sm:rounded-3xl sm:p-6 ${
        active
          ? "border-violet-600 bg-gradient-to-br from-violet-50 to-fuchsia-50 shadow-lg shadow-violet-100 ring-2 ring-violet-200"
          : "border-gray-200 bg-white hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-lg hover:shadow-violet-100/70"
      }`}
    >
      {active && (
        <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-violet-700 text-white shadow-sm">
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
      )}

      <div className="flex flex-col items-center">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-100 bg-white shadow-sm transition-transform duration-200 group-hover:scale-105 sm:h-[76px] sm:w-[76px]">
          {brand.image ? (
            <Image
              src={brand.image}
              alt={brand.name}
              width={46}
              height={46}
              className="h-10 w-10 object-contain sm:h-12 sm:w-12"
            />
          ) : null}
        </div>

        <h3
          className={`mt-3 text-sm font-semibold sm:mt-4 sm:text-base ${
            active ? "text-violet-900" : "text-gray-900"
          }`}
        >
          {brand.name}
        </h3>
      </div>
    </button>
  );
};

export default BrandCard;