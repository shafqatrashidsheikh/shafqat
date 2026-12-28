import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { AmpersandText } from "@/components/site/AmpersandText";
import { ControllableMarqueeRail } from "@/components/site/ControllableMarqueeRail";
import { departmentDetailPath } from "@/lib/departments-data";

export type ProgrammeRailItem = {
  name: string;
  categoryLabel: string;
  duration: string;
  overview: string;
  slug: string;
};

/** Steady institutional carousel speed — px per second (target band: 35–50) */
const PROGRAMMES_MARQUEE_PX_PER_SEC = 40;

/** Homepage academics rail — official diploma programmes scrolling continuously. */
export function HomeProgrammesRail({ programmes }: { programmes: ProgrammeRailItem[] }) {
  const loopProgrammes = [...programmes, ...programmes];

  return (
    <section
      aria-labelledby="home-programmes-heading"
      className="section-misty overflow-x-clip section-y !pt-0"
    >
      <div className="container-page min-w-0">
        <div data-motion-from="up">
          <p className="font-display text-xs font-semibold tracking-[0.2em] text-brand uppercase">
            Academics
          </p>
          <h2
            id="home-programmes-heading"
            className="heading-section mt-3 font-display font-extrabold text-navy"
          >
            Diploma Programmes
          </h2>
          <p className="mt-3 w-full min-w-0 text-base leading-relaxed text-muted-foreground">
            Eight three-year diploma programmes affiliated to the J&amp;K Board of Technical
            Education, delivered through classroom teaching and practical training.
          </p>
        </div>

        <ControllableMarqueeRail
          speedPxPerSec={PROGRAMMES_MARQUEE_PX_PER_SEC}
          ariaLabel="Diploma programmes — continuously scrolling list"
          className="mt-8"
        >
          {loopProgrammes.map((programme, index) => (
            <ProgrammeCard
              key={`${programme.slug}-${index}`}
              programme={programme}
              ariaHidden={index >= programmes.length}
            />
          ))}
        </ControllableMarqueeRail>
      </div>
    </section>
  );
}

function ProgrammeCard({
  programme,
  ariaHidden,
}: {
  programme: ProgrammeRailItem;
  ariaHidden?: boolean;
}) {
  return (
    <article
      aria-hidden={ariaHidden}
      className="card-premium group flex w-[min(82%,20rem)] shrink-0 flex-col p-5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-raised sm:w-[19.5rem] sm:p-6 lg:w-[21rem]"
    >
      <p className="text-[11px] font-semibold tracking-[0.14em] text-brand uppercase">
        {programme.categoryLabel}
      </p>
      <h3 className="mt-2 min-w-0 hyphens-none font-display text-lg font-bold leading-snug text-navy">
        <AmpersandText>{programme.name}</AmpersandText>
      </h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {programme.overview}
      </p>
      <p className="mt-4 w-fit rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground">
        {programme.duration}
      </p>
      <Link
        to={departmentDetailPath(programme.slug)}
        draggable={false}
        tabIndex={ariaHidden ? -1 : undefined}
        className="link-cta mt-5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        aria-label={`Explore ${programme.name}`}
      >
        Explore
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </article>
  );
}
