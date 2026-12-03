import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import {
  HEADER_PILL,
  HEADER_PILL_ACTIVE,
  HEADER_PILL_OPEN,
} from "@/components/site/HeaderCtaPills";
import { useAuth } from "@/hooks/useAuth";
import { getPostAuthPath } from "@/lib/auth/redirects";
import { cn } from "@/lib/utils";

function useFineHover() {
  const [fineHover, setFineHover] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFineHover(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return fineHover;
}

const CLOSE_DELAY_MS = 150;

type HeaderAuthButtonsProps = {
  className?: string;
  onNavigate?: () => void;
};

export function HeaderAuthButtons({ className, onNavigate }: HeaderAuthButtonsProps) {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { session, profile, loading, signOut } = useAuth();
  const fineHover = useFineHover();

  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const isAuthPage = pathname === "/login" || pathname === "/signup";
  const isMobile = Boolean(className?.includes("flex-col"));

  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const openMenu = useCallback(() => {
    cancelClose();
    setOpen(true);
  }, [cancelClose]);

  const closeMenu = useCallback(() => {
    cancelClose();
    setOpen(false);
  }, [cancelClose]);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => {
      setOpen(false);
      closeTimer.current = null;
    }, CLOSE_DELAY_MS);
  }, [cancelClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (containerRef.current && !containerRef.current.contains(target)) {
        closeMenu();
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      cancelClose();
    };
  }, [closeMenu, cancelClose]);

  const onTriggerKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === "Escape") {
      closeMenu();
      return;
    }
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      if (e.key === " " || e.key === "ArrowDown") {
        e.preventDefault();
        openMenu();
        requestAnimationFrame(() => itemRefs.current[0]?.focus());
      }
    }
  };

  const onMenuKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      closeMenu();
      return;
    }
    const items = itemRefs.current.filter(Boolean) as HTMLAnchorElement[];
    const idx = items.findIndex((el) => el === document.activeElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      items[(idx + 1) % items.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      items[(idx - 1 + items.length) % items.length]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      items[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      items[items.length - 1]?.focus();
    }
  };

  const goTo = (to: "/login" | "/signup" | string) => {
    onNavigate?.();
    navigate({ to });
  };

  if (!loading && session && profile) {
    const portalPath = getPostAuthPath(profile.role, profile.approval_status);
    return (
      <div className={cn("flex shrink-0 flex-nowrap items-center gap-2 2xl:gap-2.5", className)}>
        <button type="button" onClick={() => goTo(portalPath)} className={HEADER_PILL}>
          Portal
        </button>
        <button
          type="button"
          onClick={() => {
            onNavigate?.();
            void signOut().then(() => navigate({ to: "/" }));
          }}
          className={HEADER_PILL}
        >
          Sign out
        </button>
      </div>
    );
  }

  // Mobile navigation drawer presentation
  if (isMobile) {
    return (
      <div className={cn("w-full space-y-2", className)}>
        <div className="w-full rounded-xl border border-border/80 bg-surface-white">
          <button
            type="button"
            className="flex min-h-11 w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-semibold text-navy transition-colors hover:bg-light-blue hover:text-brand"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span>Login / Sign Up</span>
            <ChevronDown
              className={cn(
                "size-4 shrink-0 text-brand transition-transform duration-200",
                mobileOpen && "rotate-180",
              )}
              aria-hidden="true"
            />
          </button>
          {mobileOpen && (
            <div className="space-y-0.5 border-t border-border px-1 pb-2 pt-1">
              <Link
                to="/login"
                onClick={() => {
                  onNavigate?.();
                }}
                className={cn(
                  "block min-h-11 w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition-[background-color,color] duration-150 ease-out hover:bg-light-blue hover:text-brand",
                  pathname === "/login"
                    ? "border-brand/40 bg-light-blue/70 font-bold text-brand shadow-[inset_0_-2px_0_0_#2457A6]"
                    : "text-navy",
                )}
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={() => {
                  onNavigate?.();
                }}
                className={cn(
                  "block min-h-11 w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition-[background-color,color] duration-150 ease-out hover:bg-light-blue hover:text-brand",
                  pathname === "/signup"
                    ? "border-brand/40 bg-light-blue/70 font-bold text-brand shadow-[inset_0_-2px_0_0_#2457A6]"
                    : "text-navy",
                )}
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Desktop navigation presentation
  return (
    <div
      ref={containerRef}
      className={cn("relative flex shrink-0 flex-nowrap items-center", className)}
      onMouseEnter={() => {
        cancelClose();
        if (fineHover) openMenu();
      }}
      onMouseLeave={() => {
        if (fineHover) scheduleClose();
      }}
      onFocusCapture={() => {
        cancelClose();
        openMenu();
      }}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          scheduleClose();
        }
      }}
    >
      <button
        type="button"
        onClick={() => {
          if (open) {
            closeMenu();
          } else {
            openMenu();
          }
        }}
        onKeyDown={onTriggerKeyDown}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        className={cn(
          HEADER_PILL,
          open && HEADER_PILL_OPEN,
          isAuthPage && !open && HEADER_PILL_ACTIVE,
        )}
      >
        <span>Login / Sign Up</span>
        <ChevronDown
          className={cn(
            "size-3.5 shrink-0 opacity-70 transition-transform duration-200 ease-out xl:size-[0.95rem]",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      <div
        id={menuId}
        role="menu"
        aria-label="Login and Sign Up menu"
        aria-hidden={!open}
        className={cn(
          "absolute top-[calc(100%+0.2rem)] right-0 z-[100] min-w-[11.5rem] w-max max-w-[min(18rem,calc(100vw-1.5rem))] pt-1.5 transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none",
          open
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-1 opacity-0",
        )}
        onMouseEnter={() => {
          cancelClose();
          if (fineHover) openMenu();
        }}
        onMouseLeave={() => {
          if (fineHover) scheduleClose();
        }}
        onKeyDown={onMenuKeyDown}
      >
        <div className="rounded-xl border border-border bg-surface-white p-2 shadow-[0_10px_32px_rgba(23,54,93,0.1)]">
          <ul className="m-0 list-none space-y-0.5 p-0">
            <li role="none">
              <Link
                to="/login"
                role="menuitem"
                ref={(el) => {
                  itemRefs.current[0] = el;
                }}
                tabIndex={open ? 0 : -1}
                onClick={() => {
                  closeMenu();
                  onNavigate?.();
                }}
                className={cn(
                  "block w-full cursor-pointer rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-[background-color,color] duration-150 ease-out",
                  "text-navy hover:bg-light-blue hover:text-brand focus-visible:bg-light-blue focus-visible:text-brand focus-visible:outline-none",
                  pathname === "/login" && "bg-light-blue/70 text-brand font-bold",
                )}
              >
                Login
              </Link>
            </li>
            <li role="none">
              <Link
                to="/signup"
                role="menuitem"
                ref={(el) => {
                  itemRefs.current[1] = el;
                }}
                tabIndex={open ? 0 : -1}
                onClick={() => {
                  closeMenu();
                  onNavigate?.();
                }}
                className={cn(
                  "block w-full cursor-pointer rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-[background-color,color] duration-150 ease-out",
                  "text-navy hover:bg-light-blue hover:text-brand focus-visible:bg-light-blue focus-visible:text-brand focus-visible:outline-none",
                  pathname === "/signup" && "bg-light-blue/70 text-brand font-bold",
                )}
              >
                Sign Up
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
