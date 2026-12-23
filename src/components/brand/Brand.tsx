// Brand.tsx

"use client";

import Image from "next/image";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { usePathname, useRouter } from "next/navigation";

import { MOBILE_DATA } from "@/data/mobileData";

import BrandGrid from "./BrandGrid";
import ModelSection from "./ModelSection";
import BookingModal from "./BookingModal";

const smartphoneBrands = MOBILE_DATA.filter(({ icon }) => !icon);

const getSearchTokens = (value: string) =>
  value.toLowerCase().match(/[a-z0-9]+/g) ?? [];

const getEditDistance = (left: string, right: string) => {
  const distances = Array.from(
    { length: left.length + 1 },
    () => new Array<number>(right.length + 1).fill(0)
  );

  for (let i = 0; i <= left.length; i += 1) distances[i][0] = i;
  for (let j = 0; j <= right.length; j += 1) distances[0][j] = j;

  for (let i = 1; i <= left.length; i += 1) {
    for (let j = 1; j <= right.length; j += 1) {
      const substitutionCost = left[i - 1] === right[j - 1] ? 0 : 1;
      let distance = Math.min(
        distances[i - 1][j] + 1,
        distances[i][j - 1] + 1,
        distances[i - 1][j - 1] + substitutionCost
      );

      if (
        i > 1 &&
        j > 1 &&
        left[i - 1] === right[j - 2] &&
        left[i - 2] === right[j - 1]
      ) {
        distance = Math.min(distance, distances[i - 2][j - 2] + 1);
      }

      distances[i][j] = distance;
    }
  }

  return distances[left.length][right.length];
};

const findClosestModelMatches = (models: string[], query: string) => {
  const queryTokens = getSearchTokens(query);
  if (queryTokens.join("").length < 3) return [];

  return models
    .map((model, index) => {
      const modelTokens = getSearchTokens(model);
      const searchableTokens = new Set(modelTokens);

      for (let start = 0; start < modelTokens.length; start += 1) {
        let phrase = "";
        for (
          let end = start;
          end < Math.min(modelTokens.length, start + 4);
          end += 1
        ) {
          phrase += modelTokens[end];
          searchableTokens.add(phrase);
        }
      }

      let score = 0;
      for (const token of queryTokens) {
        const bestDistance = Math.min(
          ...Array.from(searchableTokens, (candidate) =>
            getEditDistance(token, candidate)
          )
        );
        const maxDistance = Math.max(1, Math.floor(token.length * 0.3));
        if (bestDistance > maxDistance) return null;
        score += bestDistance / token.length;
      }

      return { model, index, score: score / queryTokens.length };
    })
    .filter((match): match is { model: string; index: number; score: number } =>
      Boolean(match)
    )
    .sort((a, b) => a.score - b.score || a.index - b.index)
    .slice(0, 5)
    .map(({ model }) => model);
};

interface DeviceCategoryCardProps {
  title: string;
  image: string;
  alt: string;
  selected: boolean;
  onClick: () => void;
}

const DeviceCategoryCard = ({
  title,
  image,
  alt,
  selected,
  onClick,
}: DeviceCategoryCardProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={selected}
    aria-label={`Select ${title} and view models`}
    className={`group relative block h-48 w-full overflow-hidden rounded-2xl border text-left transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 sm:h-56 ${
      selected
        ? "border-violet-600 ring-2 ring-violet-300 shadow-lg shadow-violet-200"
        : "border-white/80 shadow-sm hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-lg"
    }`}
  >
    <Image
      src={image}
      alt={alt}
      fill
      sizes="(min-width: 1024px) 35vw, 100vw"
      className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
    />
    <span
      aria-hidden="true"
      className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent"
    />
    <span className="absolute bottom-4 left-4 text-base font-bold text-white drop-shadow sm:text-lg">
      {title}
    </span>
    <span className="absolute bottom-3 right-3 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-violet-900 shadow-md transition group-hover:bg-violet-50 sm:text-sm">
      {selected ? "Selected" : "View models →"}
    </span>
  </button>
);

const Brand = () => {
  // NEXT NAVIGATION
  const router = useRouter();
  const pathname = usePathname();

  // STATES
  const [selectedBrand, setSelectedBrand] =
    useState("");

  const [selectedModel, setSelectedModel] =
    useState("");

  const [showBookingModal, setShowBookingModal] =
    useState(false);

  const [searchQuery, setSearchQuery] =
    useState("");

  const step1Ref =
    useRef<HTMLDivElement | null>(null);
  const step2Ref =
    useRef<HTMLDivElement | null>(null);

  // FORM DATA
  const [formData, setFormData] =
    useState({
      customerName: "",
      mobileNumber: "",
      emailAddress: "",
    });

  // SELECTED BRAND DATA
  const selectedBrandData = useMemo(() => {
    return MOBILE_DATA.find(
      (item) => item.name === selectedBrand
    );
  }, [selectedBrand]);

  // FILTERED MODELS
  const { filteredModels, showingSuggestions } = useMemo(() => {
    if (!selectedBrandData) {
      return { filteredModels: [], showingSuggestions: false };
    }

    const models =
      selectedBrandData.modelGroups?.flatMap((group) => group.models) ??
      selectedBrandData.models ??
      [];
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return { filteredModels: models, showingSuggestions: false };
    }

    const exactMatches = models.filter((model) =>
      model.toLowerCase().includes(query)
    );
    if (exactMatches.length > 0) {
      return { filteredModels: exactMatches, showingSuggestions: false };
    }

    const suggestions = findClosestModelMatches(models, query);
    return {
      filteredModels: suggestions,
      showingSuggestions: suggestions.length > 0,
    };
  }, [selectedBrandData, searchQuery]);

  const filteredModelGroups = useMemo(
    () => {
      if (showingSuggestions) return undefined;
      return selectedBrandData?.modelGroups
        ?.map((group) => ({
          ...group,
          models: group.models.filter((model) =>
            model.toLowerCase().includes(searchQuery.trim().toLowerCase())
          ),
        }))
        .filter((group) => group.models.length > 0);
    },
    [selectedBrandData, searchQuery, showingSuggestions]
  );

  // AUTO SCROLL
  useEffect(() => {
    if (
      selectedBrand &&
      step2Ref.current
    ) {
      setTimeout(() => {
        step2Ref.current?.scrollIntoView(
          {
            behavior: "smooth",
            block: "start",
          }
        );
      }, 250);
    }
  }, [selectedBrand]);

  // BRAND SELECT
  const handleBrandSelect = (
    brand: string
  ) => {
    if (brand === selectedBrand) {
      step2Ref.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }

    /*
    ============================================
    ANY OTHER BRAND
    ============================================
    */

    if (brand === "Any other") {
      // IF USER IS ON HOMEPAGE
      if (pathname === "/") {
        const contactSection =
          document.getElementById(
            "contact-us"
          );

        if (contactSection) {
          contactSection.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }

      // IF USER IS ON OTHER PAGE
      else {
        router.push("/contact");
      }

      // RESET
      setSelectedBrand("");
      setSelectedModel("");
      setSearchQuery("");

      return;
    }

    /*
    ============================================
    NORMAL FLOW
    ============================================
    */

    setSelectedBrand(brand);
    setSelectedModel("");
    setSearchQuery("");
  };

  // MODEL SELECT
  const handleModelSelect = (
    model: string
  ) => {
    setSelectedModel(model);

    setShowBookingModal(true);
  };

  const handleChangeBrand = () => {
    setSelectedBrand("");
    setSelectedModel("");
    setSearchQuery("");
    step1Ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // CLOSE MODAL
  const handleCloseModal = () => {
    setShowBookingModal(false);

    // RESET FORM
    setFormData({
      customerName: "",
      mobileNumber: "",
      emailAddress: "",
    });
  };

  return (
    <>
      {/* MAIN SECTION */}
      <section className="w-full bg-[#f7f8fc] px-4 py-8 sm:py-12">

        <div className="mx-auto max-w-7xl">

          {/* HEADER */}
          <div className="mb-6 text-center sm:mb-8">

            <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-violet-700 sm:text-sm">
              Instant Repair Booking
            </p>

            <h2 className="text-3xl font-bold leading-tight text-gray-950 sm:text-4xl lg:text-5xl">
              Select Your Device
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-gray-700 sm:text-base">
              Choose a device category and model to book your repair.
            </p>
          </div>

          {/* STEP 1 */}
          <div
            ref={step1Ref}
            className="scroll-mt-28 overflow-hidden rounded-[24px] border border-violet-200 bg-gradient-to-br from-white via-white to-violet-50/70 p-4 shadow-[0_16px_40px_rgba(76,29,149,0.12)] sm:rounded-[32px] sm:p-7"
          >
            <div className="-mx-4 -mt-4 mb-5 h-1.5 bg-gradient-to-r from-violet-700 via-purple-600 to-fuchsia-600 sm:-mx-7 sm:-mt-7 sm:mb-7" />

            {/* STEP TITLE */}
            <div className="mb-5 sm:mb-7">

              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-violet-700" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-violet-800 sm:text-xs">
                  Step 1
                </span>
              </div>

              <h2 className="text-2xl font-bold text-gray-950 sm:text-3xl">
                Choose a Device Category
              </h2>

              <p className="mt-2 text-sm text-gray-700 sm:text-base">
                Select a smartphone brand, tablet, or watch to continue.
              </p>
            </div>

            <section aria-labelledby="smartphone-category-title">
              <h3
                id="smartphone-category-title"
                className="mb-4 text-lg font-bold text-slate-900 sm:text-xl"
              >
                Smartphones
              </h3>
              <BrandGrid
                brands={smartphoneBrands}
                selectedBrand={selectedBrand}
                onSelect={handleBrandSelect}
              />
            </section>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <section
                aria-labelledby="tablet-category-title"
                className="rounded-2xl border border-sky-100 bg-sky-50/60 p-4 sm:rounded-3xl sm:p-5"
              >
                <h3
                  id="tablet-category-title"
                  className="text-lg font-bold text-slate-900 sm:text-xl"
                >
                  Tablets
                </h3>
                <p className="mt-1 mb-4 text-sm text-slate-600">
                  Select your iPad model.
                </p>
                <DeviceCategoryCard
                  title="iPad"
                  image="/hero-images/ipad-book.png"
                  alt="iPad models available for repair"
                  selected={selectedBrand === "iPad"}
                  onClick={() => handleBrandSelect("iPad")}
                />
              </section>

              <section
                aria-labelledby="watch-category-title"
                className="rounded-2xl border border-violet-100 bg-violet-50/60 p-4 sm:rounded-3xl sm:p-5"
              >
                <h3
                  id="watch-category-title"
                  className="text-lg font-bold text-slate-900 sm:text-xl"
                >
                  Watches
                </h3>
                <p className="mt-1 mb-4 text-sm text-slate-600">
                  Select your Apple Watch model.
                </p>
                <DeviceCategoryCard
                  title="Apple Watch"
                  image="/hero-images/smart-watch-book.png"
                  alt="Apple Watch available for repair"
                  selected={selectedBrand === "Apple Watch"}
                  onClick={() => handleBrandSelect("Apple Watch")}
                />
              </section>
            </div>
          </div>

          <div className="mx-auto mt-5 max-w-4xl space-y-3 rounded-2xl border border-violet-100 bg-white px-5 py-4 text-center text-xs leading-relaxed text-slate-700 shadow-sm md:text-sm">
            <p>
              <strong className="text-violet-800">At FixMaster Mobiles</strong>, we don’t just fix phones; we bring them back to life.
              Our certified technicians repair smartphones, tablets, and watches with the tools,
              genuine parts, and expertise to handle your device.
            </p>
            <p>
              We provide fast,{" "}
              <strong className="text-violet-800">
                60-minute doorstep device repair services
              </strong>{" "}
              across Hyderabad for popular smartphone, tablet, and watch models. Choose your
              device above to see supported models.
            </p>
          </div>

          {/* STEP 2 */}
          {selectedBrand && (
            <div
              ref={step2Ref}
              className="mt-8"
            >
              <ModelSection
                selectedBrand={
                  selectedBrand
                }
                selectedModel={
                  selectedModel
                }
                deviceIcon={selectedBrandData?.icon ?? "smartphone"}
                searchQuery={
                  searchQuery
                }
                showingSuggestions={showingSuggestions}
                modelGroups={filteredModelGroups}
                setSearchQuery={
                  setSearchQuery
                }
                models={
                  filteredModels
                }
                onModelSelect={
                  handleModelSelect
                }
                onChangeBrand={handleChangeBrand}
              />
            </div>
          )}
        </div>
      </section>

      {/* BOOKING MODAL */}
      {showBookingModal && (
        <BookingModal
          selectedBrand={
            selectedBrand
          }
          selectedModel={
            selectedModel
          }
          formData={formData}
          setFormData={
            setFormData
          }
          onClose={
            handleCloseModal
          }
        />
      )}
    </>
  );
};

export default Brand;