import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PRINCIPAL } from "@/lib/principal-data";
import type { PrincipalContent } from "@/components/site/PrincipalMessageContent";

function PrincipalPortrait({
  portrait,
  portraitAlt,
  hoverScale = false,
}: {
  portrait: string;
  portraitAlt: string;
  hoverScale?: boolean;
}) {
  return (
    <div
      className={
        hoverScale
          ? "overflow-hidden rounded-2xl shadow-raised transition-transform duration-300 ease-out motion-safe:hover:scale-[1.02] motion-reduce:transition-none motion-reduce:hover:scale-100"
          : "overflow-hidden rounded-2xl shadow-raised"
      }
    >
      <img
        src={portrait}
        alt={portraitAlt}
        width={640}
        height={800}
        loading="lazy"
        className="aspect-[4/5] w-full object-cover object-[center_18%]"
      />
    </div>
  );
}

type PrincipalsCornerProps = {
  principal?: PrincipalContent;
};

export function PrincipalsCorner({
  principal = {
    name: PRINCIPAL.name,
    role: PRINCIPAL.role,
    institute: PRINCIPAL.institute,
    portrait: PRINCIPAL.portrait,
    portraitAlt: PRINCIPAL.portraitAlt,
    preview: PRINCIPAL.preview,
    message: [...PRINCIPAL.message],
  },
}: PrincipalsCornerProps) {
  const paragraphs =
    principal.message.length > 0 ? principal.message : [principal.preview];

  return (
    <article className="min-w-0 py-2" data-motion-from="up">
      {/* Title first — full width above photo & message */}
      <div>
        <p className="font-display text-xs font-semibold tracking-[0.2em] text-brand uppercase">
          Principal&apos;s Corner
        </p>
        <h2 className="heading-section mt-3 font-display font-extrabold text-navy">
          Message from the Principal
        </h2>
      </div>

      {/* Below title: Principal portrait (Left) + substantial real message (Right) */}
      <div className="mt-7 flex min-w-0 flex-col gap-6 sm:flex-row sm:items-start sm:gap-9 lg:gap-12">
        <figure className="mx-auto w-52 shrink-0 sm:mx-0 sm:w-56 md:w-60 lg:w-64">
          <PrincipalPortrait
            portrait={principal.portrait}
            portraitAlt={principal.portraitAlt}
            hoverScale
          />
        </figure>

        <div className="min-w-0 flex-1 space-y-3.5">
          {paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 32)}
              className="w-full max-w-none text-[15px] leading-[1.7] text-foreground sm:text-[16px]"
            >
              {paragraph}
            </p>
          ))}

          <div className="pt-2 space-y-0.5">
            <p className="font-display text-base font-bold text-navy">{principal.name}</p>
            <p className="text-sm font-medium text-foreground/85">
              {principal.role}, {principal.institute}
            </p>
          </div>

          <Link
            to="/principal-message"
            className="link-cta group inline-flex w-fit pt-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            Read full message
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
