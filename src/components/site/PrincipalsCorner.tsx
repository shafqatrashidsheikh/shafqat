import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PRINCIPAL } from "@/lib/principal-data";
import type { PrincipalContent } from "@/components/site/PrincipalMessageContent";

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
  return (
    <article className="flex min-w-0 flex-col" data-motion-from="right">
      <p className="font-display text-xs font-semibold tracking-[0.2em] text-brand uppercase">
        Principal&apos;s Corner
      </p>
      <h2 className="heading-section mt-3 font-display font-extrabold text-navy">
        Message From The Principal
      </h2>

      <div className="mt-6 flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex flex-col gap-5 min-[480px]:flex-row min-[480px]:items-start sm:gap-6 lg:gap-7">
          <img
            src={principal.portrait}
            alt={principal.portraitAlt}
            width={640}
            height={800}
            loading="lazy"
            className="aspect-[4/5] w-28 shrink-0 rounded-2xl object-cover object-[center_18%] shadow-xs sm:w-36 lg:w-40 xl:w-44"
          />

          <div className="min-w-0 flex-1">
            <blockquote className="text-base leading-relaxed text-foreground">
              &ldquo;{principal.preview}&rdquo;
            </blockquote>
            <div className="mt-4 space-y-0.5">
              <p className="font-display text-sm font-bold text-navy sm:text-base">
                {principal.name}
              </p>
              <p className="text-sm font-medium text-muted-foreground">
                {principal.role}, GPW Srinagar
              </p>
            </div>
          </div>
        </div>

        <Link
          to="/principal-message"
          className="link-cta group mt-6 inline-flex w-fit rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          Read Full Message
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
