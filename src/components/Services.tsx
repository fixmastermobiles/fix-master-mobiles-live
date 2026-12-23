import Link from "next/link";
import {
  Smartphone,
  BatteryCharging,
  Plug,
  Droplet,
  Cpu,
  Camera,
} from "lucide-react";

const servicesData = [
  {
    slug: "screen-replacement",
    title: "Screen Replacement",
    description:
      "Cracked or shattered display? We use OEM-grade panels with perfect colour & touch.",
    icon: Smartphone,
  },
  {
    slug: "battery-replacement",
    title: "Battery Replacement",
    description:
      "Drains too fast? Get a genuine high-capacity battery installed in under an hour.",
    icon: BatteryCharging,
  },
  {
    slug: "charging-issues",
    title: "Charging Issues",
    description:
      "Loose port, slow charging, or no power? We diagnose and fix all charging faults.",
    icon: Plug,
  },
  {
    slug: "water-damage-repair",
    title: "Water Damage",
    description:
      "Liquid spill or rain damage? Expert ultrasonic cleaning and component-level repair.",
    icon: Droplet,
  },
  {
    slug: "software-issues-repair",
    title: "Software Issues",
    description:
      "Stuck on logo, IMEI loss, OS crashes — full software repair and data backup.",
    icon: Cpu,
  },
  {
    slug: "camera-speaker-repair",
    title: "Camera & Speaker",
    description:
      "Blurry photos or muffled audio? Restore your camera, mic & speakers like new.",
    icon: Camera,
  },
];

const Services = () => {
  return (<section className="bg-white py-16 sm:py-20 lg:py-24"> <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

    {/* Header */}
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600 sm:text-sm">
        Our Services
      </p>

      <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
        Every repair, expertly handled
      </h2>

      <p className="mt-4 text-sm leading-relaxed text-gray-500 sm:text-base lg:mt-5">
        From cracked screens to deep water damage — our certified technicians
        fix it all with genuine parts and warranty.
      </p>
    </div>

    {/* Services Grid */}
    <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
      {servicesData.map((service) => {
        const Icon = service.icon;

        return (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="group"
          >
            <div className="flex h-full flex-col rounded-[24px] border border-gray-300 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500 hover:shadow-xl sm:p-8">

              {/* Icon */}
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-[14px] bg-purple-600 text-white transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14">
                <Icon
                  className="h-6 w-6 sm:h-7 sm:w-7"
                  strokeWidth={2}
                />
              </div>

              {/* Content */}
              <h3 className="mb-3 text-lg font-bold text-gray-900 sm:text-xl">
                {service.title}
              </h3>

              <p className="flex-grow text-sm leading-relaxed text-gray-500 sm:text-base">
                {service.description}
              </p>

              {/* Button */}
              <div className="mt-6">
                <span className="inline-flex items-center rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-all duration-300 group-hover:bg-purple-700">
                  See More →
                </span>
              </div>

            </div>
          </Link>
        );
      })}
    </div>
  </div>
  </section>

  );
};

export default Services;
