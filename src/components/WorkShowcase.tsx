"use client";

import { useMemo, useState, useRef } from "react";
import { Play, X, Volume2, VolumeX } from "lucide-react";

type Category = "Display Repair" | "Back Glass" | "Battery";

interface RepairVideo {
  id: number;
  title: string;
  category: Category;
  description: string;
  thumbnail: string; // Added thumbnail field
  video: string;
  featured?: boolean;
}

const repairVideos: RepairVideo[] = [
  {
    id: 1,
    title: "iPhone 11 Pro max Screen & Back Glass",
    category: "Display Repair",
    description: "Complete OLED display & Backglass Replacement.",
    thumbnail: "/review-thumbnails/iphone-11-Pro-max-Screen-change-&-back-glass-change.webp", // Add your image paths here
    video: "/videos/iphone-11pro-screen-backglass.mp4",
    featured: true,
  },
  {
    id: 2,
    title: "iPhone 12 Back Glass Damage Repair",
    category: "Back Glass",
    description: "Laser back glass removal and replacement.",
    thumbnail: "/review-thumbnails/iphone-12-backglass-damage.webp",
    video: "/videos/iphone12backglass.mp4",
  },
  {
    id: 3,
    title: "Iphone 14 Battery Replacement",
    category: "Battery",
    description: "Fast battery replacement and health calibration.",
    thumbnail: "/review-thumbnails/Iphone-14-battery-change.webp",
    video: "/videos/iphone14batterychange.mp4",
  },
  {
    id: 4,
    title: "Iphone 12 Pro Display Replacement",
    category: "Display Repair",
    description: "Ultrasonic cleaning and board-level inspection.",
    thumbnail: "/review-thumbnails/iphone-12-pro-display-change.webp",
    video: "/videos/iphone12prodisplaychange.mp4",
  },
  {
    id: 5,
    title: "Iphone 14 Pro Battery Replacement",
    category: "Battery",
    description: "Fast battery replacement and health calibration.",
    thumbnail: "/review-thumbnails/iphone-14-pro-battery-change.webp",
    video: "/videos/iphone14probatterychange.mp4",
  },
  {
    id: 6,
    title: "iphone 15 Back Glass Replacement",
    category: "Back Glass",
    description: "Ultrasonic cleaning and board-level inspection.",
    thumbnail: "/review-thumbnails/iphone-15-back-glass-change.webp",
    video: "/videos/iphone15backglasschange.mp4",
  },
  {
    id: 7,
    title: "Iphone 16 Pro Back Glass Replacement",
    category: "Back Glass",
    description: "Fast battery replacement and health calibration.",
    thumbnail: "/review-thumbnails/iphone-16-pro-back-glass-change.webp",
    video: "/videos/iphone16probackglasschange.mp4",
  },
];

const filters = ["All", "Display Repair", "Back Glass", "Battery"];

export default function WorkShowcase() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState<RepairVideo | null>(null);

  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const filteredVideos = useMemo(() => {
    if (selectedCategory === "All") return repairVideos;
    return repairVideos.filter((video) => video.category === selectedCategory);
  }, [selectedCategory]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(!isMuted);
    }
  };

  const closeVideo = () => {
    setSelectedVideo(null);
    setIsMuted(true);
  };

  return (
    <section id="work-showcase" className="bg-[#F8F8FA] py-10 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-purple-600 sm:text-sm">
            Our Work
          </p>
          <h1 className="mt-5 text-3xl font-bold text-slate-900 md:text-5xl">
            Watch Real Repairs
          </h1>
        </div>

        <div className="mt-8 md:mt-14 grid gap-4 sm:gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredVideos.map((video) => (
            <button
              key={video.id}
              onClick={() => setSelectedVideo(video)}
              className="group overflow-hidden rounded-2xl md:rounded-[28px] border border-slate-200 bg-white text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col"
            >
              <div className="relative w-full aspect-[3/4] md:aspect-[4/5] overflow-hidden bg-slate-100">
                {/* Thumbnails are now Images, which fixes your speed issue */}
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-black/30" />
                <div className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold text-purple-700 backdrop-blur-md shadow-sm">
                  {video.category}
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 shadow-xl transition-transform duration-300 group-hover:scale-110">
                    <Play fill="currentColor" className="ml-1 h-5 w-5 text-purple-600" />
                  </div>
                </div>
              </div>

              <div className="p-4 flex-1">
                <h3 className="text-sm md:text-xl font-bold text-slate-900 line-clamp-2">{video.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal - Keeps the video for playback */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={closeVideo}
        >
          <div
            className="relative w-full max-w-[450px] aspect-[9/16] max-h-[90vh] overflow-hidden rounded-[2rem] bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeVideo}
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md"
            >
              <X size={20} />
            </button>

            <video
              ref={videoRef}
              autoPlay
              playsInline
              loop
              muted={isMuted}
              className="h-full w-full object-contain"
            >
              <source src={selectedVideo.video} type="video/mp4" />
            </video>
          </div>
        </div>
      )}
    </section>
  );
}