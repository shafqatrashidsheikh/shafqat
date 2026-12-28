import { Link } from "@tanstack/react-router";
import { ChevronDown, ChevronUp, Gamepad2, Home, RefreshCw, WifiOff } from "lucide-react";
import { useState } from "react";
import { OfflineRunnerGame } from "@/components/site/OfflineRunnerGame";
import { CONNECTION_ERROR_COPY, CONNECTION_ERROR_TIPS } from "@/lib/network-error";
import { cn } from "@/lib/utils";

export type ConnectionErrorStateProps = {
  onRetry: () => void;
  detail?: string | undefined;
  className?: string | undefined;
  fullViewport?: boolean | undefined;
  title?: string | undefined;
  body?: string | undefined;
  statusLabel?: string | undefined;
  tips?: readonly string[] | undefined;
  errorCode?: string | undefined;
};

/**
 * Clean, institutional GPW Srinagar offline / connection-error screen.
 * Fits completely inside a single laptop/mobile viewport with zero top clipping;
 * optional offline mini-game expands smoothly on demand.
 */
export function ConnectionErrorState({
  onRetry,
  detail,
  className,
  fullViewport = false,
  title = CONNECTION_ERROR_COPY.title,
  body = CONNECTION_ERROR_COPY.body,
  statusLabel = CONNECTION_ERROR_COPY.brand,
  tips = CONNECTION_ERROR_TIPS,
}: ConnectionErrorStateProps) {
  const [showGame, setShowGame] = useState(false);

  return (
    <div
      className={cn(
        "connection-offline-shell relative flex w-full min-w-0 justify-center overflow-x-hidden overflow-y-auto px-4 py-8 text-navy sm:px-6 sm:py-10",
        fullViewport && "fixed inset-0 z-[200] min-h-[100dvh] items-start",
        !fullViewport && "min-h-[72vh] items-start",
        className,
      )}
      role="alert"
      aria-live="polite"
    >
      <div className="connection-offline-aurora pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="connection-offline-dots pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

      <div className="relative z-[1] my-auto flex w-full max-w-[34rem] flex-col items-center">
        <div className="w-full rounded-3xl border border-border bg-surface-white/95 p-6 shadow-raised backdrop-blur-sm sm:p-8">
          {/* Official Icon Emblem */}
          <div className="flex justify-center">
            <span className="grid size-16 place-items-center rounded-2xl border border-border/70 bg-light-blue text-brand shadow-soft">
              <WifiOff className="size-8" aria-hidden="true" />
            </span>
          </div>

          {/* Institute Status Pill */}
          <div className="mt-4 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-light-blue/80 px-3.5 py-1 text-[11px] font-bold tracking-[0.1em] text-navy uppercase">
              <span className="connection-offline-pulse size-1.5 rounded-full bg-[#c5221f]" aria-hidden="true" />
              {statusLabel}
            </span>
          </div>

          <h1 className="mt-4 text-center font-display text-[clamp(1.4rem,3vw+0.4rem,1.9rem)] font-extrabold leading-tight tracking-tight text-navy">
            {title}
          </h1>

          <p className="mx-auto mt-2.5 max-w-[27rem] text-center text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
            {body}
          </p>

          {tips.length > 0 ? (
            <div className="mt-6 grid w-full gap-2.5 sm:grid-cols-2">
              {tips.map((tip, i) => (
                <div
                  key={tip}
                  className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-light-blue/55 px-3.5 py-2.5 text-left"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md bg-brand/12 text-[11px] font-bold text-brand">
                    {i + 1}
                  </span>
                  <span className="text-[12.5px] leading-snug text-foreground">{tip}</span>
                </div>
              ))}
            </div>
          ) : null}

          {import.meta.env.DEV && detail ? (
            <p className="mt-4 w-full break-words rounded-xl border border-[#fce8e6] bg-[#fce8e6]/60 px-3 py-2 text-left font-mono text-xs text-[#c5221f]">
              {detail}
            </p>
          ) : null}

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button type="button" onClick={onRetry} className="connection-offline-try gap-2">
              <RefreshCw className="size-4" aria-hidden="true" />
              {CONNECTION_ERROR_COPY.retry}
            </button>
            <Link to="/" className="connection-offline-home gap-2">
              <Home className="size-4" aria-hidden="true" />
              {CONNECTION_ERROR_COPY.home}
            </Link>
          </div>

          {/* Optional collapsible offline activity */}
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={() => setShowGame((prev) => !prev)}
              aria-expanded={showGame}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 rounded-md px-2 py-1"
            >
              <Gamepad2 className="size-3.5" aria-hidden="true" />
              {showGame ? "Hide offline game" : "Play a quick game while offline"}
              {showGame ? (
                <ChevronUp className="size-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="size-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {showGame ? (
          <div className="mt-4 w-full rounded-3xl border border-border bg-surface-white/95 p-4 shadow-soft backdrop-blur-sm sm:p-5">
            <OfflineRunnerGame />
          </div>
        ) : null}
      </div>
    </div>
  );
}
