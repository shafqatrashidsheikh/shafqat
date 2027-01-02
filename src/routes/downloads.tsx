import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  GraduationCap,
  Layers,
  Microscope,
  Monitor,
  Plane,
  Shirt,
  Sparkles,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { useMemo, useState } from "react";
import collegeHeroImg from "@/assets/college-hero.jpg";
import computerLabStudentsImg from "@/assets/campus/computer-lab-students.jpg";
import microscopeLabImg from "@/assets/campus/microscope-lab.jpg";
import { JKBOTE_PORTAL_URL } from "@/lib/downloads-data";
import { loadDownloadsPageData } from "@/lib/loaders/downloads";
import { safeHrefOr } from "@/lib/security/safe-url";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/downloads")({
  loader: () => loadDownloadsPageData(),
  head: () => ({
    meta: [
      { title: "Downloads & Syllabus — Government Polytechnic for Women, Srinagar" },
      {
        name: "description",
        content:
          "Official JKBOTE semester-wise diploma syllabus PDFs, course materials, curriculum schemes and institute downloads for Government Polytechnic for Women, Srinagar.",
      },
      { property: "og:title", content: "Downloads & Syllabus — GPW Srinagar" },
      { property: "og:url", content: "/downloads" },
    ],
    links: [{ rel: "canonical", href: "/downloads" }],
  }),
  component: DownloadsPage,
});

function getProgrammeIcon(slug: string): LucideIcon {
  switch (slug) {
    case "food-technology":
      return UtensilsCrossed;
    case "travel-tourism":
      return Plane;
    case "garment-technology":
      return Shirt;
    case "textile-technology":
      return Layers;
    case "office-management-computer-applications":
      return Monitor;
    case "computer-engineering":
      return Code2;
    case "medical-lab-technology":
      return Microscope;
    case "electronics-communication-engineering":
      return Cpu;
    default:
      return BookOpen;
  }
}

function DownloadsPage() {
  const { programmes, boardSyllabus, instituteDocs, forms } = Route.useLoaderData();
  const [selectedProgramme, setSelectedProgramme] = useState<string>("all");
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const filteredProgrammes = useMemo(() => {
    if (selectedProgramme === "all") return programmes;
    return programmes.filter((p) => p.slug === selectedProgramme);
  }, [programmes, selectedProgramme]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleExpand = (slug: string) => {
    setExpandedSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <div className="min-h-screen bg-[#F4FAFC]">
      {/* =========================================================================
          HERO BANNER SECTION (Matching the reference design)
          ========================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#E6F5F8] via-[#F6FCFD] to-[#EAF2F8] pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        {/* Subtle Campus Building Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full max-w-2xl opacity-15 mix-blend-multiply"
          style={{
            backgroundImage: `url(${collegeHeroImg})`,
            backgroundPosition: "center right",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            maskImage: "radial-gradient(ellipse at center right, black 30%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse at center right, black 30%, transparent 80%)",
          }}
        />

        {/* Decorative Kashmir Chinar / Leaf SVGs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-10 text-brand/10"
        >
          <svg width="220" height="220" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 0 C60 30 90 40 100 50 C70 60 60 90 50 100 C40 70 10 60 0 50 C30 40 40 10 50 0 Z" />
          </svg>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 text-indigo-400/10"
        >
          <svg width="260" height="260" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 0 C60 30 90 40 100 50 C70 60 60 90 50 100 C40 70 10 60 0 50 C30 40 40 10 50 0 Z" />
          </svg>
        </div>

        <div className="container-page relative z-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Title & Badge */}
            <div className="flex items-start gap-4 sm:gap-5">
              {/* Student Graduation Cap Badge */}
              <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#102A43] to-[#2B3A67] text-white shadow-md sm:size-16">
                <GraduationCap className="size-8 sm:size-9" aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#162744] sm:text-4xl lg:text-5xl">
                  Downloads &amp; Syllabus
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#486581] sm:text-base">
                  Access course materials, syllabus PDFs, and resources for all programmes. Stay
                  updated and download the latest curriculum.
                </p>
              </div>
            </div>

            {/* Slogan on the right */}
            <div className="hidden shrink-0 text-right lg:block">
              <span className="font-display text-base font-bold tracking-wider text-[#2D4B75] uppercase select-none">
                Learn • Innovate • Excel
              </span>
            </div>
          </div>

          {/* PROGRAMME FILTER PILLS (Reference design header pill row) */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5 sm:mt-10 sm:gap-3">
            <button
              type="button"
              onClick={() => setSelectedProgramme("all")}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 shadow-xs sm:text-sm",
                selectedProgramme === "all"
                  ? "bg-[#0B2545] text-white shadow-md ring-2 ring-[#0B2545]/20"
                  : "border border-border/80 bg-white/90 text-[#102A43] hover:bg-white hover:border-brand/40",
              )}
            >
              <Sparkles className="size-4" aria-hidden="true" />
              <span>All Programmes</span>
            </button>

            {programmes.map((p) => {
              const Icon = getProgrammeIcon(p.slug);
              const isSelected = selectedProgramme === p.slug;
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setSelectedProgramme(p.slug)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 shadow-xs sm:text-sm",
                    isSelected
                      ? "bg-[#0B2545] text-white shadow-md ring-2 ring-[#0B2545]/20"
                      : "border border-border/80 bg-white/90 text-[#102A43] hover:bg-white hover:border-brand/40",
                  )}
                >
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <span>{p.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          MAIN "SYLLABUS DOWNLOADS" CONTAINER CARD
          ========================================================================= */}
      <section className="container-page -mt-4 pb-12 sm:-mt-6 sm:pb-16 lg:pb-20">
        <div className="overflow-hidden rounded-[2rem] border border-border/80 bg-white shadow-soft">
          {/* DARK NAVY HEADER STRIP WITH ANGLED PURPLE ACCENT */}
          <div className="flex items-center justify-between bg-[#0A1F36] px-5 py-4 text-white sm:px-7 sm:py-4.5">
            <div className="flex items-center gap-3">
              <span className="grid size-8 place-items-center rounded-lg bg-white/10 text-white">
                <Download className="size-4.5" aria-hidden="true" />
              </span>
              <h2 className="font-display text-lg font-extrabold text-white sm:text-xl">
                Syllabus Downloads
              </h2>
              {/* Angled Purple Ribbon Accent */}
              <div
                aria-hidden="true"
                className="hidden h-6 w-7 -skew-x-12 bg-gradient-to-r from-purple-500 to-indigo-600 sm:block"
              />
            </div>

            <button
              type="button"
              onClick={() => setSelectedProgramme("all")}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 transition-colors hover:text-white sm:text-sm"
            >
              <span>View All</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-5 sm:p-7 lg:p-8">
            {/* DUAL SHOWCASE PHOTOS (Students + Science Lab) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
              <div className="group relative overflow-hidden rounded-2xl border border-border/60 bg-light-blue/20 shadow-xs">
                <img
                  src={computerLabStudentsImg}
                  alt="Female students studying diploma course materials together at Government Polytechnic for Women, Srinagar"
                  width={900}
                  height={500}
                  loading="eager"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 via-navy/30 to-transparent p-4 text-white">
                  <p className="font-display text-sm font-bold sm:text-base">
                    Collaborative Learning &amp; Course Materials
                  </p>
                  <p className="text-xs text-white/80">
                    Comprehensive study notes, practical guidelines and semester syllabi
                  </p>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-2xl border border-border/60 bg-light-blue/20 shadow-xs">
                <img
                  src={microscopeLabImg}
                  alt="Modern laboratory equipment and scientific diagnostic instruments at GPW Srinagar"
                  width={900}
                  height={500}
                  loading="eager"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 via-navy/30 to-transparent p-4 text-white">
                  <p className="font-display text-sm font-bold sm:text-base">
                    State-of-the-Art Practical Laboratories
                  </p>
                  <p className="text-xs text-white/80">
                    Curriculum aligned with Board practical training and industry skills
                  </p>
                </div>
              </div>
            </div>

            {/* PROGRAMME SYLLABUS CARDS (Exact match to reference card style) */}
            <div className="mt-8">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Showing {filteredProgrammes.length} of {programmes.length} Diploma Programmes
                </p>
                {selectedProgramme !== "all" && (
                  <button
                    type="button"
                    onClick={() => setSelectedProgramme("all")}
                    className="text-xs font-semibold text-brand hover:underline"
                  >
                    Reset Filter
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                {filteredProgrammes.map((p) => {
                  const Icon = getProgrammeIcon(p.slug);
                  const isExpanded = expandedSlug === p.slug;

                  return (
                    <article
                      key={p.slug}
                      className={cn(
                        "group flex flex-col justify-between rounded-2xl border bg-white p-5 text-center transition-all duration-300 shadow-xs hover:border-brand/40 hover:shadow-soft",
                        isExpanded ? "border-brand ring-2 ring-brand/15" : "border-border/80",
                      )}
                    >
                      <div>
                        {/* Icon Badge */}
                        <div className="mx-auto mb-3.5 grid size-13 place-items-center rounded-2xl bg-gradient-to-br from-[#EEF7FA] to-[#E2F0F5] text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                          <Icon className="size-6" aria-hidden="true" />
                        </div>

                        {/* Programme Title */}
                        <h3 className="font-display text-base font-extrabold text-navy">
                          {p.name}
                        </h3>

                        {/* Qualification & Year Subtitle */}
                        <div className="mt-2 text-xs leading-relaxed text-muted-foreground">
                          <p className="font-medium text-navy/80">Qualification:</p>
                          <p>3-Year Diploma – 2024-25</p>
                          <p className="font-semibold text-brand">Syllabus</p>
                        </div>
                      </div>

                      {/* Download PDF Pill Button (Exact Purple Pill Styling) */}
                      <div className="mt-5">
                        <button
                          type="button"
                          onClick={() => toggleExpand(p.slug)}
                          aria-expanded={isExpanded}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#5438A8] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-all duration-200 hover:bg-[#432A8A] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5438A8] focus-visible:ring-offset-2"
                        >
                          <Download className="size-3.5" aria-hidden="true" />
                          <span>Download PDF</span>
                          {isExpanded ? (
                            <ChevronUp className="size-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="size-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      {/* EXPANDABLE SEMESTER DRAWER (Preserves all 6 semesters + JKBOTE links!) */}
                      {isExpanded && (
                        <div className="mt-4 border-t border-border/70 pt-4 text-left animate-in fade-in duration-200">
                          <p className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                            Select Semester (1–6):
                          </p>
                          <ul className="mt-2 space-y-1.5">
                            {p.semesters.map((sem) => {
                              const href = safeHrefOr(
                                sem.instituteHref ?? sem.boardHref,
                                JKBOTE_PORTAL_URL,
                              );
                              const fromInstitute = Boolean(sem.instituteHref);

                              return (
                                <li key={sem.semester}>
                                  <a
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group/sem flex items-center justify-between rounded-lg border border-border/60 bg-[#F8FCFD] px-2.5 py-1.5 text-xs font-medium text-navy transition-colors hover:border-brand/40 hover:bg-light-blue/40"
                                  >
                                    <span className="flex items-center gap-1.5">
                                      <CheckCircle2 className="size-3 text-brand" />
                                      <span>Sem {sem.semester}</span>
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5438A8] group-hover/sem:underline">
                                      {fromInstitute ? "PDF" : "JKBOTE"}
                                      <Download className="size-3" />
                                    </span>
                                  </a>
                                </li>
                              );
                            })}
                          </ul>

                          <Link
                            to={p.page}
                            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
                          >
                            <span>Programme details</span>
                            <ArrowRight className="size-3" />
                          </Link>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            JKBOTE OFFICIAL SEMESTER CURRICULUM SECTION (Board links preserved!)
            ========================================================================= */}
        <div className="mt-12 rounded-[2rem] border border-border/80 bg-white p-6 shadow-soft sm:p-8 lg:p-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-xs font-semibold tracking-[0.2em] text-brand uppercase">
                Official Board Curriculum
              </p>
              <h2 className="heading-section mt-1 font-display font-extrabold text-navy">
                JKBOTE Semester Curriculum (All Branches)
              </h2>
            </div>
            <a
              href={JKBOTE_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:text-navy sm:text-sm"
            >
              <span>Visit jkbote.ac.in</span>
              <ExternalLink className="size-3.5" />
            </a>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            The J&amp;K Board of Technical Education publishes comprehensive diploma curriculum PDFs
            by semester. Each multi-branch document covers all affiliated engineering and technology
            disciplines across Jammu &amp; Kashmir.
            {boardSyllabus.fetchedAt
              ? ` (Last synced: ${new Date(boardSyllabus.fetchedAt).toLocaleDateString("en-IN")})`
              : ""}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {boardSyllabus.semesters.map((sem) => (
              <div
                key={sem.semester}
                className="flex items-center justify-between rounded-xl border border-border/70 bg-[#F9FCFD] p-4 transition-all hover:border-brand/40 hover:shadow-xs"
              >
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-brand uppercase">
                    {sem.live ? "Official Live Board Link" : "Verified Board Curriculum"}
                  </p>
                  <h3 className="mt-0.5 font-display text-base font-bold text-navy">{sem.label}</h3>
                  <p className="text-xs text-muted-foreground">Combined Diploma Scheme</p>
                </div>

                <a
                  href={sem.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#5438A8] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#432A8A]"
                >
                  <Download className="size-3.5" />
                  <span>Open PDF</span>
                  <ExternalLink className="size-3" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            INSTITUTE DOCUMENTS & FORMS SECTION (All content preserved!)
            ========================================================================= */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Institute Documents */}
          <div className="rounded-[2rem] border border-border/80 bg-white p-6 shadow-soft sm:p-8">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-light-blue text-brand">
                <FileCheck2 className="size-5" />
              </span>
              <h2 className="font-display text-xl font-extrabold text-navy">Institute Documents</h2>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Key institutional resources, calendars, disclosures, and student welfare documents.
            </p>

            <ul className="mt-5 space-y-3">
              {instituteDocs.map((doc) => (
                <li
                  key={doc.title}
                  className="flex items-center justify-between rounded-xl border border-border/60 bg-[#F9FCFD] p-3.5 transition-colors hover:border-brand/40"
                >
                  <div className="min-w-0 flex-1 pr-3">
                    <h3 className="font-display text-sm font-bold text-navy">{doc.title}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-1">{doc.description}</p>
                  </div>
                  {doc.href && (
                    <Link
                      to={doc.href}
                      {...(doc.hash ? { hash: doc.hash } : {})}
                      className="link-cta shrink-0 text-xs font-semibold"
                    >
                      Open
                      <ArrowRight className="size-3.5" />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Forms & Prospectus */}
          <div className="rounded-[2rem] border border-border/80 bg-white p-6 shadow-soft sm:p-8">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-light-blue text-brand">
                <FileText className="size-5" />
              </span>
              <h2 className="font-display text-xl font-extrabold text-navy">
                Forms &amp; Prospectus
              </h2>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Guidance notes, examination forms, admission prospectus, and office requests.
            </p>

            <ul className="mt-5 space-y-3">
              {forms.map((doc) => (
                <li
                  key={doc.title}
                  className="flex items-center justify-between rounded-xl border border-border/60 bg-[#F9FCFD] p-3.5 transition-colors hover:border-brand/40"
                >
                  <div className="min-w-0 flex-1 pr-3">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-sm font-bold text-navy">{doc.title}</h3>
                      <span className="rounded-md bg-light-blue px-2 py-0.5 text-[10px] font-semibold text-brand">
                        Available
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-1">{doc.description}</p>
                  </div>
                  {doc.href && (
                    <Link
                      to={doc.href}
                      {...(doc.hash ? { hash: doc.hash } : {})}
                      className="link-cta shrink-0 text-xs font-semibold"
                    >
                      View
                      <ArrowRight className="size-3.5" />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SIGNATURE BOTTOM WAVE / BANNER WITH SCROLL-TO-TOP BUTTON
          ========================================================================= */}
      <footer className="relative mt-12 bg-[#091F38] text-white">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
          <p className="font-display text-sm font-semibold tracking-wider text-white/90 uppercase sm:text-base">
            Empowering Women Through Technical Education
          </p>

          {/* Scroll to Top Circle Button (Matching reference bottom right) */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="grid size-10 place-items-center rounded-full bg-[#051324] text-white shadow-md transition-transform hover:-translate-y-1 hover:bg-[#102A43]"
          >
            <ArrowUp className="size-5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
