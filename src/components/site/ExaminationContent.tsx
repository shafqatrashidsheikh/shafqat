import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bell,
  BookOpenText,
  Calendar,
  CalendarDays,
  CheckCircle2,
  ClipboardEdit,
  Clock3,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  HelpCircle,
  Hourglass,
  Link2,
  Megaphone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AmpersandText } from "@/components/site/AmpersandText";
import { PreviousResultsSection } from "@/components/site/PreviousResultsSection";
import { CAMPUS_IMAGES } from "@/lib/campus-images";
import { JKBOTE_PORTAL_URL } from "@/lib/downloads-data";
import { safeHrefOr } from "@/lib/security/safe-url";
import { JKBOTE_NOTICES_URL, type UpdateItem } from "@/lib/updates-data";
import { cn } from "@/lib/utils";
import "./ExaminationContent.css";

const JKBOTE_EXAM_NOTICES_URL = "https://jkbote.ac.in/noticeExam.php";
const JKBOTE_DATESHEET_URL = "https://jkbote.ac.in/noticeDatesheet.php";
const JKBOTE_RESULT_URL = "https://jkbote.ac.in/noticeResult.php";

type ExaminationContentProps = {
  scheduleItems: UpdateItem[];
  resultItems: UpdateItem[];
  latestExamDate: string | null;
  syncLabel: string;
  liveOk: boolean;
};

type ExamStatusMeta = {
  label: string;
  className: string;
  icon: LucideIcon;
};

function getExamStatus(item: UpdateItem): ExamStatusMeta {
  const title = item.title.toLowerCase();
  if (/result|re-?evaluation|gazette/i.test(title)) {
    return {
      label: "Ongoing",
      className: "border border-emerald-300 bg-emerald-50 text-emerald-800",
      icon: CheckCircle2,
    };
  }
  if (/date\s*sheet|datesheet|practical|backlog|schedule/i.test(title)) {
    return {
      label: "Upcoming",
      className: "border border-violet-300 bg-violet-50 text-[#5239b5]",
      icon: Hourglass,
    };
  }
  return {
    label: "Notified",
    className: "border border-blue-300 bg-[#e8f0fe] text-[#1c4b96]",
    icon: Clock3,
  };
}

function getCourseScope(item: UpdateItem): string {
  if (/\bscvt\b/i.test(item.title)) return "SCVT / Polytechnic";
  if (item.source === "JKBOTE") return "Diploma / Polytechnic";
  return item.source;
}

type QuickLinkDef = {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  to?: "/student" | "/downloads" | "/updates/notices" | "/contact";
  hash?: string;
  externalHref?: string;
};

const QUICK_LINKS: readonly QuickLinkDef[] = [
  {
    title: "Exam Schedule",
    subtitle: "Check upcoming exams & date sheets",
    icon: Calendar,
    externalHref: JKBOTE_DATESHEET_URL,
  },
  {
    title: "Result Portal",
    subtitle: "View official JKBOTE results",
    icon: FileText,
    externalHref: JKBOTE_RESULT_URL,
  },
  {
    title: "Admit Card",
    subtitle: "Exam portal & board circulars",
    icon: Download,
    externalHref: JKBOTE_EXAM_NOTICES_URL,
  },
  {
    title: "Answer Key",
    subtitle: "Schemes & official circulars",
    icon: ClipboardEdit,
    to: "/downloads",
  },
  {
    title: "Notifications",
    subtitle: "Latest examination updates",
    icon: Bell,
    to: "/updates/notices",
    hash: "examination",
  },
  {
    title: "Helpline",
    subtitle: "Get exam cell help & support",
    icon: HelpCircle,
    to: "/contact",
  },
];

function SectionPillLink({
  label,
  to,
  hash,
  externalHref,
}: {
  label: string;
  to?: "/updates/notices" | "/downloads";
  hash?: string;
  externalHref?: string;
}) {
  const classes =
    "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#17365d] to-[#234d8c] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(23,54,93,0.65)] transition-all motion-safe:hover:-translate-y-0.5 hover:from-[#132c4c] hover:to-[#1d4278] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

  if (externalHref) {
    return (
      <a
        href={safeHrefOr(externalHref, JKBOTE_NOTICES_URL)}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {label}
        <ArrowRight className="size-4" aria-hidden="true" />
      </a>
    );
  }

  return (
    <Link
      to={to ?? "/updates/notices"}
      {...(hash ? { hash } : {})}
      className={classes}
    >
      {label}
      <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  );
}

function LeafAccent({ side }: { side: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 120 260"
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute hidden w-32 text-[#7393d8]/45 select-none lg:block",
        side === "left" ? "top-80 -left-5" : "top-32 -right-5 -scale-x-100",
      )}
    >
      <path
        fill="currentColor"
        d="M12 240c30-60 58-120 82-190-28 18-52 44-68 78 14-44 40-86 78-114-6 50-26 102-56 146 22-18 46-28 72-32-30 34-64 72-108 112Z"
      />
    </svg>
  );
}

export function ExaminationContent({
  scheduleItems,
  resultItems,
  latestExamDate,
  syncLabel,
  liveOk,
}: ExaminationContentProps) {
  return (
    <div className="relative overflow-x-clip bg-gradient-to-b from-[#e4ecfb] via-[#d7e2f7] to-[#e2ebfb]">
      <LeafAccent side="left" />
      <LeafAccent side="right" />

      {/* Hero Banner */}
      <section className="relative flex min-h-[240px] items-center overflow-hidden border-b border-[#c5d4ee]/80 bg-gradient-to-r from-[#eef3fc] via-[#e4ecfb] to-[#dbe6fa] sm:min-h-[280px] md:min-h-[330px]">
        {/* Decorative background curves */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 size-80 rounded-full bg-gradient-to-br from-[#b8ccf2]/45 to-[#cbbdf3]/35 blur-3xl"
        />
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full opacity-55 sm:h-12"
        >
          <path
            fill="#d9e4f8"
            d="M0,72 C380,10 1060,24 1440,68 L1440,90 L0,90 Z"
          />
        </svg>

        {/* College building background photograph — clearly visible on right & responsive */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden md:inset-y-0 md:right-0 md:left-auto md:w-[60%]"
          aria-hidden="true"
        >
          <img
            src={CAMPUS_IMAGES.main}
            alt=""
            width={1200}
            height={640}
            className="size-full object-cover object-[center_35%] opacity-25 md:opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#eef3fc] via-[#eef3fc]/85 via-30% to-transparent md:from-[#e9effb] md:via-[#e9effb]/55 md:via-28% md:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#dde7fa]/75 via-transparent to-transparent md:from-[#dce6f9]/45" />
        </div>

        <div className="container-page relative z-10 py-9 sm:py-11 md:py-14">
          <div className="flex items-center justify-between gap-8">
            <div className="min-w-0 max-w-2xl rounded-2xl bg-white/55 p-4 backdrop-blur-[2px] md:bg-transparent md:p-0 md:backdrop-blur-none">
              <h1 className="font-brand text-[clamp(2rem,3.4vw+1rem,3.25rem)] font-bold leading-[1.12] tracking-tight text-navy">
                Examination &amp;{" "}
                <span className="text-[#4c38b2]">Results</span>
              </h1>
              <p className="mt-3 max-w-xl text-pretty text-base font-medium leading-relaxed text-[#253e5e] sm:text-[1.0625rem]">
                Stay updated with the latest examination notices, results and important information
                from Government Polytechnic for Women.
              </p>
            </div>

            <div
              className="hidden shrink-0 rounded-full bg-white/80 p-5 text-navy shadow-[0_12px_28px_-10px_rgba(23,54,93,0.28)] ring-1 ring-[#c5d4ee] backdrop-blur-xs md:flex"
              aria-hidden="true"
            >
              <GraduationCap className="size-16 text-navy" strokeWidth={1.65} />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container-page relative z-10 space-y-12 py-10 sm:space-y-14 sm:py-12 md:py-14">
        {/* 1. Examination Notices Panel */}
        <section
          aria-labelledby="exam-notices-heading"
          className="rounded-[1.75rem] border border-[#c8d7f0] bg-white/90 p-5 shadow-[0_16px_38px_-16px_rgba(23,54,93,0.18)] backdrop-blur-xs sm:p-7 md:p-8"
        >
          {/* Examination Notices Header Bar (High visibility, matching reference design) */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#132d52] via-[#1b4377] to-[#24529a] p-3.5 sm:p-4 shadow-sm">
            {/* Subtle purple accent light on the right */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-36 w-28 bg-gradient-to-r from-transparent via-[#6e48db]/35 to-transparent -skew-x-12 hidden md:block"
            />

            <div className="relative flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/30 shadow-xs">
                  <Megaphone className="size-5 text-white" aria-hidden="true" />
                </span>
                <h2
                  id="exam-notices-heading"
                  className="font-brand text-xl font-bold tracking-tight text-white drop-shadow-xs sm:text-2xl"
                >
                  Examination Notices
                </h2>
              </div>

              <SectionPillLink
                label="View All Notices"
                to="/updates/notices"
                hash="examination"
              />
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <Link
              to="/updates/notices"
              hash="examination"
              className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <article className="flex min-h-[96px] flex-col gap-4 rounded-2xl border border-[#c6d6ef] bg-gradient-to-r from-white via-[#f7faff] to-[#eef3fd] p-5 shadow-[0_6px_18px_-10px_rgba(23,54,93,0.14)] transition-all motion-safe:group-hover:-translate-y-0.5 group-hover:border-brand group-hover:shadow-raised sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-6">
                <div className="flex min-w-0 items-start gap-4 sm:items-center">
                  <span className="inline-flex shrink-0 items-center rounded-full bg-gradient-to-r from-[#e9e3ff] to-[#dfd5ff] px-4 py-1.5 text-xs font-bold text-[#4a36ad] ring-1 ring-[#cfc2fa] sm:text-sm">
                    New
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold text-navy sm:text-[1.1875rem]">
                      All Examination Notices
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#354c68] sm:text-[0.9375rem]">
                      Date sheets, forms, practicals and related Board circulars.
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-4 border-t border-[#d6e2f5] pt-3 sm:justify-end sm:border-t-0 sm:pt-0">
                  <div className="flex items-center gap-3 text-left sm:text-right">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#e3ecfc] text-navy ring-1 ring-[#c8d8f2]">
                      <Calendar className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#47607e]">Latest Update</p>
                      <p className="text-sm font-bold text-navy sm:text-base">
                        {latestExamDate ?? "Official Board feed"}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#e6eefc] text-navy transition-colors group-hover:bg-navy group-hover:text-white">
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </article>
            </Link>

            <a
              href={safeHrefOr(JKBOTE_PORTAL_URL, JKBOTE_NOTICES_URL)}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <article className="flex min-h-[96px] flex-col gap-4 rounded-2xl border border-[#c6d6ef] bg-gradient-to-r from-white via-[#f7faff] to-[#eef3fd] p-5 shadow-[0_6px_18px_-10px_rgba(23,54,93,0.14)] transition-all motion-safe:group-hover:-translate-y-0.5 group-hover:border-brand group-hover:shadow-raised sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-6">
                <div className="flex min-w-0 items-start gap-4 sm:items-center">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2a60bb] to-[#194083] text-white shadow-sm">
                    <BookOpenText className="size-6" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold text-navy sm:text-[1.1875rem]">
                      JKBOTE Board Portal
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#354c68] sm:text-[0.9375rem]">
                      Date-level examination and result services on the official JKBOTE website.
                    </p>
                  </div>
                </div>

                <span className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-[#b7cae8] bg-white px-5 py-2 text-sm font-semibold text-navy shadow-xs transition-colors group-hover:border-brand group-hover:bg-navy group-hover:text-white sm:self-center">
                  Visit JKBOTE
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </article>
            </a>
          </div>
        </section>

        {/* 2. Latest Exam & Result Dates Table */}
        <section aria-labelledby="exam-dates-heading" className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 px-1">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-white/90 text-navy shadow-xs ring-1 ring-[#c4d4ee]">
                <CalendarDays className="size-5 text-brand" aria-hidden="true" />
              </span>
              <h2
                id="exam-dates-heading"
                className="font-brand text-2xl font-bold tracking-tight text-navy sm:text-[1.625rem]"
              >
                Latest Exam &amp; Result Dates
              </h2>
            </div>

            <SectionPillLink
              label="View Full Schedule"
              externalHref={JKBOTE_EXAM_NOTICES_URL}
            />
          </div>

          <div className="rounded-[1.75rem] border border-[#c8d7f0] bg-white/95 p-4 shadow-[0_16px_38px_-16px_rgba(23,54,93,0.18)] sm:p-6">
            {scheduleItems.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border bg-light-blue/35 p-10 text-center">
                <p className="font-display text-lg font-bold text-navy">No exam notices loaded yet.</p>
                <p className="mt-2 text-sm font-medium text-[#354c68]">
                  When JKBOTE publishes date sheets or results, they appear here automatically.
                </p>
              </div>
            ) : (
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="exam-dates-heading"
                className="exam-dates-table-wrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <table className="exam-dates-table">
                  <caption className="sr-only">
                    Latest JKBOTE examination notices, dates and current status
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Examination</th>
                      <th scope="col">Class / Course</th>
                      <th scope="col">Date</th>
                      <th scope="col">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scheduleItems.map((item) => {
                      const status = getExamStatus(item);
                      const StatusIcon = status.icon;
                      const href = safeHrefOr(item.fileUrl, JKBOTE_NOTICES_URL);

                      return (
                        <tr key={item.id}>
                          <th scope="row">
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/link inline-flex items-start gap-2 text-left text-[0.9375rem] font-semibold text-navy transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:text-base"
                            >
                              <span className="leading-snug">
                                <AmpersandText>{item.title}</AmpersandText>
                              </span>
                              <ExternalLink
                                className="mt-1 size-3.5 shrink-0 text-[#47607e] opacity-75 transition-opacity group-hover/link:text-brand group-hover/link:opacity-100"
                                aria-hidden="true"
                              />
                            </a>
                          </th>
                          <td className="whitespace-nowrap font-medium text-[#354c68]">
                            {getCourseScope(item)}
                          </td>
                          <td className="whitespace-nowrap font-semibold text-navy">{item.date}</td>
                          <td>
                            <span
                              className={cn(
                                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold whitespace-nowrap sm:text-sm",
                                status.className,
                              )}
                            >
                              <StatusIcon className="size-4 shrink-0" aria-hidden="true" />
                              {status.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <p className="flex flex-wrap items-center justify-between gap-2 px-1 text-sm font-medium text-[#354c68]">
            <span>{liveOk ? syncLabel : "Official JKBOTE exam & datesheet feed"}</span>
            <a
              href={JKBOTE_EXAM_NOTICES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand underline-offset-2 hover:underline"
            >
              Open JKBOTE exam circulars ↗
            </a>
          </p>
        </section>

        {/* 3. Previous Results */}
        <PreviousResultsSection resultItems={resultItems} />

        {/* 4. Quick Links */}
        <section
          aria-labelledby="exam-quick-links-heading"
          className="rounded-[1.75rem] border border-[#c8d7f0] bg-white/90 p-5 shadow-[0_16px_38px_-16px_rgba(23,54,93,0.18)] backdrop-blur-xs sm:p-7 md:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#e8effc] text-navy ring-1 ring-[#c4d4ee]">
                <Link2 className="size-5 text-brand" aria-hidden="true" />
              </span>
              <h2
                id="exam-quick-links-heading"
                className="font-brand text-2xl font-bold tracking-tight text-navy sm:text-[1.625rem]"
              >
                Quick Links
              </h2>
            </div>

            <SectionPillLink label="Explore More" to="/downloads" />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {QUICK_LINKS.map((item) => {
              const Icon = item.icon;
              const inner = (
                <article className="flex h-full min-h-[96px] items-center gap-4 rounded-2xl border border-[#c3d4ef] bg-gradient-to-br from-[#f4f7fe] via-[#ebf1fc] to-[#e3ecfb] p-5 shadow-[0_4px_14px_-8px_rgba(23,54,93,0.14)] transition-all motion-safe:group-hover:-translate-y-0.5 group-hover:border-brand group-hover:from-[#edf3fd] group-hover:to-[#dce7fa] group-hover:shadow-soft sm:p-6">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/90 text-navy shadow-2xs ring-1 ring-[#c5d5ef] transition-colors group-hover:bg-navy group-hover:text-white">
                    <Icon className="size-6" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-navy sm:text-[1.0625rem]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#354c68]">{item.subtitle}</p>
                  </div>
                </article>
              );

              if (item.externalHref) {
                return (
                  <a
                    key={item.title}
                    href={safeHrefOr(item.externalHref, JKBOTE_NOTICES_URL)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    {inner}
                  </a>
                );
              }

              return (
                <Link
                  key={item.title}
                  to={item.to ?? "/downloads"}
                  {...(item.hash ? { hash: item.hash } : {})}
                  className="group block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  {inner}
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      {/* Curved navy motto arch transitioning seamlessly into the global institutional footer */}
      <div className="relative mt-4">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block h-11 w-full sm:h-16"
        >
          <path
            fill="var(--deep-blue)"
            d="M0,64 C360,4 1080,4 1440,64 L1440,72 L0,72 Z"
          />
        </svg>
        <div className="bg-[var(--deep-blue)] px-4 pt-1 pb-6 text-center text-white">
          <div className="container-page flex max-w-4xl items-center justify-center gap-4">
            <span className="hidden h-px flex-1 bg-white/25 sm:block" aria-hidden="true" />
            <p className="font-brand text-base italic tracking-wide text-white/95 sm:text-lg">
              Empowering Women Through Technical Education
            </p>
            <span className="hidden h-px flex-1 bg-white/25 sm:block" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
