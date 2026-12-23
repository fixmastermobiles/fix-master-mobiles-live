import Image from "next/image";
import Link from "next/link";

export type LegalSection = {
  heading: string;
  paragraphs: string[];
};

type LegalDocumentPageProps = {
  title: string;
  sections: LegalSection[];
  accent: "blue" | "green" | "amber";
};

const policyLinks = [
  { href: "/privacy", label: "Privacy Policy", accent: "blue" },
  { href: "/terms", label: "Terms & Conditions", accent: "green" },
  { href: "/warranty", label: "Warranty & Refund", accent: "amber" },
];

export default function LegalDocumentPage({
  title,
  sections,
  accent,
}: LegalDocumentPageProps) {
  const accentStyles = {
    blue: {
      pageBackground: "from-sky-100 via-blue-50 to-indigo-100",
      cardBorder: "border-sky-200",
      title: "text-sky-950",
      marker: "bg-sky-500",
      heading: "text-sky-900",
      rule: "border-sky-100",
      badge: "bg-sky-100 text-sky-800 ring-sky-200",
      button: "bg-sky-700 hover:bg-sky-800",
      activeLink: "text-sky-200",
      footer: "from-slate-950 via-sky-950 to-blue-950",
    },
    green: {
      pageBackground: "from-emerald-100 via-green-50 to-teal-100",
      cardBorder: "border-emerald-200",
      title: "text-emerald-950",
      marker: "bg-emerald-500",
      heading: "text-emerald-900",
      rule: "border-emerald-100",
      badge: "bg-emerald-100 text-emerald-800 ring-emerald-200",
      button: "bg-emerald-700 hover:bg-emerald-800",
      activeLink: "text-emerald-200",
      footer: "from-slate-950 via-emerald-950 to-teal-950",
    },
    amber: {
      pageBackground: "from-amber-100 via-orange-50 to-yellow-100",
      cardBorder: "border-amber-200",
      title: "text-amber-950",
      marker: "bg-amber-500",
      heading: "text-amber-900",
      rule: "border-amber-100",
      badge: "bg-amber-100 text-amber-900 ring-amber-200",
      button: "bg-amber-600 hover:bg-amber-700",
      activeLink: "text-amber-200",
      footer: "from-slate-950 via-amber-950 to-orange-950",
    },
  }[accent];

  return (
    <div
      className={`flex min-h-screen flex-col bg-gradient-to-br ${accentStyles.pageBackground}`}
    >
      <header className="border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="FixMaster Mobiles home">
            <Image
              src="/logo.png"
              alt="FixMaster Mobiles"
              width={250}
              height={64}
              priority
              className="h-14 w-auto object-contain sm:h-16"
            />
          </Link>
          <Link
            href="/"
            className={`rounded-full px-5 py-2.5 text-sm font-semibold text-white transition ${accentStyles.button}`}
          >
            Back to Home
          </Link>
        </div>
      </header>

      <main className="flex-1 px-4 py-10 sm:px-6 sm:py-16">
        <article
          className={`mx-auto max-w-4xl overflow-hidden rounded-3xl border ${accentStyles.cardBorder} bg-white shadow-xl shadow-slate-300/50`}
        >
          <div className={`h-2 w-full ${accentStyles.marker}`} />
          <div className="px-6 py-8 sm:px-10 sm:py-12">
            <span className={`page-motion-fade-up inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] ring-1 ${accentStyles.badge}`}>
              FixMaster Mobiles
            </span>
            <h1 className={`page-motion-fade-up mt-4 text-3xl font-bold tracking-tight sm:text-4xl ${accentStyles.title}`}>
              {title}
            </h1>
            <div className={`mt-7 h-px ${accentStyles.rule}`} />
            <div className="mt-8 space-y-7">
              {sections.map((section, index) => (
                <section
                  key={section.heading}
                  style={{ animationDelay: `${index * 90}ms` }}
                  className="page-motion-fade-up"
                >
                  <h2 className={`flex items-center gap-3 text-lg font-bold ${accentStyles.heading}`}>
                    <span className={`h-5 w-1 shrink-0 rounded-full ${accentStyles.marker}`} />
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="mt-2 leading-7 text-slate-600"
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}
            </div>
            <p className={`mt-9 border-t pt-5 text-sm text-slate-500 ${accentStyles.rule}`}>
              Last updated: November 2026
            </p>
          </div>
        </article>
      </main>

      <footer className={`bg-gradient-to-r px-4 py-8 text-sm text-white sm:px-6 ${accentStyles.footer}`}>
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-bold text-white">FixMaster Mobiles</h2>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${accentStyles.badge}`}>
              {title}
            </span>
          </div>
          <p className="mt-2 max-w-3xl leading-6 text-purple-100/80">
            Shop #12, 12-2-825/3/A&amp;B, MAWIN MY HOME, Near Pillar 17 &amp;
            Jaya Bhushan Hospital, M.S. College Road, Mehdipatnam, Hyderabad –
            500 028, Telangana.
          </p>
          <nav aria-label="Legal pages" className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {policyLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`underline underline-offset-4 transition hover:text-white ${
                  link.accent === accent
                    ? `${accentStyles.activeLink} font-bold`
                    : "text-white/80 decoration-white/40"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
