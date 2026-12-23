"use client";

import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import HomeActionBar from "@/components/HomeActionBar";
import { localBusinessSchema } from "@/data/localBusinessSchema";

const pathsWithPhoneBar = new Set([
  "/landing-page",
  "/privacy",
  "/terms",
  "/warranty",
]);

export default function SiteActionBar({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const showPhoneBar = pathsWithPhoneBar.has(normalizedPath);
  const showActionBar = !showPhoneBar;

  return (
    <>
      {!showPhoneBar && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      )}
      <div
        className={
          showActionBar
            ? "flex-1 pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0"
            : "flex-1 pb-[calc(3.5rem+env(safe-area-inset-bottom))] lg:pb-0"
        }
      >
        {children}
      </div>
      {showActionBar && <HomeActionBar />}
      {showPhoneBar && (
        <a
          href="tel:+918686509563"
          aria-label="Call +91 86865 09563"
          className="fixed inset-x-0 bottom-0 z-50 flex min-h-14 items-center justify-center gap-2 bg-purple-950 px-4 pt-2 pb-[env(safe-area-inset-bottom)] font-semibold text-white shadow-[0_-8px_24px_rgba(46,16,101,0.2)] transition hover:bg-purple-900 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white lg:hidden"
        >
          <Phone aria-hidden="true" className="h-5 w-5" />
          <span>+91 86865 09563</span>
        </a>
      )}
    </>
  );
}
