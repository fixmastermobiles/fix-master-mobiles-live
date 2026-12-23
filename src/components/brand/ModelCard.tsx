"use client";

import {
  ChevronRight,
  Smartphone,
  Tablet,
  Watch,
  CheckCircle2,
} from "lucide-react";

interface ModelCardProps {
  model: string;

  deviceIcon?: "smartphone" | "tablet" | "watch";

  active: boolean;

  onClick: () => void;
}

const ModelCard = ({
  model,
  deviceIcon = "smartphone",
  active,
  onClick,
}: ModelCardProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={`Select ${model}`}
      className={`group relative flex min-h-[128px] w-full rounded-2xl border p-3.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 sm:min-h-[140px] sm:p-4 ${
        active
          ? "border-violet-600 bg-gradient-to-br from-violet-50 to-fuchsia-50 shadow-md shadow-violet-100 ring-2 ring-violet-200"
          : "border-gray-200 bg-white hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-md hover:shadow-violet-100/70"
      }`}
    >
      <div className="flex h-full w-full flex-col justify-between">

        <div className="flex items-start justify-between gap-3">

          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all ${
              active
                ? "bg-gradient-to-br from-violet-700 to-fuchsia-600"
                : "bg-violet-50 group-hover:bg-violet-100"
            }`}
          >
            {deviceIcon === "watch" ? (
              <Watch
                size={17}
                className={active ? "text-white" : "text-violet-700"}
              />
            ) : deviceIcon === "tablet" ? (
              <Tablet
                size={17}
                className={active ? "text-white" : "text-violet-700"}
              />
            ) : (
              <Smartphone
              size={17}
                className={active ? "text-white" : "text-violet-700"}
              />
            )}
          </div>

          <div className="shrink-0">
            {active ? (
              <CheckCircle2
                size={18}
                className="text-violet-700"
              />
            ) : (
              <ChevronRight
                size={16}
                className="text-gray-400 transition-all group-hover:translate-x-1 group-hover:text-violet-600"
              />
            )}
          </div>
        </div>

        <div className="mt-5">
          <h3 className={`text-sm font-semibold leading-snug sm:text-[15px] ${active ? "text-violet-950" : "text-gray-900"}`}>
            {model}
          </h3>
          <span className="mt-1.5 block text-[11px] font-medium text-gray-500">
            Select to book this model
          </span>
        </div>
      </div>
    </button>
  );
};

export default ModelCard;