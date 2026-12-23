import { ArrowUpRight, Star } from "lucide-react";

const placeId = process.env.PLACE_ID || "ChIJObe2lWuXyzsRYYgGf2IodXU";

function GoogleIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className="h-6 w-6"
    >
      <path
        fill="#4285F4"
        d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11c-.5 2.5-2 4.7-4.2 6.1v5.1h6.8c4-3.7 6-9 6-14.9Z"
      />
      <path
        fill="#34A853"
        d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.8-5.1c-1.8 1.2-4 1.9-6.7 1.9-5.2 0-9.6-3.5-11.2-8.2H5.8v5.2A20 20 0 0 0 24 44Z"
      />
      <path
        fill="#FBBC05"
        d="M12.8 27.8a12 12 0 0 1 0-7.6V15H5.8a20 20 0 0 0 0 18Z"
      />
      <path
        fill="#EA4335"
        d="M24 12c3 0 5.7 1 7.8 3.1l5.9-5.8A19.6 19.6 0 0 0 24 4 20 20 0 0 0 5.8 15l7 5.2C14.4 15.5 18.8 12 24 12Z"
      />
    </svg>
  );
}

export default function GoogleReviewInvite() {
  const reviewUrl = `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`;

  return (
    <section
      aria-labelledby="google-review-title"
      className="relative isolate overflow-hidden border-y border-violet-100 bg-gradient-to-br from-violet-50 via-white to-amber-50 px-4 py-16 text-slate-900 sm:px-6 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full bg-fuchsia-300/25 blur-3xl"
      />
      <div className="mx-auto flex max-w-5xl flex-col items-center rounded-3xl border border-violet-100 bg-white/80 px-6 py-10 text-center shadow-sm backdrop-blur sm:px-10 sm:py-12">
        <div
          aria-label="5 out of 5 stars"
          className="flex gap-1 text-amber-300"
        >
          {Array.from({ length: 5 }, (_, index) => (
            <Star
              key={index}
              aria-hidden="true"
              className="h-6 w-6 fill-current"
            />
          ))}
        </div>
        <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-purple-700">
          Your feedback matters
        </p>
        <h2
          id="google-review-title"
          className="mt-3 text-3xl font-bold tracking-tight text-purple-950 sm:text-4xl"
        >
          Had a great experience with FixMaster?
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          Share your experience with us on Google. Your review helps other
          customers find reliable mobile repair service in Hyderabad.
        </p>
        <a
          href={reviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-purple-800 px-7 py-3.5 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-purple-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-700"
        >
          <GoogleIcon />
          Write a Google Review
          <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
        </a>
        <p className="mt-4 text-xs text-slate-500">
          Opens Google in a new tab
        </p>
      </div>
    </section>
  );
}
