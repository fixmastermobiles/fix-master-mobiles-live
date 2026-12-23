"use client";

import { Search } from "lucide-react";

import ModelCard from "./ModelCard";

interface ModelSectionProps {
  selectedBrand: string;

  selectedModel: string;

  searchQuery: string;

  showingSuggestions?: boolean;

  deviceIcon?: "smartphone" | "tablet" | "watch";

  modelGroups?: {
    title: string;
    models: string[];
  }[];

  setSearchQuery: (value: string) => void;

  models: string[];

  onModelSelect: (model: string) => void;

  onChangeBrand: () => void;
}

const ModelSection = ({
  selectedBrand,
  selectedModel,
  searchQuery,
  showingSuggestions = false,
  deviceIcon = "smartphone",
  modelGroups,
  setSearchQuery,
  models,
  onModelSelect,
  onChangeBrand,
}: ModelSectionProps) => {
  return (
    <div className="mt-6 rounded-[28px] border border-violet-100 bg-gradient-to-br from-white via-white to-violet-50/60 p-4 shadow-[0_12px_36px_rgba(76,29,149,0.08)] sm:rounded-[32px] sm:p-7">

      {/* HEADER */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-4 py-2">
            <div className="h-2 w-2 rounded-full bg-violet-700" />

            <span className="text-[11px] font-bold uppercase tracking-wider text-violet-800 sm:text-xs">
              Step 2
            </span>
          </div>

          <h2 className="text-2xl font-bold text-gray-950 sm:text-3xl">
            Select your {selectedBrand} model
          </h2>

          <p className="mt-2 text-sm text-gray-700 sm:text-base">
            Choose your device model.
          </p>
        </div>

        <button
          onClick={onChangeBrand}
          className="w-fit rounded-full border border-violet-200 bg-white px-5 py-2 text-sm font-semibold text-violet-800 transition hover:border-violet-500 hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
        >
          ← Change Brand
        </button>
      </div>

      {/* SEARCH */}
      <div className="mb-6">
        <div className="flex h-12 items-center gap-3 rounded-2xl border border-gray-300 bg-white px-4 transition-all duration-300 focus-within:border-violet-600 focus-within:ring-4 focus-within:ring-violet-100">

          <Search
            size={18}
            className="text-violet-600"
          />

          <input
            type="text"
            placeholder="Search model..."
            aria-label={`Search ${selectedBrand} models`}
            value={searchQuery}
            onChange={(e) =>
              setSearchQuery(e.target.value)
            }
            className="h-full w-full bg-transparent text-sm text-gray-950 outline-none placeholder:text-gray-500"
          />
        </div>
      </div>

      {showingSuggestions && (
        <p
          role="status"
          className="mb-5 rounded-xl border border-violet-100 bg-violet-50 px-4 py-3 text-sm text-violet-900"
        >
          No exact match found. Here are the closest model suggestions:
        </p>
      )}

      {/* MODELS */}
      <div className="space-y-8">
        {modelGroups?.length ? (
          modelGroups.map((group) => (
            <section key={group.title} aria-label={group.title}>
              <h3 className="mb-4 text-lg font-bold text-slate-900">
                {group.title}
              </h3>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {group.models.map((model) => (
                  <ModelCard
                    key={model}
                    model={model}
                    deviceIcon={deviceIcon}
                    active={selectedModel === model}
                    onClick={() => onModelSelect(model)}
                  />
                ))}
              </div>
            </section>
          ))
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {models.map((model) => (
              <ModelCard
                key={model}
                model={model}
                deviceIcon={deviceIcon}
                active={selectedModel === model}
                onClick={() => onModelSelect(model)}
              />
            ))}
          </div>
        )}
      </div>

      {/* EMPTY */}
      {models.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 py-14 text-center">

          <div className="mb-3 rounded-full bg-violet-100 p-4">
            <Search
              size={24}
              className="text-violet-700"
            />
          </div>

          <h3 className="text-lg font-semibold text-gray-950">
            No models found
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Try searching with a different keyword.
          </p>
        </div>
      )}
    </div>
  );
};

export default ModelSection;