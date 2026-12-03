import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Images,
  Megaphone,
  X,
  type LucideIcon,
} from "lucide-react";
import { AcademicUnits } from "@/components/site/AcademicUnits";
import { AmpersandText, KeepTogether, NaturalWrap } from "@/components/site/AmpersandText";
import { DepartmentCard } from "@/components/site/DepartmentCard";
import { PageHeader } from "@/components/site/PageHeader";
import { PracticalLearningSection } from "@/components/site/PracticalLearningSection";
import { loadAcademicsData } from "@/lib/loaders/site-pages";
import type { ProgramCategory } from "@/lib/site-data";

export const Route = createFileRoute("/academics")({
  loader: () => loadAcademicsData(),
  head: () => ({
    meta: [
      { title: "Academic Departments — GPW Srinagar" },
      {
        name: "description",
        content:
          "Official academic departments and diploma programmes at Government Polytechnic for Women, Srinagar (Bemina), affiliated to JKBOTE.",
      },
      { property: "og:title", content: "Academic Departments — GPW Srinagar" },
      {
        property: "og:description",
        content:
          "Official academic departments at Government Polytechnic for Women, Srinagar.",
      },
      { property: "og:url", content: "/academics" },
    ],
    links: [{ rel: "canonical", href: "/academics" }],
  }),
  component: Academics,
});

const FILTERS = ["All", "Engineering & Technology", "Applied / Health Sciences", "Management & Services"] as const;
type Filter = (typeof FILTERS)[number];

const ACADEMIC_RESOURCES: {
  title: string;
  description: string;
  detail: string;
  cta: string;
  to: "/admissions" | "/updates/notices" | "/campus" | "/downloads";
  icon: LucideIcon;
}[] = [
  {
    title: "Admissions",
    description:
      "Eligibility, application process, important dates and admission guidance for diploma programmes.",
    detail: "Follow the latest JKBOTE admission notification for current rules.",
    cta: "View Admissions",
    to: "/admissions",
    icon: FileText,
  },
  {
    title: "Syllabus & Downloads",
    description:
      "Programme syllabus references, academic calendar links and official institute documents.",
    detail: "Board-prescribed syllabi are linked via JKBOTE until institute PDFs are published.",
    cta: "Open Downloads",
    to: "/downloads",
    icon: Download,
  },
  {
    title: "Notices & Circulars",
    description:
      "Official notices on admissions, examinations, results, scholarships and tenders.",
    detail: "Refer only to officially published notices for the latest information.",
    cta: "View Notices",
    to: "/updates/notices",
    icon: Megaphone,
  },
  {
    title: "Campus & Facilities",
    description:
      "Laboratories, workshops, library and student facilities that support practical diploma training.",
    detail: "Campus infrastructure supports hands-on learning across programmes.",
    cta: "Explore Campus",
    to: "/campus",
    icon: Building2,
  },
];

function Academics() {
  const { academicUnits, departments, gallery = [] } = Route.useLoaderData();
  const [filter, setFilter] = useState<Filter>("All");
  const [galleryFilter, setGalleryFilter] = useState<string>("All");
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const visible =
    filter === "All"
      ? departments
      : departments.filter((d) => d.stream === (filter as ProgramCategory));

  const upfrontGallery = departments
    .map((dept) => gallery.find((item) => item.departmentSlug === dept.slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const filteredGallery =
    galleryFilter === "All"
      ? upfrontGallery
      : gallery.filter((item) => item.departmentSlug === galleryFilter);

  useEffect(() => {
    if (activePhotoIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActivePhotoIndex(null);
      } else if (e.key === "ArrowLeft") {
        setActivePhotoIndex((prev) =>
          prev !== null && prev > 0 ? prev - 1 : filteredGallery.length - 1,
        );
      } else if (e.key === "ArrowRight") {
        setActivePhotoIndex((prev) =>
          prev !== null && prev < filteredGallery.length - 1 ? prev + 1 : 0,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhotoIndex, filteredGallery.length]);

  return (
    <>
      <PageHeader
        compact
        crumb="Academics"
        title="Academic Departments"
        intro={
          <>
            Government Polytechnic for Women, Srinagar offers{" "}
            <KeepTogether>eight three-year full-time diploma programmes</KeepTogether> affiliated to
            the J&K Board of Technical Education. Each programme is delivered by its teaching
            department through classroom instruction and practical training.
          </>
        }
        introClassName="w-full min-w-0"
      />

      <AcademicUnits items={academicUnits} />

      <section className="section-y !pt-2 md:!pt-3 lg:!pt-4">
        <div className="container-page">
          {/* Department section — official academic departments offering 3-year diplomas */}
          <div id="departments" className="scroll-mt-28">
            {/* Legacy hash targets still land on the same list */}
            <div id="programmes" className="sr-only" aria-hidden="true" />
            <div id="programs" className="sr-only" aria-hidden="true" />

            <div className="w-full min-w-0" data-motion-from="up">
              <p className="font-display text-xs font-semibold tracking-[0.2em] text-brand uppercase">
                Departments
              </p>
              <h2 className="heading-section mt-3 hyphens-none font-display font-extrabold text-navy">
                <NaturalWrap phrases={["Academic Departments", "at GPW Srinagar"]} />
              </h2>
              <p className="mt-3 w-full min-w-0 text-sm leading-relaxed text-muted-foreground">
                Browse by department stream, then open a department for overview, learning areas, practical
                training and career pathways.
              </p>
            </div>

            <div role="tablist" aria-label="Department stream filters" className="mt-8 flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  className={`min-h-11 whitespace-nowrap rounded-lg border px-3 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 sm:px-4 lg:px-5 ${
                    filter === f
                      ? "border-brand bg-brand text-primary-foreground"
                      : "border-border bg-surface-white text-navy hover:-translate-y-px hover:bg-light-blue"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {visible.length === 0 ? (
              <p className="mt-16 rounded-2xl border border-dashed border-border bg-surface-white p-12 text-center text-sm text-muted-foreground">
                No departments match this filter.
              </p>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {visible.map((department) => (
                  <DepartmentCard key={department.slug} department={department} />
                ))}
              </div>
            )}
          </div>

          <PracticalLearningSection />

          {/* Department Gallery Section */}
          <section id="gallery" className="scroll-mt-28 mt-16 sm:mt-20">
            <div id="department-gallery" className="sr-only" aria-hidden="true" />
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-display text-xs font-semibold tracking-[0.2em] text-brand uppercase">
                  Gallery
                </p>
                <h2 className="heading-section mt-2 hyphens-none font-display font-extrabold text-navy">
                  <NaturalWrap phrases={["Department & Laboratory", "Gallery"]} />
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  Specialized laboratories, computer workstations, workshop studios and practical learning facilities across our academic departments.
                </p>
              </div>
            </div>

            {/* Department filters for gallery */}
            <div role="tablist" aria-label="Department gallery filters" className="mt-6 flex flex-wrap gap-2">
              <button
                type="button"
                role="tab"
                aria-selected={galleryFilter === "All"}
                onClick={() => {
                  setGalleryFilter("All");
                  setActivePhotoIndex(null);
                }}
                className={`min-h-10 whitespace-nowrap rounded-lg border px-3 text-xs font-medium transition-[background-color,border-color,color,transform] duration-200 sm:px-4 sm:text-sm ${
                  galleryFilter === "All"
                    ? "border-brand bg-brand text-primary-foreground"
                    : "border-border bg-surface-white text-navy hover:-translate-y-px hover:bg-light-blue"
                }`}
              >
                All Departments ({upfrontGallery.length})
              </button>
              {departments.map((dept) => {
                const count = gallery.filter((g) => g.departmentSlug === dept.slug).length;
                if (count === 0) return null;
                return (
                  <button
                    key={dept.slug}
                    type="button"
                    role="tab"
                    aria-selected={galleryFilter === dept.slug}
                    onClick={() => {
                      setGalleryFilter(dept.slug);
                      setActivePhotoIndex(null);
                    }}
                    className={`min-h-10 whitespace-nowrap rounded-lg border px-3 text-xs font-medium transition-[background-color,border-color,color,transform] duration-200 sm:px-4 sm:text-sm ${
                      galleryFilter === dept.slug
                        ? "border-brand bg-brand text-primary-foreground"
                        : "border-border bg-surface-white text-navy hover:-translate-y-px hover:bg-light-blue"
                    }`}
                  >
                    {dept.name} ({count})
                  </button>
                );
              })}
            </div>

            {/* Gallery Grid */}
            {filteredGallery.length === 0 ? (
              <p className="mt-8 rounded-2xl border border-dashed border-border bg-surface-white p-12 text-center text-sm text-muted-foreground">
                No photographs available for this department yet.
              </p>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {filteredGallery.map((photo, index) => (
                  <div
                    key={`${photo.id}-${index}`}
                    onClick={() => setActivePhotoIndex(index)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActivePhotoIndex(index);
                      }
                    }}
                    className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <img
                      src={photo.public_url}
                      alt={photo.alt_text || photo.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-95" />
                    <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                      <span className="inline-block rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
                        {photo.departmentName}
                      </span>
                      <p className="mt-1 line-clamp-2 font-display text-xs font-bold leading-snug text-white sm:text-sm">
                        {photo.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <div className="mt-16 sm:mt-20" aria-labelledby="academic-resources-heading">
            <h2 id="academic-resources-heading" className="hyphens-none font-display text-xl font-bold text-navy">
              Academic Resources
            </h2>
            <p className="mt-2 w-full min-w-0 text-sm leading-relaxed text-muted-foreground">
              Useful links for prospective and current students at Government Polytechnic for Women,
              Srinagar.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3">
              {ACADEMIC_RESOURCES.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.title}
                    to={item.to}
                    aria-label={`${item.cta} at Government Polytechnic for Women, Srinagar`}
                    className="group card-premium flex min-w-0 flex-col gap-4 p-5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-raised sm:flex-row sm:items-center sm:justify-between sm:p-6"
                  >
                    <div className="flex min-w-0 flex-1 gap-4">
                      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-light-blue text-brand transition-[background-color,color] duration-300 group-hover:bg-brand group-hover:text-white">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="min-w-0 hyphens-none font-display text-base font-bold text-navy">
                          <AmpersandText>{item.title}</AmpersandText>
                        </h3>
                        <p className="mt-2 w-full text-sm leading-relaxed text-muted-foreground">
                          {item.description} {item.detail}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-brand transition-colors group-hover:text-navy">
                      <AmpersandText>{item.cta}</AmpersandText>
                      <ArrowRight
                        className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Department Gallery Lightbox Modal */}
      {activePhotoIndex !== null && filteredGallery[activePhotoIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Department Photo Preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-6 backdrop-blur-xs animate-in fade-in-0 duration-200"
          onClick={() => setActivePhotoIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white">
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-full bg-brand/30 px-2.5 py-0.5 font-semibold text-sky-200">
                  {filteredGallery[activePhotoIndex].departmentName}
                </span>
                <span className="text-white/40">·</span>
                <span className="text-white/70">
                  Photo {activePhotoIndex + 1} of {filteredGallery.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActivePhotoIndex(null)}
                className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                aria-label="Close photo preview"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Main photo container */}
            <div className="relative flex min-h-[280px] max-h-[70vh] items-center justify-center overflow-hidden bg-black">
              <img
                src={filteredGallery[activePhotoIndex].public_url}
                alt={filteredGallery[activePhotoIndex].alt_text || filteredGallery[activePhotoIndex].title}
                className="max-h-[70vh] w-auto max-w-full select-none object-contain"
              />

              {filteredGallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePhotoIndex((prev) =>
                        prev !== null && prev > 0 ? prev - 1 : filteredGallery.length - 1,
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
                        prev !== null && prev < filteredGallery.length - 1 ? prev + 1 : 0,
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

            {/* Caption bar */}
            <div className="flex flex-col gap-1 border-t border-white/10 bg-slate-900/90 px-4 py-3 text-xs text-white sm:flex-row sm:items-center sm:justify-between">
              <p className="font-medium text-slate-200">
                {filteredGallery[activePhotoIndex].title || filteredGallery[activePhotoIndex].alt_text}
              </p>
              <Link
                to="/academics/departments/$slug"
                params={{ slug: filteredGallery[activePhotoIndex].departmentSlug }}
                className="font-medium text-brand hover:underline"
              >
                View {filteredGallery[activePhotoIndex].departmentName} →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
