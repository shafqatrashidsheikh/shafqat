import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BedDouble,
  Bell,
  Home,
  Landmark,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  ShieldCheck,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type WheelEvent } from "react";
import { CAMPUS_IMAGES } from "@/lib/campus-images";
import { HOSTEL_RULES } from "@/lib/hostel-data";
import { INSTITUTE } from "@/lib/site-data";

const HOSTEL_SLIDES = [
  {
    src: CAMPUS_IMAGES.hostelBlock1,
    alt: "Girls Hostel Block (I) building front view at Government Polytechnic for Women, Srinagar",
  },
  {
    src: CAMPUS_IMAGES.hostelBlock1Entrance,
    alt: "Entrance of Girls Hostel Block (I) at Government Polytechnic for Women, Srinagar",
  },
  {
    src: CAMPUS_IMAGES.hostelBlock3,
    alt: "Girls Hostel Block - III building at Government Polytechnic for Women, Srinagar",
  },
  {
    src: CAMPUS_IMAGES.hostelLawn,
    alt: "Green lawn and seating area outside the Girls Hostel at Government Polytechnic for Women, Srinagar",
  },
] as const;

const KEY_FEATURES = [
  { icon: BedDouble, label: "Safe & Comfortable Accommodation" },
  { icon: ShieldCheck, label: "Secure Campus Environment" },
  { icon: Landmark, label: "Support for Resident Students" },
  { icon: Users, label: "Disciplined & Well-Maintained Hostel" },
] as const;

const HOSTEL_HIGHLIGHTS = [
  {
    icon: BedDouble,
    title: "Women students only",
    body: "Residential hostel support is provided for eligible women diploma students of the institute, to enable focused study near campus.",
  },
  {
    icon: UtensilsCrossed,
    title: "Mess & daily living",
    body: "Mess / dining and day-to-day residential arrangements follow institute rules. Exact menus, charges and timings are notified by the office when the hostel is open for allotment.",
  },
  {
    icon: Bell,
    title: "Allotment by notification",
    body: "Seats are limited. Application windows, forms, fees and occupancy rules are published through official hostel / admission notices — they are not fixed permanently on this website.",
  },
  {
    icon: ShieldCheck,
    title: "Safety & discipline",
    body: "Hostel residence follows institute discipline and anti-ragging norms. Ragging is strictly prohibited in hostel and campus spaces.",
  },
  {
    icon: Landmark,
    title: "Hostel rules",
    body: "All women residents must follow institute hostel rules. Breach may lead to cancellation of allotment and disciplinary action.",
    href: "#hostel-rules",
  },
  {
    icon: Megaphone,
    title: "Quick support",
    body: "Capacity, room sharing and allotment dates change with each notification. For the current session, contact the institute for hostel-related assistance.",
  },
] as const;

const SLIDE_INTERVAL_MS = 4500;

export const Route = createFileRoute("/hostel")({
  head: () => ({
    meta: [
      { title: "Hostel Facilities — GPW Srinagar" },
      {
        name: "description",
        content:
          "Hostel accommodation for women diploma students at Government Polytechnic for Women, Srinagar — allotment, mess, rules and enquiry contacts.",
      },
      { property: "og:title", content: "Hostel Facilities — GPW Srinagar" },
      { property: "og:url", content: "/hostel" },
    ],
    links: [{ rel: "canonical", href: "/hostel" }],
  }),
  component: HostelPage,
});

function HostelPage() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const total = HOSTEL_SLIDES.length;

  useEffect(() => {
    if (isHovered) return;
    const id = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % total);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [isHovered, total]);

  return (
    <div className="min-w-0 bg-background">
      {/* Top banner header with seamless campus building fade */}
      <section className="relative overflow-hidden bg-background">
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[62%] sm:block lg:w-[56%]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.35) 35%, rgba(0, 0, 0, 0.9) 75%, black 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.35) 35%, rgba(0, 0, 0, 0.9) 75%, black 100%)",
          }}
        >
          <div
            className="h-full w-full"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 16%, black 65%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 16%, black 65%, transparent 100%)",
            }}
          >
            <img
              src={CAMPUS_IMAGES.collegeHero}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover object-[center_42%] opacity-25 mix-blend-multiply"
            />
          </div>
        </div>

        <div className="container-page relative z-10 pt-2 pb-3 sm:pt-2.5 sm:pb-4 lg:pt-2.5 lg:pb-4">
          <div className="w-full max-w-none" data-motion-from="up">
            <h1 className="hyphens-none font-display text-[clamp(1.65rem,3.6vw+0.5rem,2.4rem)] font-extrabold leading-tight tracking-tight text-navy">
              Hostel Facilities
            </h1>
            <p className="mt-2 w-full max-w-none text-sm leading-relaxed text-foreground sm:text-base">
              Residential accommodation for women diploma students at {INSTITUTE.name}.
            </p>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="bg-background">
        <div className="container-page space-y-8 pb-8 sm:space-y-10 sm:pb-10 lg:space-y-16 lg:pb-12">
          {/* Hero Row: Image Carousel (Left) + Hostel Enquiry Card (Right) */}
          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
            {/* Left: Framed Hostel Image Showcase (Ken Burns slow zoom + smooth crossfade) */}
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="hostel-carousel rounded-2xl border border-border/80 bg-surface-white p-2.5 shadow-soft transition-shadow duration-300 hover:shadow-raised lg:col-span-5"
              data-motion="off"
            >
              <div
                className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-light-blue lg:aspect-auto lg:h-full lg:min-h-[325px]"
                role="region"
                aria-label="Hostel and campus photographs"
              >
                {HOSTEL_SLIDES.map((slide, idx) => {
                  const isActive = slideIndex === idx;
                  return (
                    <div
                      key={slide.src}
                      aria-hidden={!isActive}
                      className="absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out"
                      style={{ opacity: isActive ? 1 : 0, zIndex: isActive ? 1 : 0 }}
                    >
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        draggable={false}
                        data-active={isActive ? "true" : "false"}
                        loading={idx === 0 ? "eager" : "lazy"}
                        decoding="async"
                        className="hostel-slide-img h-full w-full object-cover object-center"
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Hostel Enquiry Card */}
            <article className="flex flex-col justify-between rounded-2xl border border-border/80 bg-surface-white p-5 shadow-soft transition-shadow duration-300 hover:shadow-raised sm:p-6 lg:col-span-7">
              <div>
                <div className="flex items-center gap-3">
                  <span className="hostel-beacon grid size-11 shrink-0 place-items-center rounded-xl bg-light-blue text-brand">
                    <Home className="size-5" aria-hidden="true" />
                  </span>
                  <h2 className="font-display text-xl font-extrabold tracking-tight text-navy sm:text-2xl">
                    Hostel Enquiry
                  </h2>
                </div>

                <dl className="mt-4 space-y-3">
                  <div
                    className="hostel-enquiry-row group/row flex items-start gap-3 transition-transform duration-200 hover:translate-x-1"
                    style={{ animationDelay: "80ms" }}
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-light-blue text-brand transition-colors duration-200 group-hover/row:bg-brand group-hover/row:text-on-dark">
                      <MapPin className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs font-bold leading-tight text-navy">Campus</dt>
                      <dd className="mt-0.5 text-sm text-foreground">{INSTITUTE.address}</dd>
                    </div>
                  </div>

                  <div
                    className="hostel-enquiry-row group/row flex items-start gap-3 transition-transform duration-200 hover:translate-x-1"
                    style={{ animationDelay: "160ms" }}
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-light-blue text-brand transition-colors duration-200 group-hover/row:bg-brand group-hover/row:text-on-dark">
                      <Phone className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs font-bold leading-tight text-navy">Phone</dt>
                      <dd className="mt-0.5 text-sm text-foreground">
                        <a
                          href={`tel:${INSTITUTE.phone.replace(/\s/g, "")}`}
                          className="transition-colors hover:text-brand"
                        >
                          {INSTITUTE.phone}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div
                    className="hostel-enquiry-row group/row flex items-start gap-3 transition-transform duration-200 hover:translate-x-1"
                    style={{ animationDelay: "240ms" }}
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-light-blue text-brand transition-colors duration-200 group-hover/row:bg-brand group-hover/row:text-on-dark">
                      <Mail className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs font-bold leading-tight text-navy">Email</dt>
                      <dd className="mt-0.5 text-sm text-foreground">
                        <a
                          href={`mailto:${INSTITUTE.email}`}
                          className="transition-colors hover:text-brand"
                        >
                          {INSTITUTE.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <Link
                  to="/contact"
                  className="hostel-pill-sheen inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-on-dark shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:text-[13px]"
                >
                  <Mail className="size-3.5" aria-hidden="true" />
                  Contact the institute
                </Link>
                <Link
                  to="/updates/notices"
                  className="hostel-pill-sheen inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-on-dark shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:text-[13px]"
                >
                  <Bell className="size-3.5" aria-hidden="true" />
                  Official notices
                </Link>
                <Link
                  to="/student-welfare"
                  className="hostel-pill-sheen inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-on-dark shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:text-[13px]"
                >
                  <Users className="size-3.5" aria-hidden="true" />
                  Student welfare
                </Link>
                <Link
                  to="/admissions"
                  className="hostel-pill-sheen inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-on-dark shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:text-[13px]"
                >
                  <BedDouble className="size-3.5" aria-hidden="true" />
                  Admissions
                </Link>
              </div>
            </article>
          </div>

          {/* What you should know — Interactive 3D Curved Showcase */}
          <div>
            <h2
              className="font-display text-xl font-extrabold tracking-tight text-navy sm:text-2xl"
              data-motion-from="up"
            >
              What you should know
            </h2>

            <Hostel3DShowcase items={HOSTEL_HIGHLIGHTS} />
          </div>

          {/* Key Features strip — staggered entrance + calm sequential spotlight & shimmer wave */}
          <div>
            <h2
              className="font-display text-xl font-extrabold tracking-tight text-navy sm:text-2xl"
              data-motion-from="up"
            >
              Key Features
            </h2>

            <HostelKeyFeatures features={KEY_FEATURES} />
          </div>

          {/* Official Hostel Rules — interactive vertical spotlight stage (zero boxes, zero divider lines) */}
          <div id="hostel-rules" className="scroll-mt-28">
            <h2
              className="font-display text-xl font-extrabold tracking-tight text-navy sm:text-2xl"
              data-motion-from="up"
            >
              Hostel Rules
            </h2>
            <p className="mt-1.5 w-full min-w-0 text-sm leading-relaxed text-muted-foreground">
              All women residents must follow these institute hostel rules. Breach may lead to
              cancellation of allotment and disciplinary action.
            </p>

            <HostelRulesSpotlight rules={HOSTEL_RULES} />

            <p className="mt-4 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
              Vacant beds and roommate names (department + bed) are private. Ask the website
              assistant after student login and HOD approval — see{" "}
              <Link to="/signup" className="font-semibold text-brand hover:text-navy">
                Sign up
              </Link>{" "}
              /{" "}
              <Link to="/login" className="font-semibold text-brand hover:text-navy">
                Login
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

const FEATURE_WAVE_MS = 2200;

/**
 * Animated Key Features strip:
 * - Preserves exact 4-card institutional layout and original misty-blue palette
 * - Staggered spring rise-in when scrolled into view
 * - Gentle sequential spotlight wave levitates one card at a time with royal-blue icon fill,
 *   soft ring glow, and diagonal glass shimmer sweep
 * - Hovering any card pauses the wave and immediately spotlights that card
 */
function HostelKeyFeatures({ features }: { features: typeof KEY_FEATURES }) {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || hoveredIdx !== null || features.length <= 1) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % features.length);
    }, FEATURE_WAVE_MS);

    return () => window.clearInterval(id);
  }, [visible, hoveredIdx, features.length]);

  return (
    <div
      ref={gridRef}
      data-visible={visible ? "true" : "false"}
      className="hostel-features-grid mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      {features.map((feature, idx) => {
        const Icon = feature.icon;
        const isActive = hoveredIdx === null ? activeIdx === idx : hoveredIdx === idx;
        return (
          <article
            key={feature.label}
            data-motion="off"
            data-active={isActive && visible ? "true" : "false"}
            style={{ "--feature-delay": `${idx * 90}ms` } as CSSProperties}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="hostel-feature-card flex items-center gap-3.5 rounded-2xl border border-border/80 bg-surface-white/95 px-5 py-4 shadow-soft"
          >
            <span className="hostel-feature-icon grid size-11 shrink-0 place-items-center rounded-xl">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="hostel-feature-title font-display text-sm font-bold leading-snug">
              {feature.label}
            </h3>
          </article>
        );
      })}
    </div>
  );
}

const RULE_WAVE_MS = 1900;

/**
 * Clean 2-column open-canvas Hostel Rules list:
 * - Zero outer white box, zero horizontal divider lines, all 10 rules crisp and visible at once
 * - Mirrored staggered slide-in when scrolled into view (1-5 from left, 6-10 from right)
 * - Subtle sequential highlight wave illuminates one circular badge + text gently at a time
 * - Hovering any rule pauses the wave and spotlights that rule cleanly
 */
function HostelRulesSpotlight({ rules }: { rules: string[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || hoveredIdx !== null || rules.length <= 1) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % rules.length);
    }, RULE_WAVE_MS);

    return () => window.clearInterval(id);
  }, [visible, hoveredIdx, rules.length]);

  const leftRules = rules.slice(0, 5);
  const rightRules = rules.slice(5, 10);

  const renderColumn = (items: string[], startIndex: number, side: "left" | "right") => (
    <ol className="space-y-4 sm:space-y-4.5">
      {items.map((rule, localIdx) => {
        const idx = startIndex + localIdx;
        const isActive = hoveredIdx === null ? activeIdx === idx : hoveredIdx === idx;
        return (
          <li
            key={rule}
            data-side={side}
            data-active={isActive && visible ? "true" : "false"}
            style={{ "--rule-delay": `${localIdx * 75}ms` } as CSSProperties}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="hostel-rule-row flex items-start gap-3.5"
          >
            <span className="hostel-rule-num mt-0.5 grid size-7 shrink-0 place-items-center rounded-full font-display text-xs font-extrabold tabular-nums">
              {idx + 1}
            </span>
            <p className="hostel-rule-copy pt-0.5 text-sm leading-relaxed sm:text-[14.5px]">
              {rule}
            </p>
          </li>
        );
      })}
    </ol>
  );

  return (
    <div
      ref={containerRef}
      data-motion="off"
      data-visible={visible ? "true" : "false"}
      className="hostel-rules-grid mt-6 grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-2 lg:gap-x-14"
    >
      {renderColumn(leftRules, 0, "left")}
      {renderColumn(rightRules, 5, "right")}
    </div>
  );
}

const ORBIT_CARDS_PER_SEC = 0.24;

/**
 * True 3D perspective curved card showcase:
 * - Continuously orbits smoothly around a 3D cylindrical arc at 60fps (no dots/buttons)
 * - Center card pops forward in crisp spotlight with glowing royal-blue icon
 * - Pauses on hover; supports drag/swipe spin, trackpad horizontal scroll & click-to-focus
 */
function Hostel3DShowcase({ items }: { items: typeof HOSTEL_HIGHLIGHTS }) {
  const count = items.length;
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const orbitRef = useRef(0);
  const targetOrbitRef = useRef<number | null>(null);
  const hoveredRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOrbitRef = useRef(0);
  const dragMovedRef = useRef(false);
  const spreadPxRef = useRef(300);

  const [isDragging, setIsDragging] = useState(false);

  // Keep arc spread responsive without re-rendering on every frame
  useEffect(() => {
    const syncSpread = () => {
      const w = window.innerWidth;
      if (w < 640) spreadPxRef.current = 215;
      else if (w < 1024) spreadPxRef.current = 305;
      else spreadPxRef.current = 365;
    };
    syncSpread();
    window.addEventListener("resize", syncSpread);
    return () => window.removeEventListener("resize", syncSpread);
  }, []);

  // Locked 60fps continuous 3D orbit + smooth click-to-focus easing
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const applyTransforms = () => {
      const spreadPx = spreadPxRef.current;
      const orbit = orbitRef.current;

      for (let idx = 0; idx < count; idx += 1) {
        const card = cardRefs.current[idx];
        if (!card) continue;

        let offset = (idx - orbit) % count;
        while (offset > count / 2) offset -= count;
        while (offset < -count / 2) offset += count;

        const abs = Math.abs(offset);
        const isActive = abs < 0.36;

        const tx = offset * spreadPx;
        const tz = isActive ? 65 - abs * 105 : 22 - abs * 80;
        const ry = -Math.sign(offset) * Math.min(abs * 24, 44);
        const scale = Math.max(1.03 - abs * 0.12, 0.72);
        const opacity =
          abs <= 0.4 ? 1 : abs <= 1.6 ? 1 - (abs - 0.4) * 0.2 : Math.max(0.76 - (abs - 1.6) * 0.55, 0);
        const zIndex = 30 - Math.round(abs * 8);

        card.style.transform = `translate(-50%, -50%) translate3d(${tx.toFixed(1)}px, 0, ${tz.toFixed(1)}px) rotateY(${ry.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(zIndex);
        card.style.pointerEvents = opacity <= 0.05 ? "none" : "auto";
        card.dataset["active"] = isActive ? "true" : "false";
      }
    };

    applyTransforms();

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!draggingRef.current) {
        if (targetOrbitRef.current !== null) {
          let diff = targetOrbitRef.current - orbitRef.current;
          while (diff > count / 2) diff -= count;
          while (diff < -count / 2) diff += count;
          if (Math.abs(diff) < 0.005) {
            orbitRef.current = ((targetOrbitRef.current % count) + count) % count;
            targetOrbitRef.current = null;
          } else {
            orbitRef.current += diff * Math.min(dt * 8, 1);
          }
        } else if (!hoveredRef.current && !prefersReduced) {
          orbitRef.current = (orbitRef.current + ORBIT_CARDS_PER_SEC * dt) % count;
        }
      }

      applyTransforms();
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [count]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    draggingRef.current = true;
    dragMovedRef.current = false;
    targetOrbitRef.current = null;
    dragStartXRef.current = e.clientX;
    dragStartOrbitRef.current = orbitRef.current;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) dragMovedRef.current = true;
    const next = dragStartOrbitRef.current - dx / spreadPxRef.current;
    orbitRef.current = ((next % count) + count) % count;
  };

  const handlePointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      targetOrbitRef.current = null;
      const next = orbitRef.current + e.deltaX / (spreadPxRef.current * 1.1);
      orbitRef.current = ((next % count) + count) % count;
    }
  };

  const handleClickCapture = (e: MouseEvent<HTMLDivElement>) => {
    if (dragMovedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      dragMovedRef.current = false;
    }
  };

  return (
    <div
      className="mt-4 w-full"
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      data-motion="off"
    >
      <div
        role="region"
        aria-label="What you should know — 3D interactive continuous showcase"
        data-dragging={isDragging ? "true" : undefined}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onWheel={handleWheel}
        onClickCapture={handleClickCapture}
        className="hostel-3d-stage relative h-[275px] w-full overflow-x-clip select-none sm:h-[268px]"
      >
        <div className="hostel-3d-glow" aria-hidden="true" />

        <div className="hostel-3d-track h-full w-full">
          {items.map((item, idx) => {
            const Icon = item.icon;

            const cardContent = (
              <>
                <span className="hostel-3d-icon grid size-12 shrink-0 place-items-center rounded-xl bg-light-blue text-brand transition-all duration-500 ease-out">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-brand/80">
                    0{idx + 1} / 0{count}
                  </span>
                  <h3 className="mt-0.5 font-display text-base font-extrabold leading-snug text-navy sm:text-[17px]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                    {item.body}
                  </p>
                </div>
              </>
            );

            const sharedClass =
              "hostel-3d-card flex h-[212px] w-[min(86vw,350px)] items-start gap-4 rounded-2xl border border-border/80 bg-surface-white p-5 shadow-soft sm:h-[205px] sm:w-[370px] sm:p-6";

            if ("href" in item && item.href) {
              return (
                <a
                  key={item.title}
                  ref={(node) => {
                    cardRefs.current[idx] = node;
                  }}
                  href={item.href}
                  draggable={false}
                  data-motion="off"
                  onClick={(e) => {
                    if (e.currentTarget.dataset["active"] !== "true") {
                      e.preventDefault();
                      targetOrbitRef.current = idx;
                    }
                  }}
                  className={`${sharedClass} cursor-pointer hover:border-brand/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2`}
                >
                  {cardContent}
                </a>
              );
            }

            return (
              <article
                key={item.title}
                ref={(node) => {
                  cardRefs.current[idx] = node;
                }}
                role="button"
                tabIndex={0}
                data-motion="off"
                aria-label={`${item.title} — click to focus`}
                onClick={() => {
                  targetOrbitRef.current = idx;
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    targetOrbitRef.current = idx;
                  }
                }}
                className={`${sharedClass} cursor-pointer hover:border-brand/35`}
              >
                {cardContent}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
