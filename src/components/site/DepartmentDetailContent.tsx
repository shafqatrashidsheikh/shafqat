import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Award,
  BookOpen,
  Briefcase,
  Camera,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock3,
  FlaskConical,
  GraduationCap,
  Maximize2,
  Users,
  X,
} from "lucide-react";
import type { ReactNode } from "react";
import type { GpwDepartment } from "@/lib/departments-data";
import { PROGRAMME_CAREER_DISCLAIMER } from "@/lib/departments-data";

export type DepartmentGalleryItem = {
  id: string;
  public_url: string;
  title: string;
  alt_text: string;
};

export function DepartmentDetailContent({
  department,
  gallery = [],
}: {
  department: GpwDepartment;
  gallery?: DepartmentGalleryItem[];
}) {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activePhotoIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActivePhotoIndex(null);
      } else if (e.key === "ArrowLeft") {
        setActivePhotoIndex((prev) =>
          prev !== null && prev > 0 ? prev - 1 : gallery.length - 1,
        );
      } else if (e.key === "ArrowRight") {
        setActivePhotoIndex((prev) =>
          prev !== null && prev < gallery.length - 1 ? prev + 1 : 0,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhotoIndex, gallery.length]);

  const learningAreas =
    department.learningAreas?.length > 0 ? department.learningAreas : department.careerAreas;
  const careerPathways =
    department.careerPathways?.length > 0 ? department.careerPathways : department.careerAreas;
  const practicalPoints =
    department.practicalPoints?.length > 0
      ? department.practicalPoints
      : department.practicalLearning
        ? [department.practicalLearning]
        : [];

  const facts = [
    { label: "Duration", value: department.duration, icon: Clock3 },
    { label: "Intake", value: department.intake, icon: Users },
    { label: "Study Mode", value: department.studyMode, icon: BookOpen },
    { label: "Award", value: department.award, icon: Award },
    { label: "Eligibility", value: department.eligibility, icon: ClipboardList },
    {
      label: "Academic Authority",
      value: department.academicAuthority,
      icon: GraduationCap,
    },
  ] as const;

  return (
    <div className="leading-[1.55]">
      {/* ── Hero header ──────────────────────────────────────────── */}
      <section className="bg-background">
        <div className="container-page min-w-0 overflow-x-clip pt-6 pb-5 sm:pt-8 sm:pb-6 md:pt-10 md:pb-7">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-brand uppercase">
            {department.stream}
          </p>
          <h1 className="mt-2.5 text-balance font-display text-[clamp(1.75rem,4vw+0.5rem,2.75rem)] font-extrabold leading-[1.12] text-navy">
            {department.name}
          </h1>

          <p className="mt-4 w-full max-w-2xl text-[0.9375rem] leading-[1.72] text-muted-foreground sm:mt-5 sm:text-base">
            {department.heroIntro}
          </p>

          {/* Quick-stat strip */}
          <div className="mt-6 flex flex-wrap gap-2 sm:mt-7">
            {[
              { label: department.duration },
              { label: department.intake },
              { label: department.studyMode },
            ].map(({ label }) => (
              <span
                key={label}
                className="rounded-full border border-border bg-surface-white px-3.5 py-1.5 text-xs font-semibold text-navy"
              >
                {label}
              </span>
            ))}
          </div>

          <div className="mt-6 flex w-full flex-col items-stretch gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
            <Link to="/academics" hash="programs" className="btn-primary w-full sm:w-auto">
              All Programmes
            </Link>
            <Link to="/downloads" className="btn-secondary w-full sm:w-auto">
              Syllabus &amp; Downloads
            </Link>
          </div>
        </div>
      </section>

      {/* ── Body sections ───────────────────────────────────────── */}
      <section className="bg-background">
        <div className="container-page min-w-0 pb-10 md:pb-14">
          <div className="space-y-10 md:space-y-12">

            {/* Programme Overview */}
            <section aria-labelledby="programme-overview-heading">
              <SectionHeading id="programme-overview-heading">Programme Overview</SectionHeading>
              <p className="mt-3 w-full max-w-3xl text-sm leading-[1.75] text-muted-foreground sm:text-[0.9375rem]">
                {department.overview}
              </p>
            </section>

            {/* What Students Learn */}
            <section aria-labelledby="learning-areas-heading">
              <SectionHeading id="learning-areas-heading">What Students Learn</SectionHeading>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Core areas covered in this diploma:
              </p>
              <ul className="mt-4 grid grid-cols-1 gap-y-0 sm:grid-cols-2" role="list">
                {learningAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-3 border-b border-border/50 py-3 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0"
                  >
                    <span
                      className="mt-[7px] size-1.5 shrink-0 rounded-full bg-brand"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-navy">{area}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Practical Learning */}
            {practicalPoints.length > 0 && (
              <section aria-labelledby="practical-learning-heading">
                <SectionHeading id="practical-learning-heading">Practical Learning</SectionHeading>
                <div className="mt-4 flex items-start gap-4 rounded-2xl border border-border bg-surface-white p-5 shadow-soft sm:p-6">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-light-blue text-brand">
                    <FlaskConical className="size-5" aria-hidden="true" />
                  </span>
                  <ul className="min-w-0 space-y-3 text-sm leading-relaxed text-muted-foreground">
                    {practicalPoints.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span
                          className="mt-[7px] size-1.5 shrink-0 rounded-full bg-brand"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* Department & Laboratory Gallery */}
            {gallery && gallery.length > 0 && (
              <section aria-labelledby="department-gallery-heading" className="space-y-4">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <SectionHeading id="department-gallery-heading">
                      Department &amp; Laboratory Gallery
                    </SectionHeading>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Laboratories, specialized equipment and practical learning facilities for {department.name}.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-light-blue px-3 py-1 text-xs font-semibold text-brand self-start sm:self-auto shrink-0">
                    <Camera className="size-3.5" aria-hidden="true" />
                    {gallery.length} Photograph{gallery.length === 1 ? "" : "s"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-4 md:gap-5">
                  {gallery.map((item, index) => (
                    <figure
                      key={item.id || index}
                      onClick={() => setActivePhotoIndex(index)}
                      className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-surface-white shadow-soft transition-all duration-300 hover:shadow-lg hover:border-brand/50 cursor-pointer"
                    >
                      <img
                        src={item.public_url}
                        alt={item.alt_text || item.title || `${department.name} photo`}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent opacity-90 transition-opacity group-hover:opacity-100 flex flex-col justify-end p-3.5 sm:p-4 text-white"
                        aria-hidden="true"
                      >
                        <p className="font-display text-xs font-bold leading-snug line-clamp-2 drop-shadow-sm sm:text-[13px]">
                          {item.title || item.alt_text}
                        </p>
                      </div>
                      <span
                        className="absolute top-2.5 right-2.5 inline-flex size-7 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-xs opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        aria-hidden="true"
                      >
                        <Maximize2 className="size-3.5" />
                      </span>
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {/* Career Pathways */}
            <section aria-labelledby="career-pathways-heading">
              <SectionHeading id="career-pathways-heading">Career Pathways</SectionHeading>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Pathways available after this programme:
              </p>
              <ul className="mt-4 flex flex-wrap gap-2" role="list">
                {careerPathways.map((path) => (
                  <li key={path}>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-white px-3.5 py-1.5 text-xs font-medium text-navy shadow-soft">
                      <Briefcase className="size-3 shrink-0 text-brand" aria-hidden="true" />
                      {path}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                {PROGRAMME_CAREER_DISCLAIMER}
              </p>
            </section>

            {/* Programme Facts */}
            <section aria-labelledby="programme-facts-heading">
              <SectionHeading id="programme-facts-heading">Programme Facts</SectionHeading>
              <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {facts.map((fact) => {
                  const FactIcon = fact.icon;
                  return (
                    <div
                      key={fact.label}
                      className="flex flex-col justify-center rounded-xl border border-border bg-surface-white px-4 py-3.5 shadow-soft"
                    >
                      <dt className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                        <FactIcon className="size-3.5 shrink-0 text-brand" aria-hidden="true" />
                        {fact.label}
                      </dt>
                      <dd className="mt-1.5 text-sm font-bold leading-snug text-navy">
                        {fact.value}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </section>

          </div>
        </div>
      </section>

      {/* ── Interactive Lightbox Modal ── */}
      {activePhotoIndex !== null && gallery[activePhotoIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${department.name} image viewer`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-6 backdrop-blur-xs animate-in fade-in-0 duration-200"
          onClick={() => setActivePhotoIndex(null)}
        >
          {/* Main container */}
          <div
            className="relative flex flex-col max-h-[92vh] max-w-5xl w-full rounded-2xl bg-slate-950 overflow-hidden shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 text-white bg-slate-900/80">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <span className="font-semibold text-white">{department.name}</span>
                <span>·</span>
                <span>
                  Photo {activePhotoIndex + 1} of {gallery.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActivePhotoIndex(null)}
                aria-label="Close image preview"
                className="rounded-full p-1.5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Image viewer with prev/next buttons */}
            <div className="relative flex items-center justify-center bg-black min-h-[300px] max-h-[70vh] overflow-hidden">
              <img
                src={gallery[activePhotoIndex].public_url}
                alt={gallery[activePhotoIndex].alt_text || gallery[activePhotoIndex].title}
                className="max-h-[70vh] w-auto max-w-full object-contain select-none"
              />

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePhotoIndex((prev) =>
                        prev !== null && prev > 0 ? prev - 1 : gallery.length - 1,
                      );
                    }}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white hover:bg-black/90 transition-all hover:scale-110 cursor-pointer backdrop-blur-xs"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePhotoIndex((prev) =>
                        prev !== null && prev < gallery.length - 1 ? prev + 1 : 0,
                      );
                    }}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white hover:bg-black/90 transition-all hover:scale-110 cursor-pointer backdrop-blur-xs"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom caption bar */}
            <div className="px-4 py-3 bg-slate-900/90 text-white border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs">
              <p className="font-medium text-slate-200">
                {gallery[activePhotoIndex].title || gallery[activePhotoIndex].alt_text}
              </p>
              <p className="text-[11px] text-slate-400">
                Government Polytechnic for Women, Srinagar
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="font-display text-[1.125rem] font-extrabold text-navy md:text-[1.25rem]"
    >
      {children}
    </h2>
  );
}
