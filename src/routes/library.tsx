import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CalendarClock, Landmark } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import { CAMPUS_IMAGES } from "@/lib/campus-images";
import { INSTITUTE } from "@/lib/site-data";

const WAVE_SCROLL_PX_PER_SEC = 34;

type LibraryCard = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  to?: "/downloads";
};

const LIBRARY_CARDS: readonly LibraryCard[] = [
  {
    title: "Library Collection",
    description: "A wide range of books and reference material for all diploma subjects.",
    image: CAMPUS_IMAGES.libraryReading,
    imageAlt: "Student reading in the GPW Srinagar library near journals and subject cabinets",
  },
  {
    title: "Reading & Study Space",
    description: "A calm and well-organized space for focused study.",
    image: CAMPUS_IMAGES.libraryStudyTable,
    imageAlt: "Students studying reference material at reading tables in the GPW Srinagar library",
  },
  {
    title: "Digital Resources",
    description: "Access syllabus downloads, online notices and digital learning tools.",
    image: CAMPUS_IMAGES.computerLab,
    imageAlt: "Computer facility supporting digital learning resources at GPW Srinagar",
    to: "/downloads",
  },
  {
    title: "Reference Section",
    description: "Important reference books, journals and study guides.",
    image: CAMPUS_IMAGES.libraryInterior,
    imageAlt:
      "Library interior at Government Polytechnic for Women, Srinagar — reading hall with subject cabinets and reference displays",
  },
];

const LIBRARY_HIGHLIGHTS = [
  {
    icon: BookOpen,
    title: "Programme-linked collection",
    body: "Books and reference material arranged by diploma subjects — including Electronics & Communication, Food Technology and other institute programmes.",
  },
  {
    icon: CalendarClock,
    title: "Reading & study space",
    body: "A quiet environment for course reading, assignments and examination preparation during notified library hours.",
  },
  {
    icon: Landmark,
    title: "Library enquiry",
    body: "Get help from the library staff for locating material, membership details or any reference and study-related query.",
  },
] as const;

export const Route = createFileRoute("/library")({
  head: () => ({
    meta: [
      { title: "Library & Learning Resources — GPW Srinagar" },
      {
        name: "description",
        content:
          "Library and learning resources at Government Polytechnic for Women, Srinagar — study space, programme-linked books, journals and career guides.",
      },
      { property: "og:title", content: "Library & Learning Resources — GPW Srinagar" },
      { property: "og:url", content: "/library" },
    ],
    links: [{ rel: "canonical", href: "/library" }],
  }),
  component: LibraryPage,
});

function LibraryPage() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const scrollPosRef = useRef(0);
  const hoveredRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const dragMovedRef = useRef(false);

  const [isDragging, setIsDragging] = useState(false);

  // Auto-scroll smoothly in an infinite seamless loop using sub-pixel float accumulator
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!hoveredRef.current && !draggingRef.current) {
        const half = el.scrollWidth / 2;
        if (half > 0) {
          scrollPosRef.current += WAVE_SCROLL_PX_PER_SEC * dt;
          if (scrollPosRef.current >= half) {
            scrollPosRef.current -= half;
          }
          el.scrollLeft = scrollPosRef.current;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    if (half > 0) {
      if (el.scrollLeft >= half) {
        el.scrollLeft -= half;
      }
      scrollPosRef.current = el.scrollLeft;
    }
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || e.button !== 0) return;
    const el = scrollerRef.current;
    if (!el) return;
    draggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = el.scrollLeft;
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const el = scrollerRef.current;
    if (!el) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 5 && !dragMovedRef.current) {
      dragMovedRef.current = true;
      setIsDragging(true);
      el.setPointerCapture(e.pointerId);
    }
    if (!dragMovedRef.current) return;

    const half = el.scrollWidth / 2;
    let next = dragStartScrollRef.current - dx;
    if (half > 0) {
      if (next < 0) {
        next += half;
        dragStartScrollRef.current += half;
      } else if (next >= half) {
        next -= half;
        dragStartScrollRef.current -= half;
      }
    }
    el.scrollLeft = next;
    scrollPosRef.current = next;
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    const el = scrollerRef.current;
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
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
    <div className="min-w-0 bg-background">
      {/* Top banner header with soft campus building fade on the right */}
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

        <div className="container-page relative z-10 pt-2 pb-2 sm:pt-2.5 sm:pb-3 lg:pt-2.5 lg:pb-3">
          <div className="w-full max-w-none" data-motion-from="up">
            <h1 className="hyphens-none font-display text-[clamp(1.65rem,3.6vw+0.5rem,2.4rem)] font-extrabold leading-tight tracking-tight text-navy">
              Library &amp; Learning Resources
            </h1>
            <p className="mt-2.5 w-full max-w-none text-sm leading-relaxed text-foreground sm:text-base">
              Academic reading, reference and quiet study support for diploma students at{" "}
              {INSTITUTE.name}.
            </p>
          </div>
        </div>
      </section>

      {/* Full-width user-controllable horizontal wave-scrolling feature cards */}
      <section aria-label="Library highlights" className="w-full bg-background pt-0 pb-10 sm:pb-12 lg:pb-14">
        <div
          ref={scrollerRef}
          data-dragging={isDragging ? "true" : undefined}
          onMouseEnter={() => {
            hoveredRef.current = true;
          }}
          onMouseLeave={() => {
            hoveredRef.current = false;
          }}
          onScroll={handleScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={handleClickCapture}
          className="library-wave-viewport w-full py-4 select-none"
        >
          <div className="library-wave-track">
            {[0, 1].map((half) =>
              [...LIBRARY_CARDS, ...LIBRARY_CARDS].map((card, idx) => {
                const isDuplicate = half === 1 || idx >= LIBRARY_CARDS.length;
                const delaySec = -((idx % LIBRARY_CARDS.length) * 1.1);
                const ctaClass =
                  "group/btn link-cta shrink-0 inline-flex items-center gap-1 rounded-sm text-xs font-semibold text-brand transition-colors duration-200 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:text-[13px]";

                return (
                  <article
                    key={`${half}-${idx}-${card.title}`}
                    data-motion="off"
                    aria-hidden={isDuplicate ? true : undefined}
                    style={{ animationDelay: `${delaySec}s` }}
                    className="library-wave-card group mr-5 flex w-[265px] shrink-0 flex-col overflow-hidden rounded-2xl border border-border/80 bg-surface-white shadow-soft transition-[border-color,box-shadow] duration-300 hover:border-brand/40 hover:shadow-raised sm:mr-6 sm:w-[285px] lg:w-[310px]"
                  >
                    <div className="p-2.5 pb-0">
                      <div
                        data-motion="off"
                        className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-light-blue"
                      >
                        <img
                          src={card.image}
                          alt={isDuplicate ? "" : card.imageAlt}
                          draggable={false}
                          loading="eager"
                          decoding="async"
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-4 pt-3.5 sm:p-5 sm:pt-4">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="font-display text-base font-bold leading-snug text-navy sm:text-[17px]">
                          {card.title}
                        </h2>
                        {card.to ? (
                          <Link
                            to={card.to}
                            tabIndex={isDuplicate ? -1 : undefined}
                            draggable={false}
                            className={ctaClass}
                          >
                            Explore
                            <ArrowRight
                              className="size-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        ) : null}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {card.description}
                      </p>
                    </div>
                  </article>
                );
              }),
            )}
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="bg-background">
        <div className="container-page pb-10 sm:pb-12">
          {/* What you will find */}
          <div id="library-highlights" className="scroll-mt-24">
            <h2
              className="font-display text-xl font-extrabold tracking-tight text-navy sm:text-2xl"
              data-motion-from="up"
            >
              What you will find
            </h2>

            <LibraryHighlights items={LIBRARY_HIGHLIGHTS} />
          </div>
        </div>
      </section>
    </div>
  );
}

const HIGHLIGHT_WAVE_MS = 2600;

/**
 * Animated 3-card strip for "What you will find":
 * - Preserves exact 3-card layout, sizes and misty-blue institutional theme (zero line bars)
 * - Staggered spring entrance when scrolled into view
 * - Calm sequential spotlight wave: levitates one card at a time with royal-blue icon fill,
 *   soft ring glow, and diagonal glass shimmer sweep
 * - Hovering any card pauses the wave and immediately spotlights that card
 */
function LibraryHighlights({ items }: { items: typeof LIBRARY_HIGHLIGHTS }) {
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
    if (!visible || hoveredIdx !== null || items.length <= 1) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % items.length);
    }, HIGHLIGHT_WAVE_MS);

    return () => window.clearInterval(id);
  }, [visible, hoveredIdx, items.length]);

  return (
    <div
      ref={gridRef}
      data-visible={visible ? "true" : "false"}
      className="hostel-features-grid mt-4 grid grid-cols-1 gap-4 md:grid-cols-3"
    >
      {items.map((item, idx) => {
        const Icon = item.icon;
        const isActive = hoveredIdx === null ? activeIdx === idx : hoveredIdx === idx;
        return (
          <article
            key={item.title}
            data-motion="off"
            data-active={isActive && visible ? "true" : "false"}
            style={{ "--feature-delay": `${idx * 110}ms` } as CSSProperties}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="hostel-feature-card flex items-start gap-4 rounded-2xl border border-border/80 bg-surface-white/95 p-5 shadow-soft"
          >
            <span className="hostel-feature-icon grid size-12 shrink-0 place-items-center rounded-xl">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="hostel-feature-title font-display text-sm font-bold sm:text-[15px]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                {item.body}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
