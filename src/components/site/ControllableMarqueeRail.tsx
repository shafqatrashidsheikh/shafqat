import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type ControllableMarqueeRailProps = {
  /** Auto-scroll speed in pixels per second. */
  speedPxPerSec: number;
  /** Scroll direction ("left" moves content right-to-left, "right" moves left-to-right). */
  direction?: "left" | "right";
  ariaLabel: string;
  className?: string;
  children: ReactNode;
};

/**
 * Reusable seamless horizontal marquee with full user control:
 * - Calm continuous auto-scroll (sub-pixel float accumulator)
 * - Supports both directions ("left" | "right") for dual-lane streams
 * - Mouse drag-to-scroll (suppresses accidental link clicks when dragged > 5px)
 * - Native touch swipe and horizontal trackpad/wheel scrolling
 * - Seamless infinite wrap in both directions
 * - Pauses smoothly on hover / focus / drag
 * - Respects prefers-reduced-motion (disables auto-scroll, keeps manual scroll)
 *
 * Expects children to contain two identical halves for seamless looping.
 */
export function ControllableMarqueeRail({
  speedPxPerSec,
  direction = "left",
  ariaLabel,
  className,
  children,
}: ControllableMarqueeRailProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const scrollPosRef = useRef(0);
  const initializedRef = useRef(false);
  const hoveredRef = useRef(false);
  const focusedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const dragMovedRef = useRef(false);
  const touchActiveRef = useRef(false);

  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    if (!initializedRef.current && direction === "right") {
      const half = el.scrollWidth / 2;
      if (half > 0) {
        scrollPosRef.current = half;
        el.scrollLeft = half;
        initializedRef.current = true;
      }
    }

    const sign = direction === "right" ? -1 : 1;
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (
        !hoveredRef.current &&
        !focusedRef.current &&
        !draggingRef.current &&
        !touchActiveRef.current
      ) {
        const half = el.scrollWidth / 2;
        if (half > 0) {
          if (!initializedRef.current && direction === "right") {
            scrollPosRef.current = half;
            initializedRef.current = true;
          }
          scrollPosRef.current += sign * speedPxPerSec * dt;
          if (scrollPosRef.current >= half) {
            scrollPosRef.current -= half;
          } else if (scrollPosRef.current < 0) {
            scrollPosRef.current += half;
          }
          el.scrollLeft = scrollPosRef.current;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [direction, speedPxPerSec]);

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
    if (e.pointerType === "touch") {
      touchActiveRef.current = true;
      return;
    }
    if (e.button !== 0) return;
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
    if (e.pointerType === "touch") {
      touchActiveRef.current = false;
      return;
    }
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
    <div
      ref={scrollerRef}
      role="region"
      aria-label={ariaLabel}
      data-dragging={isDragging ? "true" : undefined}
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      onFocusCapture={() => {
        focusedRef.current = true;
      }}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          focusedRef.current = false;
        }
      }}
      onScroll={handleScroll}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClickCapture={handleClickCapture}
      className={cn(
        "explore-marquee-viewport controllable-marquee-viewport relative w-full max-w-full min-w-0 py-2 -my-2 select-none",
        className,
      )}
    >
      <div className="controllable-marquee-track">{children}</div>
    </div>
  );
}
