// app/components/ReviewMarquee.tsx
import Image from 'next/image';

type ReviewData = {
  reviews: {
    author_name: string;
    profile_photo_url: string;
    rating: number;
    text: string;
    relative_time_description: string;
  }[];
  totalRating: number;
  totalUsers: number;
};

type GooglePlaceDetails = {
  rating?: number;
  userRatingCount?: number;
  reviews?: {
    authorAttribution?: {
      displayName?: string;
      photoUri?: string;
    };
    rating?: number;
    text?: {
      text?: string;
    };
    originalText?: {
      text?: string;
    };
    relativePublishTimeDescription?: string;
  }[];
};

async function getPlaceData(): Promise<ReviewData | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.PLACE_ID;

  if (!apiKey || !placeId) {
    console.error("Google Places reviews require GOOGLE_PLACES_API_KEY and PLACE_ID.");
    return null;
  }

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": [
            "rating",
            "userRatingCount",
            "reviews.rating",
            "reviews.text",
            "reviews.originalText",
            "reviews.relativePublishTimeDescription",
            "reviews.authorAttribution.displayName",
            "reviews.authorAttribution.photoUri",
          ].join(","),
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      console.error(`Google Places request failed: ${res.status} ${res.statusText}`);
      return null;
    }

    const data: GooglePlaceDetails = await res.json();

    return {
      reviews: (data.reviews || [])
        .map((review) => ({
          author_name: review.authorAttribution?.displayName || "Google reviewer",
          profile_photo_url: review.authorAttribution?.photoUri || "",
          rating: review.rating || 0,
          text: review.text?.text || review.originalText?.text || "",
          relative_time_description:
            review.relativePublishTimeDescription || "",
        }))
        .filter((review) => review.text.length > 0),
      totalRating: data.rating ?? 0,
      totalUsers: data.userRatingCount ?? 0,
    };
  } catch (error) {
    console.error("Google Places reviews could not be fetched:", error);
    return null;
  }
}

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#d00000]">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const ExternalLinkIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

export default async function ReviewMarquee() {
  const placeData = await getPlaceData();
  const placeId = process.env.PLACE_ID;

  if (!placeData || placeData.reviews.length === 0) return null;

  // Duplicate the array to create a seamless infinite scrolling loop
  const duplicatedReviews = [...placeData.reviews, ...placeData.reviews];

  return (
    <div className="w-full overflow-hidden bg-[#fafafa] py-16 px-4 md:px-12 font-sans">
      
      {/* Component-only CSS injected here */}
      <style>{`
        @keyframes custom-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-custom-marquee {
          animation: custom-marquee 40s linear infinite;
        }
        .animate-custom-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Top Header Section */}
      <div className="max-w-7xl mx-auto mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h4 className="text-sm font-bold tracking-wider text-[#2a1fb4] mb-2 uppercase">Customer Reviews</h4>
          <h2 className="text-4xl md:text-5xl font-bold">
            What Our <span className="text-[#d4af37]">Customers Say</span>
          </h2>
        </div>

        {/* Google Overall Rating Badge */}
        <div className="flex items-center gap-4 bg-white border border-slate-200 rounded-full px-6 py-3 shadow-sm w-fit">
          <GoogleIcon />
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-[#2a1fb4]">{placeData.totalRating.toFixed(1)}</span>
            <span className="text-[#d4af37] text-xl">★</span>
          </div>
          <div className="flex flex-col text-xs text-slate-500 border-l border-slate-200 pl-4 ml-2">
            <span>{placeData.totalUsers}+ verified</span>
            <span>Google reviews</span>
          </div>
        </div>
      </div>

      {/* Marquee Track */}
      <div className="flex w-max animate-custom-marquee py-4">
        {duplicatedReviews.map((review, idx) => (
          <div 
            key={idx} 
            className="w-[400px] shrink-0 mx-4 flex flex-col justify-between p-7 bg-white rounded-2xl shadow-sm border border-slate-100"
          >
            <div className="flex flex-col gap-3">
              {/* Profile Row */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {review.profile_photo_url ? (
                    <Image 
                      src={review.profile_photo_url} 
                      alt={review.author_name} 
                      width={48} 
                      height={48} 
                      className="rounded-full"
                    />
                  ) : (
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 font-bold text-[#2a1fb4]">
                      {review.author_name.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-bold text-[#2a1fb4]">{review.author_name}</h4>
                      <div className="bg-[#f0f0f0] rounded-full p-0.5">
                        <CheckIcon />
                      </div>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{review.relative_time_description}</p>
                  </div>
                </div>
                <GoogleIcon />
              </div>

              {/* Stars */}
              <div className="flex text-[#d4af37] text-lg">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className={i < review.rating ? "opacity-100" : "opacity-30"}>
                    ★
                  </span>
                ))}
              </div>

              {/* Review Text */}
              <p className="text-slate-600 leading-relaxed text-sm line-clamp-4">
                {review.text}
              </p>
            </div>

            {/* Bottom Service Tag Placeholder */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex">
              <span className="text-xs font-medium text-[#d4af37] bg-[#fffbf0] px-3 py-1.5 rounded-full border border-[#fceebb]">
                🔧 Verified Repair Service
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Write a Review Redirect Link */}
      <div className="max-w-7xl mx-auto mt-8 flex justify-center">
        <a 
          href={`https://search.google.com/local/writereview?placeid=${placeId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-[15px] font-semibold text-purple-600 hover:opacity-80 transition-opacity"
        >
          <GoogleIcon />
          <span>Love our service? Write a review on Google</span>
          <ExternalLinkIcon />
        </a>
      </div>

    </div>
  );
}