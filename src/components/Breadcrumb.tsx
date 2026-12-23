"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ChevronRight } from "lucide-react";
import { services } from "@/data/services";

const labels: Record<string, string> = {
    brands: "Brands",
    services: "Services",
    reviews: "Reviews",
    blog: "Blog",
    contact: "Contact",
};

function getSegmentLabel(segment: string, segments: string[], index: number) {
    if (labels[segment]) return labels[segment];

    const previousSegment = segments[index - 1];

    if (previousSegment === "services") {
        const service = services.find((item) => item.slug === segment);
        if (service) return service.title;
    }

    return decodeURIComponent(segment)
        .replace(/-/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function Breadcrumb() {
    const pathname = usePathname();

    if (pathname === "/") return null;

    const segments = pathname.split("/").filter(Boolean);

    return (
        <nav
            aria-label="Breadcrumb"
            className="mb-5 inline-flex max-w-full items-center rounded-full border border-violet-200 bg-gradient-to-r from-white via-violet-50 to-fuchsia-50/70 px-2.5 py-1.5 shadow-sm sm:mb-6 sm:px-3"
        >
            <ol className="flex flex-wrap items-center gap-x-1 gap-y-1 text-xs sm:gap-x-1.5 sm:text-sm">
                <li>
                    <Link
                        href="/"
                        className="flex min-h-8 items-center gap-1.5 rounded-full px-2 text-gray-700 transition-colors hover:bg-white hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
                    >
                        <Home className="h-3.5 w-3.5 text-violet-700" />
                        <span>Home</span>
                    </Link>
                </li>

                {segments.map((segment, index) => {
                    const href = "/" + segments.slice(0, index + 1).join("/");
                    const last = index === segments.length - 1;
                    const label = getSegmentLabel(segment, segments, index);

                    return (
                        <li key={href} className="flex items-center gap-2">
                            <ChevronRight className="h-3.5 w-3.5 text-violet-400" />

                            {last ? (
                                <span
                                    aria-current="page"
                                    className="rounded-full bg-violet-100 px-2.5 py-1 font-semibold text-violet-950"
                                >
                                    {label}
                                </span>
                            ) : (
                                <Link
                                    href={href}
                                    className="rounded-full px-1.5 py-1 text-gray-700 transition-colors hover:bg-white hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
                                >
                                    {label}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}