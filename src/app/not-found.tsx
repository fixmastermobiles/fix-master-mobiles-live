// app/not-found.tsx

import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="text-center max-w-xl">
        <div className="mb-6">
          <span className="text-8xl font-bold bg-gradient-to-r from-purple-600 to-purple-400 bg-clip-text text-transparent">
            404
          </span>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Not Found
        </h1>

        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <Link
          href="/"
          className="inline-flex items-center rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-500 px-6 py-3 text-white font-medium transition hover:scale-105"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}