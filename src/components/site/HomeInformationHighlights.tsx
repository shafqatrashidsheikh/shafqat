import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Bell,
  BookOpen,
  Building2,
  CalendarDays,
  ClipboardCheck,
  FolderTree,
  GraduationCap,
  LogIn,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";

type CategoryId = "all" | "academics" | "admissions" | "campus";

type HighlightItem = {
  id: string;
  title: string;
  category: string;
  categoryGroup: CategoryId;
  description: string;
  to: string;
  icon: LucideIcon;
  badge?: string;
  primary?: boolean;
};

const HIGHLIGHTS: HighlightItem[] = [
  {
    id: "notifications",
    title: "Latest Notifications",
    category: "Updates & Circulars",
    categoryGroup: "admissions",
    description: "Official circulars, board orders, tender notices, and institution notifications.",
    to: "/updates/notices",
    icon: Bell,
    badge: "Live",
    primary: true,
  },
  {
    id: "admissions",
    title: "Admissions 2026",
    category: "New Admissions",
    categoryGroup: "admissions",
    description:
      "Eligibility criteria, application procedure, seat matrix, and admission guidelines.",
    to: "/admissions",
    icon: GraduationCap,
    badge: "Open",
    primary: true,
  },
  {
    id: "academic-calendar",
    title: "Academic Calendar",
    category: "Academics",
    categoryGroup: "academics",
    description:
      "Semester dates, examination windows, practical schedules, and official holiday list.",
    to: "/academic-calendar",
    icon: CalendarDays,
  },
  {
    id: "examination",
    title: "Exam Link & Results",
    category: "Examinations",
    categoryGroup: "academics",
    description:
      "JKBOTE examination forms, datesheets, admit cards, and published semester results.",
    to: "/examination",
    icon: ClipboardCheck,
    badge: "JKBOTE",
  },
  {
    id: "departments",
    title: "Departments",
    category: "Diploma Programmes",
    categoryGroup: "academics",
    description: "Eight official 3-year full-time diploma engineering and technology programmes.",
    to: "/academics",
    icon: BookOpen,
    badge: "8 Wings",
  },
  {
    id: "faculty",
    title: "Faculty & Staff",
    category: "Directory",
    categoryGroup: "academics",
    description: "Directory of academic faculty members, heads of department, and office staff.",
    to: "/faculty",
    icon: Users,
  },
  {
    id: "campus",
    title: "Campus & Gallery",
    category: "Infrastructure",
    categoryGroup: "campus",
    description: "Interactive photo tour of laboratories, smart classrooms, library, and hostel.",
    to: "/campus",
    icon: Building2,
    badge: "Photo Tour",
  },
  {
    id: "activities",
    title: "Activities & Events",
    category: "Student Life",
    categoryGroup: "campus",
    description:
      "Technical workshops, seminars, cultural events, innovation activities, and clubs.",
    to: "/updates/events",
    icon: Sparkles,
  },
  {
    id: "student-login",
    title: "Student Login",
    category: "Portal Access",
    categoryGroup: "campus",
    description: "Sign in to student portal for attendance records, academic profile, and marks.",
    to: "/login",
    icon: LogIn,
    badge: "Portal",
    primary: true,
  },
  {
    id: "directory",
    title: "Site Directory",
    category: "Quick Index",
    categoryGroup: "campus",
    description:
      "Complete navigation index, syllabus downloads, RTI disclosures, and contact info.",
    to: "/downloads",
    icon: FolderTree,
  },
];

const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "all", label: "All Highlights" },
  { id: "admissions", label: "Admissions & Notices" },
  { id: "academics", label: "Academics & Exams" },
  { id: "campus", label: "Campus & Services" },
];

export function HomeInformationHighlights() {
  const [activeTab, setActiveTab] = useState<CategoryId>("all");

  const filteredItems = useMemo(() => {
    if (activeTab === "all") return HIGHLIGHTS;
    return HIGHLIGHTS.filter((item) => item.categoryGroup === activeTab);
  }, [activeTab]);

  return (
    <section
      aria-labelledby="highlights-heading"
      className="section-misty pb-10 pt-4 sm:pb-12 sm:pt-6 lg:pb-14"
    >
      <div className="container-page">
        {/* SECTION HEADER */}
        <div
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
          data-motion-from="up"
        >
          <div className="max-w-2xl">
            <p className="font-display text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              Quick Navigation
            </p>
            <h2
              id="highlights-heading"
              className="heading-section mt-2 font-display font-extrabold text-navy"
            >
              Home Page Information Highlights
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Quick access to official notifications, academic portals, departments, admissions, and
              student services.
            </p>
          </div>

          {/* CATEGORY FILTER BUTTONS */}
          <div
            role="tablist"
            aria-label="Filter highlights by category"
            className="flex flex-wrap gap-1.5 rounded-xl border border-border/60 bg-surface-white/80 p-1 shadow-xs"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeTab === cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-150",
                  activeTab === cat.id
                    ? "bg-brand text-white shadow-xs"
                    : "text-muted-foreground hover:bg-light-blue/60 hover:text-navy",
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* HIGHLIGHTS GRID */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {filteredItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                to={item.to}
                className={cn(
                  "group relative flex flex-col justify-between rounded-2xl border border-border/80 bg-surface-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-brand/40 hover:shadow-soft",
                  item.primary &&
                    "border-brand/30 bg-gradient-to-b from-light-blue/20 to-surface-white",
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "grid size-10 place-items-center rounded-xl bg-light-blue text-brand transition-colors duration-200 group-hover:bg-brand group-hover:text-white",
                        item.primary && "bg-brand/15 text-brand",
                      )}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>

                    {item.badge ? (
                      <span className="rounded-full bg-light-blue px-2.5 py-0.5 text-[11px] font-semibold text-brand">
                        {item.badge}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-4 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-navy transition-colors group-hover:text-brand">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-1 text-xs font-semibold text-brand group-hover:text-navy">
                  <span>Explore</span>
                  <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
