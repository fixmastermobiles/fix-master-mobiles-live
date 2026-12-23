
export interface ServiceItem {
  slug: string;
  title: string;
  image: string;
  alt: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  content: {
    intro: string;
    benefits: string[];
    process: string[];
  };
}

export const services: ServiceItem[] = [
  {
    slug: "screen-replacement",
    title: "Screen Replacement",
    image: "/services/screen-replacement.jpeg",
    alt: "Technician replacing broken smartphone screen with premium display assembly",
    seoTitle: "Screen Replacement in Hyderabad | 60-Min Doorstep Fix | FixMaster",
    seoDescription: "Cracked phone screen? FixMaster offers same-day doorstep screen replacement in Hyderabad. 100% data safe, 6-month warranty, and premium displays. Get a free quote!",
    keywords: [],
    content: {
      intro:
        "A damaged phone screen compromises your entire smartphone experience, turning everyday communication into a frustrating challenge. Whether your outer glass is shattered, your inner OLED/LCD panel is bleeding pixels, or the touch matrix has completely stopped responding, our pro screen replacement service restores original performance. We use premium-grade displays that match exact OEM color accuracy, peak brightness levels, and lightning-fast touch sampling rates.",
      benefits: [
        "Premium grade display panels engineered to match original OEM brightness, contrast, and color vibrancy profiles",
        "Flawless multi-touch sensitivity matrix restoration ensuring zero lag during typing, navigation, or mobile gaming",
        "Perfect dynamic glass cutting and framing sealants to keep out unwanted pocket lint, dust, and environmental humidity",
        "Expert precision installation using advanced heat-padded pressure clamps to prevent frame lifting or structural bending",
        "Comprehensive service warranty backing all micro-soldering connections, digitizer parts, and structural labor faults"
      ],
      process: [
        "Comprehensive diagnostics to test underlying display controllers, ambient light sensors, and biometric proximity layers",
        "Controlled precision heating to safely loosen industrial-strength internal adhesive layers without risking frame strain",
        "Complete removal of broken fragments followed by meticulous safe-scraping of residual factory adhesive tape tracks",
        "Installation of the replacement panel accompanied by manual alignment of front camera modules and acoustic meshes",
        "Advanced multi-point touch calibration, TrueTone / color depth verification, and strict multi-hour curing clamp pressure"
      ]
    }
  },
  {
    slug: "battery-replacement",
    title: "Battery Replacement",
    image: "/services/battery-replacement.jpeg",
    alt: "Professional smartphone battery replacement service at FixMaster Mobiles Hyderabad",
    seoTitle: "Battery Replacement in Hyderabad | 60-Min Doorstep Fix | FixMaster",
    seoDescription: "Phone dying by noon? FixMaster offers same-day doorstep battery replacement in Hyderabad. 100% safe handling, 6-month warranty, and premium cells. Book now!",
    keywords: [],
    content: {
      intro:
        "Is your smartphone constantly tied to a wall charger, overheating during basic tasks, or shutting down unexpectedly at 20% capacity? Lithium-ion batteries degrade naturally over time, losing vital chemical capacity after 400-500 charge cycles. Our certified battery replacement service replaces tired cells with premium, high-density certified batteries that restore original all-day endurance, stop random processing throttles, and safeguard your device from dangerous swelling.",
      benefits: [
        "Certified high-capacity lithium cells engineered to deliver peak power delivery for processing-heavy apps",
        "Elimination of unexpected system shutdowns and sudden, erratic battery percentage drops in cold or hot weather",
        "Significant thermal reduction during rapid charging modes to preserve internal motherboard lifespans",
        "Full processing speed restoration by preventing OS-level performance throttling tied to degraded power packs",
        "Safe, eco-friendly recycling of old, volatile lithium-poly battery packs in strict line with environmental laws"
      ],
      process: [
        "Advanced software analysis checking lifetime charge cycles, structural cell resistance, and peak voltage outputs",
        "Careful thermal softening to neutralize tough, elastic pull-tab factory adhesives holding the delicate battery cell",
        "Safe extraction of the old battery using non-conductive polymer pry tools to eliminate puncture or spark risks",
        "Thorough chamber cleaning followed by custom installation of heavy-duty, shock-absorbing battery mounting tape",
        "System resetting of internal power micro-controllers followed by full-cycle diagnostic charge and discharge loops"
      ]
    }
  },
  {
    slug: "charging-issues",
    title: "Charging Issues",
    image: "/services/charging-issues.jpeg",
    alt: "Smartphone with charging port issue undergoing diagnostic repair service",
    seoTitle: "Charging Port Repair Hyderabad | 60-Min Doorstep Fix | FixMaster",
    seoDescription: "Phone not charging or loose port? FixMaster provides same-day doorstep charging port repair in Hyderabad. 60-min fix, 6-month warranty. Get a free quote!",
    keywords: [],
    content: {
      intro:
        "Few things are more frustrating than having to wiggle your charging cable at a precise angle just to get a power connection, or discovering your phone didn't charge overnight. Charging issues are typically caused by physical port warping, bent connection pins, internal corrosion, or damaged power ICs on the motherboard. Our diagnostic repair team carefully cleans, repairs, or replaces unstable USB-C or Lightning ports to bring back fast, reliable power transfer.",
      benefits: [
        "Instant restoration of ultra-fast charging protocols like Power Delivery (PD) and Quick Charge configurations",
        "Snug, satisfying physical cable retention that locks cables tightly in place without connection drops",
        "Safe, stable data synchronization speeds when connecting your smartphone to laptops or vehicular media dash systems",
        "Prevention of dangerous electrical arcing and short-circuits caused by loose, sparking charging ports",
        "Precision micro-soldering connections that stand up to years of daily plugging and unplugging stress"
      ],
      process: [
        "Microscopic port evaluation to check for compacted lint, broken ceramic tabs, or bent copper connection pins",
        "Deep structural cleaning using specialized static-safe tools and chemical solutions to clear away light corrosion",
        "Careful device breakdown to isolate the charging sub-board assembly away from sensitive core hardware components",
        "Micro-soldering removal of the worn port followed by precision installation of a new dock ribbon assembly",
        "Rigorous digital testing across multiple power blocks to measure steady amperage pull and steady voltage flow"
      ]
    }
  },
  {
    slug: "water-damage-repair",
    title: "Water Damage Repair",
    image: "/services/water-damage-repair.jpeg",
    alt: "Expert technician repairing water-damaged smartphone motherboard and internal components",
    seoTitle: "Water Damage Repair Hyderabad | Urgent Doorstep Fix | FixMaster",
    seoDescription: "Phone fell in water? Act fast! FixMaster offers urgent doorstep water damage repair in Hyderabad. Expert motherboard cleaning & data recovery. Call now!",
    keywords: [],
    content: {
      intro:
        "When liquid gets inside a smartphone, the clock starts ticking immediately. Water combines with electricity to create rapid corrosion, eat through delicate motherboard pathways, and cause catastrophic component shorts. Leaving your device in a bag of rice does not pull moisture from hidden chambers—it actually delays proper treatment. Our advanced water damage repair utilizes professional disassembly, deep ultrasonic cleaning, and board-level repairs to rescue your phone and retrieve your priceless data.",
      benefits: [
        "Rapid diagnostic breakdown that immediately halts ongoing internal liquid rust and mineral corrosion",
        "State-of-the-art ultrasonic cleaning chambers that safely strip microscopic oxidation layers off hidden logic boards",
        "Board-level micro-soldering capabilities to replace small resistors, capacitors, and chips damaged by shorts",
        "Industry-leading success rates in rescuing vital personal files, photos, contacts, and unbacked app databases",
        "Comprehensive dynamic multi-point drying and anti-static shielding treatments to stabilize sensitive circuitry"
      ],
      process: [
        "Immediate emergency isolation, disconnecting battery power lines to prevent active electricity shorts",
        "Complete structural strip-down of shield plates, core motherboards, camera optics, and display backlights",
        "Submersion of the bare motherboard inside an ultrasonic chemical bath to shake loose hidden rust and minerals",
        "Microscopic trace repair under high-magnification lenses to bridge any copper pathways eaten away by liquid",
        "Reassembly using brand new seals, followed by modular circuit testing of individual features to isolate hidden failures"
      ]
    }
  },
  {
    slug: "software-issues-repair",
    title: "Software Issues Repair",
    image: "/services/software-issues.jpeg",
    alt: "Mobile software repair technician diagnosing smartphone operating system issues",
    seoTitle: "Software Repair Hyderabad | Fix Hanging & Stuck on Logo | FixMaster",
    seoDescription: "Is your phone hanging, restarting, or stuck on the logo? FixMaster provides fast doorstep software repair in Hyderabad. 100% data safe. Book now!",
    keywords: [],
    content: {
      intro:
        "Not all smartphone failures are caused by physical drops or hardware breaks; frequently, corrupted operating system updates, conflicting storage logs, malware, or interrupted firmware flashes can lock you out completely. If your device is stuck in an infinite bootloop, freezes constantly during normal use, or fails to install critical system updates, our software repair specialists use safe, advanced flashing suites to rebuild your OS structure, maximize processing speeds, and stabilize your device.",
      benefits: [
        "Safe removal of persistent bootloops, soft-bricks, and stubborn system freezes without stressing core hardware",
        "Official firmware flashing using approved manufacturer pathways to ensure clean security patch setups",
        "Safe extraction, sorting, and recovery of user accounts and personal data profiles during complex system wipes",
        "Complete removal of deep-seated bloatware, malicious apps, tracking scripts, and persistent software bugs",
        "Full optimization of memory caching blocks to restore smooth app switching and snappier device response"
      ],
      process: [
        "Advanced diagnostic connection to reading terminals to view internal error logs and kernel panic reports",
        "Deep storage partition analysis to verify partition health and isolate data blocks from system files",
        "Controlled extraction of accessible user documents, photos, and databases onto secure external arrays",
        "Clean injection of official factory software images, rebuilding damaged system layers from the ground up",
        "Post-flash stress testing to ensure stable network handshakes, app operation, and battery efficiency profiles"
      ]
    }
  },
  {
    slug: "camera-speaker-repair",
    title: "Camera & Speaker Repair",
    image: "/services/camera-speaker-repair.jpeg",
    alt: "Technician repairing smartphone camera and speaker components at FixMaster Mobiles Hyderabad",
    seoTitle: "Camera & Speaker Repair Hyderabad | 60-Min Doorstep | FixMaster",
    seoDescription: "Muffled speaker or blurry phone camera? FixMaster offers same-day doorstep camera & speaker repair in Hyderabad. 6-month warranty & 100% data safe. Book now!",
    keywords: [],
    content: {
      intro:
        "A smartphone relies heavily on capturing crisp memories and delivering crystal-clear sound. If your photos look constantly blurry, your camera lens vibrates wildly due to a broken optical stabilizer (OIS), or your speakers sound muffled and crackly during calls, your multimedia experience suffers. Our camera and speaker repair service swaps out failing optical modules, audio drivers, and voice microphones with premium replacement parts to restore high-definition clarity.",
      benefits: [
        "Crystal-clear camera focus restoration, fixing broken optical image stabilization (OIS) rattle issues",
        "Elimination of annoying distortion, buzzing, or crackling audio across low and high volume ranges",
        "High-grade replacement glass covers that feature protective anti-reflective coatings to prevent glare",
        "Restoration of crisp, clear call audio so your voice is easily heard on speakerphone and video calls",
        "Snug acoustic seals that prevent internal dust buildup behind camera sensors and sound tubes"
      ],
      process: [
        "In-depth media testing to check zoom steps, autofocus tracking, microphone input levels, and decibel ranges",
        "Safe opening of the device with anti-static wrist straps to protect fragile ribbon cables near speaker boxes",
        "Meticulous removal of cracked external lens glass or blown voice coils from their protective frame cutouts",
        "Installation of new camera sensors or acoustic drivers, matching exact grounding points and alignment tabs",
        "Comprehensive capture testing across different lenses alongside audio sweep frequency verifications"
      ]
    }
  }
];