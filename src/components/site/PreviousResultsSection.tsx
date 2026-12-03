import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  FileText,
  GraduationCap,
  Star,
} from "lucide-react";
import examinationHallStudents from "@/assets/campus/examination-hall-students.jpg";
import { AmpersandText } from "@/components/site/AmpersandText";
import { CAMPUS_IMAGES } from "@/lib/campus-images";
import { safeHrefOr } from "@/lib/security/safe-url";
import type { UpdateItem } from "@/lib/updates-data";
import "./PreviousResultsSection.css";

const JKBOTE_RESULT_URL = "https://jkbote.ac.in/noticeResult.php";

/**
 * Authentic student activity imagery in the background of each card:
 * - 1st card: Students appearing in examination hall at GPW Srinagar
 * - 2nd card: Students conducting experiments in electronics lab
 * - 3rd card: Students studying in library reading hall
 */
const CARD_IMAGES = [
  {
    src: examinationHallStudents,
    alt: "Students appearing in examination at Government Polytechnic for Women Srinagar",
    position: "center 45%",
  },
  {
    src: CAMPUS_IMAGES.electronicsLabStudents,
    alt: "Female students conducting practical training in laboratory at Government Polytechnic for Women Srinagar",
    position: "center 30%",
  },
  {
    src: CAMPUS_IMAGES.libraryReading,
    alt: "Students studying in reading hall of institute library at Government Polytechnic for Women Srinagar",
    position: "center 48%",
  },
] as const;

function extractResultDetails(title: string): {
  badge: string;
  subtitle: string;
  session: string;
  semester: string;
  status: string;
} {
  const lower = title.toLowerCase();

  let session = "2026";
  const yearMatch = title.match(/20\d\d/);
  if (yearMatch) session = yearMatch[0]!;

  let semester = "Diploma";
  if (/2nd\s*and\s*4th|2nd.*4th|4th.*2nd/i.test(lower)) {
    semester = "2nd & 4th";
  } else if (/2nd/i.test(lower)) {
    semester = "2nd Sem";
  } else if (/4th/i.test(lower)) {
    semester = "4th Sem";
  } else if (/annual/i.test(lower)) {
    semester = "Annual";
  } else if (/lateral/i.test(lower)) {
    semester = "Lateral";
  }

  let badge = "Gazette";
  let subtitle = "Official Board Examination Gazette & Score Sheets";

  if (/re-?evaluation/i.test(lower)) {
    badge = "Re-Evaluation";
    subtitle = "Re-evaluation & revised score sheet notification";
  } else if (/scvt/i.test(lower)) {
    badge = "SCVT Annual";
    subtitle = "State Council for Vocational Training declaration";
  } else if (/semester/i.test(lower)) {
    badge = "Semester";
    subtitle = "Regular semester examination score gazette & grade records";
  }

  return {
    badge,
    subtitle,
    session,
    semester,
    status: "Declared",
  };
}

type PreviousResultsSectionProps = {
  resultItems: UpdateItem[];
};

export function PreviousResultsSection({ resultItems }: PreviousResultsSectionProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<Record<string, boolean>>({});

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section aria-labelledby="previous-results-heading" className="space-y-5">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-1">
        <div className="flex items-center gap-3">
          <span className="inline-flex size-10 items-center justify-center rounded-xl bg-white/90 text-navy shadow-xs ring-1 ring-[#c4d4ee]">
            <BarChart3 className="size-5 text-brand" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="previous-results-heading"
              className="font-brand text-2xl font-bold tracking-tight text-navy sm:text-[1.625rem]"
            >
              Previous Results
            </h2>
            <p className="text-xs font-medium text-[#47607e] sm:text-sm">
              Touch or click any card to highlight details or open the official JKBOTE notification
            </p>
          </div>
        </div>

        <a
          href={JKBOTE_RESULT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#17365d] to-[#234d8c] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(23,54,93,0.65)] transition-all motion-safe:hover:-translate-y-0.5 hover:from-[#132c4c] hover:to-[#1d4278] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          View All Results
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </div>

      {resultItems.length === 0 ? (
        <div className="rounded-[1.75rem] border border-dashed border-border bg-white/90 p-10 text-center shadow-soft">
          <p className="font-display text-lg font-bold text-navy">
            Result notices will appear here once published by JKBOTE.
          </p>
          <a
            href={JKBOTE_RESULT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary mt-5 inline-flex"
          >
            Check JKBOTE Results
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {resultItems.map((item, idx) => {
            const isSelected = selectedId === item.id;
            const isBookmarked = Boolean(bookmarkedIds[item.id]);
            const image = CARD_IMAGES[idx % CARD_IMAGES.length]!;
            const details = extractResultDetails(item.title);
            const resultHref = safeHrefOr(item.fileUrl, JKBOTE_RESULT_URL);

            return (
              <article
                key={item.id}
                data-selected={isSelected ? "true" : "false"}
                className="pr-card group"
              >
                {/* Background image in upper portion of card, fading into solid white up to the grey text */}
                <div aria-hidden="true" className="pr-card__bg">
                  <img
                    src={image.src}
                    alt=""
                    width={640}
                    height={360}
                    className="size-full object-cover"
                    style={{ objectPosition: image.position }}
                    loading="lazy"
                  />
                  <div className="pr-card__fade" />
                </div>

                {/* Top Corner Controls (over the image) */}
                <div className="pr-card__topbar">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-navy shadow-xs backdrop-blur-sm border border-white/60">
                    <GraduationCap className="size-3 text-brand" aria-hidden="true" />
                    {details.badge}
                  </span>

                  <button
                    type="button"
                    aria-label={isBookmarked ? "Remove bookmark" : "Bookmark this result"}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleBookmark(item.id);
                    }}
                    className="pr-card__bookmark"
                  >
                    <Bookmark
                      className={`size-3.5 transition-colors ${
                        isBookmarked ? "fill-[#17365d] text-[#17365d]" : "text-[#47607e]"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {/* Card Content: Title sits over the softly fading photo, subtitle (grey text) sits where fade meets white */}
                <div className="relative z-1 flex flex-1 flex-col justify-between gap-3 pt-12 px-4 pb-4 sm:px-5">
                  <div className="space-y-1.5">
                    {/* Title with full card selection click overlay */}
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() =>
                        setSelectedId((prev) => (prev === item.id ? null : item.id))
                      }
                      className="pr-card__select-trigger"
                    >
                      <h3 className="font-brand line-clamp-2 text-[16px] font-bold leading-snug text-navy sm:text-[17px]">
                        <AmpersandText>{item.title}</AmpersandText>
                      </h3>
                    </button>

                    {/* Short subtitle description (the grey text, where fade smoothly completes into white) */}
                    <p className="line-clamp-1 text-xs font-medium text-slate-500">
                      {details.subtitle}
                    </p>

                    {/* Small icons & metadata row */}
                    <div className="flex items-center justify-between gap-2 pt-1 text-[11.5px] text-slate-500">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#1a437e]">
                        <FileText className="size-3 text-brand" aria-hidden="true" />
                        GPW Srinagar • {item.source}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#eef4ff] px-2 py-0.5 text-[10.5px] font-bold text-[#1a437e] ring-1 ring-[#cde0fa]">
                        <CheckCircle2 className="size-3 text-emerald-600" aria-hidden="true" />
                        Official
                      </span>
                    </div>
                  </div>

                  {/* Bottom 3-column stats + Action Button on solid white base */}
                  <div className="flex items-center justify-between gap-2.5 border-t border-slate-100 pt-3">
                    {/* 3 stats columns separated by vertical hairline dividers */}
                    <div className="flex items-center divide-x divide-slate-200 text-left">
                      <div className="pr-2.5 sm:pr-3">
                        <div className="flex items-center gap-1 text-xs font-bold text-navy sm:text-sm">
                          <Star className="size-3 fill-amber-400 text-amber-400" aria-hidden="true" />
                          {details.session}
                        </div>
                        <div className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                          Session
                        </div>
                      </div>

                      <div className="px-2.5 sm:px-3">
                        <div className="max-w-[75px] truncate text-xs font-bold text-navy sm:text-sm">
                          {details.semester}
                        </div>
                        <div className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                          Sem
                        </div>
                      </div>

                      <div className="pl-2.5 sm:pl-3">
                        <div className="text-xs font-bold text-emerald-700 sm:text-sm">
                          {details.status}
                        </div>
                        <div className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                          Status
                        </div>
                      </div>
                    </div>

                    {/* Prominent rounded action button */}
                    <a
                      href={resultHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setSelectedId(item.id)}
                      className="pr-card__cta inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#17365d] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#102744] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:px-4 sm:py-2 sm:text-[13px]"
                    >
                      View Result
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
