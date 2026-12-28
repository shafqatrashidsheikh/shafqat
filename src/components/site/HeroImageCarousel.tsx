import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type PointerEvent,
} from "react";
import { CAMPUS_IMAGES } from "@/lib/campus-images";
import { cn } from "@/lib/utils";

/**
 * Canonical campus images in sequence:
 * 1. Gate (Main campus entrance winter arch)
 * 2. College (Main academic building and fountain in winter)
 * 3. Computer Lab (Students working in computing facility)
 * 4. Medical Lab (Diagnostic & medical laboratory technology)
 * 5. Electrical/Electronics Lab (Students working on practical experiments)
 * 6. Library (Central library reading hall and study tables)
 */
const HERO_CAMPUS_SLIDES = [
  {
    src: CAMPUS_IMAGES.winterGate,
    alt: "Government Polytechnic for Women, Srinagar entrance gate in winter",
    width: 1024,
    height: 682,
  },
  {
    src: CAMPUS_IMAGES.collegeHero,
    alt: "Government Polytechnic for Women, Srinagar main academic campus building",
    width: 1024,
    height: 768,
  },
  {
    src: CAMPUS_IMAGES.computerLab,
    alt: "Computer laboratory with students at GPW Srinagar",
    width: 1024,
    height: 579,
  },
  {
    src: CAMPUS_IMAGES.microscopeLab,
    alt: "Medical laboratory students working with microscopes",
    width: 1024,
    height: 577,
  },
  {
    src: CAMPUS_IMAGES.electronicsLabStudents,
    alt: "Students conducting electrical and electronics laboratory practicals at Government Polytechnic for Women, Srinagar",
    width: 1024,
    height: 577,
  },
  {
    src: CAMPUS_IMAGES.libraryStudyTable,
    alt: "Students studying in the college central library",
    width: 1024,
    height: 576,
  },
] as const;

const SHUFFLE_INTERVAL_MS = 3600;
const TOSS_DURATION_MS = 860;

/** Resting angled layer offsets — keeps every tilted corner cleanly inside the hero slot (zero clipping). */
const DECK_LAYERS = [
  { x: 0, y: -4, rot: 0, scale: 1, opacity: 1, z: 30 },
  { x: -16, y: 5, rot: -4.2, scale: 0.94, opacity: 0.95, z: 24 },
  { x: 16, y: 9, rot: 4.0, scale: 0.89, opacity: 0.88, z: 18 },
  { x: -8, y: 13, rot: -2.2, scale: 0.84, opacity: 0.72, z: 12 },
  { x: 8, y: 16, rot: 2.0, scale: 0.8, opacity: 0.35, z: 8 },
  { x: 0, y: 18, rot: 0, scale: 0.76, opacity: 0, z: 4 },
] as const;

export type HeroImageCarouselProps = HTMLAttributes<HTMLDivElement> & {
  className?: string;
  style?: CSSProperties;
};

/**
 * Physical 3D Photo Fan Deck for the homepage hero:
 * - Layered framed campus photographs sit in an angled fan stack with zero edge clipping
 * - Every few seconds the top photo smoothly arcs out & slips neatly behind the pile
 *   while the next photograph springs forward into crisp spotlight
 * - Hover fans the peeking layers gently wider and pauses auto-shuffle
 * - Click or drag/swipe left/right to toss the top photograph manually (zero arrows/dots)
 */
export const HeroImageCarousel = forwardRef<HTMLDivElement, HeroImageCarouselProps>(
  function HeroImageCarousel({ className, style, ...props }, ref) {
    const count = HERO_CAMPUS_SLIDES.length;
    const [activeIndex, setActiveIndex] = useState(0);
    const [tossingIndex, setTossingIndex] = useState<number | null>(null);
    const [tossDir, setTossDir] = useState<"left" | "right">("right");
    const [isHovered, setIsHovered] = useState(false);
    const [isDragging, setIsDragging] = useState(false);

    const tossTimerRef = useRef<number | null>(null);
    const dragStartXRef = useRef<number | null>(null);
    const dragOffsetRef = useRef(0);
    const dragSwipedRef = useRef(false);
    const activeCardRef = useRef<HTMLDivElement | null>(null);

    const triggerToss = useCallback(
      (dir: "left" | "right") => {
        if (tossingIndex !== null) return;
        const curr = activeIndex;
        setTossDir(dir);
        setTossingIndex(curr);
        setActiveIndex((prev) => (prev + 1) % count);

        if (tossTimerRef.current) window.clearTimeout(tossTimerRef.current);
        tossTimerRef.current = window.setTimeout(() => {
          setTossingIndex(null);
        }, TOSS_DURATION_MS);
      },
      [activeIndex, count, tossingIndex],
    );

    useEffect(() => {
      return () => {
        if (tossTimerRef.current) window.clearTimeout(tossTimerRef.current);
      };
    }, []);

    // Auto-toss cleanly; pause on hover or while dragging
    useEffect(() => {
      if (isHovered || isDragging) return;
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      const interval = window.setInterval(() => {
        triggerToss("right");
      }, SHUFFLE_INTERVAL_MS);

      return () => window.clearInterval(interval);
    }, [isHovered, isDragging, triggerToss]);

    const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragStartXRef.current = e.clientX;
      dragOffsetRef.current = 0;
      dragSwipedRef.current = false;
      setIsDragging(true);
    };

    const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
      if (dragStartXRef.current === null || dragSwipedRef.current) return;
      const dx = e.clientX - dragStartXRef.current;
      dragOffsetRef.current = dx;

      if (activeCardRef.current && tossingIndex === null) {
        const clamped = Math.max(-90, Math.min(90, dx));
        const tilt = clamped * 0.08;
        activeCardRef.current.style.transition = "none";
        activeCardRef.current.style.transform = `translate(-50%, -50%) translate3d(${clamped.toFixed(1)}px, -6px, 24px) rotate(${tilt.toFixed(1)}deg) scale(1.01)`;
      }

      if (Math.abs(dx) > 54) {
        dragSwipedRef.current = true;
        if (activeCardRef.current) {
          activeCardRef.current.style.transition = "";
          activeCardRef.current.style.transform = "";
        }
        triggerToss(dx < 0 ? "left" : "right");
      }
    };

    const handlePointerEnd = () => {
      const wasTap = !dragSwipedRef.current && Math.abs(dragOffsetRef.current) < 8;
      if (activeCardRef.current) {
        activeCardRef.current.style.transition = "";
      }
      dragStartXRef.current = null;
      dragOffsetRef.current = 0;
      setIsDragging(false);

      if (wasTap) {
        triggerToss("right");
      }
      dragSwipedRef.current = false;
    };

    return (
      <div
        ref={ref}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          if (dragStartXRef.current !== null) {
            if (activeCardRef.current) {
              activeCardRef.current.style.transition = "";
              activeCardRef.current.style.transform = "";
            }
            dragStartXRef.current = null;
            dragOffsetRef.current = 0;
            dragSwipedRef.current = false;
            setIsDragging(false);
          }
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        data-dragging={isDragging ? "true" : undefined}
        data-motion="off"
        className={cn(
          "hero-deck-stage relative aspect-[16/9] sm:aspect-[16/10] lg:aspect-[4/3] w-full select-none",
          className,
        )}
        style={style}
        role="region"
        aria-label="Campus photographs interactive stack — click or swipe to shuffle"
        {...props}
      >
        <div className="hero-deck-glow" aria-hidden="true" />

        {HERO_CAMPUS_SLIDES.map((slide, index) => {
          const isTossing = index === tossingIndex;
          const depth = (index - activeIndex + count) % count;
          const layer = DECK_LAYERS[Math.min(depth, DECK_LAYERS.length - 1)]!;

          // Gently fan peeking cards wider on hover so the deck feels alive
          const fanBoost = isHovered && depth > 0 && depth <= 3 ? 1.38 : 1;
          const tx = layer.x * fanBoost;
          const ty = layer.y;
          const rot = layer.rot * (isHovered && depth > 0 && depth <= 3 ? 1.24 : 1);

          return (
            <div
              key={slide.src}
              ref={depth === 0 && !isTossing ? activeCardRef : undefined}
              data-depth={depth}
              data-tossing={isTossing ? tossDir : undefined}
              aria-hidden={depth !== 0}
              style={
                isTossing
                  ? undefined
                  : {
                      zIndex: layer.z,
                      opacity: layer.opacity,
                      transform: `translate(-50%, -50%) translate3d(${tx.toFixed(1)}px, ${ty}px, ${-depth * 18}px) rotate(${rot.toFixed(2)}deg) scale(${layer.scale})`,
                    }
              }
              className="hero-deck-card"
            >
              <div className="hero-deck-frame">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  draggable={false}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="hero-deck-img pointer-events-none"
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  },
);
