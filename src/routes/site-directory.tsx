import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award,
  Bell,
  BellRing,
  BookOpen,
  Briefcase,
  BriefcaseBusiness,
  Building,
  Building2,
  Calendar,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  CircuitBoard,
  ClipboardCheck,
  Coins,
  Cpu,
  Download,
  FileCheck,
  FileSpreadsheet,
  FileText,
  FlaskConical,
  FolderTree,
  GraduationCap,
  Headphones,
  HeartHandshake,
  Home,
  Image,
  Landmark,
  Layers,
  Library,
  Lock,
  LogIn,
  MapPin,
  Microscope,
  Monitor,
  Newspaper,
  Plane,
  School,
  Search,
  ShieldCheck,
  Shirt,
  UserPlus,
  Users,
  Wrench,
  X,
  ArrowUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { splitHref } from "@/lib/contextual-return";
import { INSTITUTE } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/site-directory")({
  head: () => ({
    meta: [
      { title: "Site Directory & Sitemap — GPW Srinagar" },
      {
        name: "description",
        content: `Comprehensive index and navigation directory of all departments, programmes, facilities, and portals at ${INSTITUTE.name}.`,
      },
      { property: "og:title", content: "Site Directory — GPW Srinagar" },
      { property: "og:url", content: "/site-directory" },
    ],
    links: [{ rel: "canonical", href: "/site-directory" }],
  }),
  component: SiteDirectoryPage,
});

type DirectoryItem = {
  title: string;
  href: string;
  description: string;
  icon: LucideIcon;
  badge?: string;
};

type DirectoryCategory = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  items: DirectoryItem[];
};

const DIRECTORY_CATEGORIES: DirectoryCategory[] = [
  {
    id: "institute",
    title: "Institute & Governance",
    description: "Administrative profile, leadership, history, and statutory public disclosures",
    icon: Landmark,
    items: [
      {
        title: "About the Institute",
        href: "/about",
        description:
          "Institutional legacy since 1986, vision, campus milestones, and key achievements.",
        icon: Building2,
        badge: "Official",
      },
      {
        title: "Principal's Message",
        href: "/principal-message",
        description:
          "Official address from the Principal on technical education and women's empowerment.",
        icon: Award,
      },
      {
        title: "Mandatory Disclosures",
        href: "/mandatory-disclosures",
        description:
          "AICTE statutory compliance filings, faculty numbers, infrastructure, and public records.",
        icon: FileCheck,
        badge: "AICTE",
      },
      {
        title: "Right to Information (RTI)",
        href: "/rti",
        description:
          "RTI Act guidance, designated Public Information Officers, and filing procedures.",
        icon: FileText,
        badge: "Statutory",
      },
      {
        title: "Contact & Location",
        href: "/contact",
        description:
          "Campus address at Bemina Srinagar, administrative phone desk, and official email.",
        icon: MapPin,
      },
      {
        title: "Website Policy",
        href: "/website-policy",
        description:
          "Content management guidelines, copyright protection, and official hyperlinking terms.",
        icon: ShieldCheck,
      },
      {
        title: "Privacy Policy",
        href: "/privacy-policy",
        description:
          "Information safety measures, student data handling, and digital privacy standards.",
        icon: Lock,
      },
    ],
  },
  {
    id: "admissions",
    title: "Admissions & Enrolment",
    description:
      "Admission procedures, eligibility criteria, required documents, and fee structures",
    icon: GraduationCap,
    items: [
      {
        title: "Admissions Central Hub",
        href: "/admissions",
        description:
          "Central guidelines, 240 sanctioned seats, entrance procedures, and department seat matrices.",
        icon: GraduationCap,
        badge: "Admissions Hub",
      },
      {
        title: "Eligibility & Qualifying Criteria",
        href: "/admissions#eligibility",
        description:
          "10th standard matriculation requirements for 3-year diplomas and 12th criteria for MLT.",
        icon: CheckCircle2,
      },
      {
        title: "Application Process",
        href: "/admissions#application-process",
        description:
          "Step-by-step guidance on registration, online form submission, and JKBOTE counseling.",
        icon: FileSpreadsheet,
      },
      {
        title: "Important Dates & Schedules",
        href: "/admissions#important-dates",
        description:
          "Counseling rounds, document verification windows, and semester admission timetables.",
        icon: CalendarClock,
      },
      {
        title: "Required Documents",
        href: "/admissions#required-documents",
        description:
          "Marks certificates, category documents, domicile proof, and registration paperwork.",
        icon: ClipboardCheck,
      },
      {
        title: "Fee Structure",
        href: "/admissions#fee-information",
        description:
          "Government-approved tuition, examination dues, institutional funds, and deposits.",
        icon: Coins,
      },
      {
        title: "Admission Notices",
        href: "/updates/notices#admissions",
        description: "Live admission notifications, merit lists, and seat allotment circulars.",
        icon: BellRing,
      },
    ],
  },
  {
    id: "academics",
    title: "Academics & Examination",
    description:
      "Curricular frameworks, evaluation schedules, academic resources, and career pathways",
    icon: BookOpen,
    items: [
      {
        title: "Academic Programmes",
        href: "/academics",
        description:
          "AICTE-approved 3-year engineering and non-engineering technical diploma disciplines.",
        icon: BookOpen,
        badge: "Curriculum",
      },
      {
        title: "Examination & Results Portal",
        href: "/examination",
        description:
          "Board examination notifications, semester datesheets, and previous result archives.",
        icon: Award,
        badge: "Results",
      },
      {
        title: "Syllabus & Downloads",
        href: "/downloads",
        description:
          "Prescribed curriculum PDFs, course schemes, official application forms, and prospectuses.",
        icon: Download,
      },
      {
        title: "Academic Calendar",
        href: "/academic-calendar",
        description:
          "Semester teaching schedules, internal assessment dates, and vacation periods.",
        icon: CalendarDays,
      },
      {
        title: "Faculty & Staff Directory",
        href: "/faculty",
        description:
          "Directory of department heads, teaching faculty, demonstrators, and instructional staff.",
        icon: Users,
      },
      {
        title: "Training & Placement Cell",
        href: "/placements",
        description:
          "Campus recruitment coordination, career counseling, industrial internships, and workshops.",
        icon: Briefcase,
      },
    ],
  },
  {
    id: "departments",
    title: "Academic Departments",
    description: "All eight state-approved 3-year diploma engineering and vocational disciplines",
    icon: Cpu,
    items: [
      {
        title: "Computer Engineering",
        href: "/academics/departments/computer-engineering",
        description:
          "Hardware systems, software development, database design, computer networking, and digital labs.",
        icon: Monitor,
        badge: "30 Seats",
      },
      {
        title: "Electronics & Communication",
        href: "/academics/departments/electronics-communication-engineering",
        description:
          "Semiconductor devices, digital electronics, microprocessors, and communication labs.",
        icon: CircuitBoard,
        badge: "30 Seats",
      },
      {
        title: "Medical Lab Technology",
        href: "/academics/departments/medical-lab-technology",
        description:
          "Clinical biochemistry, microbiology, hematology, diagnostics, and medical lab training.",
        icon: Microscope,
        badge: "30 Seats",
      },
      {
        title: "Textile Technology",
        href: "/academics/departments/textile-technology",
        description:
          "Fibre science, yarn spinning, fabric weaving, textile testing, processing, and finishing.",
        icon: Layers,
        badge: "30 Seats",
      },
      {
        title: "Garment Technology",
        href: "/academics/departments/garment-technology",
        description:
          "Pattern drafting, apparel construction, CAD garment design, and clothing technology.",
        icon: Shirt,
        badge: "30 Seats",
      },
      {
        title: "Food Technology",
        href: "/academics/departments/food-technology",
        description:
          "Food preservation, nutrition chemistry, quality standards, and food processing laboratory.",
        icon: FlaskConical,
        badge: "30 Seats",
      },
      {
        title: "Office Management & Computer Applications",
        href: "/academics/departments/office-management-computer-applications",
        description:
          "Executive secretarial practice, financial accounting, and modern office automation tools.",
        icon: BriefcaseBusiness,
        badge: "30 Seats",
      },
      {
        title: "Travel & Tourism",
        href: "/academics/departments/travel-tourism",
        description:
          "Tourism management, ticketing systems, tour operations, and hospitality administration.",
        icon: Plane,
        badge: "30 Seats",
      },
    ],
  },
  {
    id: "campus",
    title: "Campus Life & Student Facilities",
    description:
      "Physical infrastructure, student accommodation, central library, and welfare facilities",
    icon: School,
    items: [
      {
        title: "Campus Overview",
        href: "/campus",
        description:
          "Academic blocks, smart classrooms, botanical grounds, and administrative infrastructure.",
        icon: Building,
        badge: "Bemina Campus",
      },
      {
        title: "Central Library",
        href: "/library",
        description:
          "Thousands of technical texts, book bank scheme, reference volumes, and quiet reading areas.",
        icon: Library,
        badge: "Facility",
      },
      {
        title: "Girls' Hostel",
        href: "/hostel",
        description:
          "Secure on-campus student housing, warden supervision, dining mess, and round-the-clock security.",
        icon: Home,
        badge: "Residence",
      },
      {
        title: "Student Welfare & Committees",
        href: "/student-welfare",
        description:
          "Government scholarships, anti-ragging cell, internal complaints committee, and counseling.",
        icon: HeartHandshake,
      },
      {
        title: "Campus Photo Gallery",
        href: "/campus#gallery",
        description:
          "Visual tour of instructional workshops, modern laboratories, and annual campus events.",
        icon: Image,
      },
      {
        title: "Laboratories & Workshops",
        href: "/campus#facilities",
        description:
          "Departmental workshops, equipment banks, measurement labs, and student practical setups.",
        icon: Wrench,
      },
    ],
  },
  {
    id: "updates",
    title: "Notices, News & Circulars",
    description:
      "Official institutional updates, Directorate communications, notifications, and tenders",
    icon: Bell,
    items: [
      {
        title: "Latest News",
        href: "/updates/news",
        description:
          "Institutional press notes, campus achievements, guest lectures, and student activities.",
        icon: Newspaper,
      },
      {
        title: "Notices & Announcements",
        href: "/updates/notices",
        description:
          "Official circulars, exam roll lists, fee reminders, and administrative instructions.",
        icon: BellRing,
        badge: "Live Feed",
      },
      {
        title: "Campus Events",
        href: "/updates/events",
        description:
          "Technical symposiums, industrial visits, national celebrations, and sports events.",
        icon: Calendar,
      },
      {
        title: "Tenders & Circulars",
        href: "/updates/circulars",
        description:
          "Official tenders, procurement notices, institutional circulars, and departmental memos.",
        icon: FileText,
      },
    ],
  },
  {
    id: "portals",
    title: "Digital Portals & Online Services",
    description:
      "Interactive online services, grievance submission, and authenticated student portals",
    icon: Headphones,
    items: [
      {
        title: "Virtual Office Desk",
        href: "/virtual-office",
        description:
          "Online student helpdesk, certificate requests, digital query resolution, and grievance redressal.",
        icon: Headphones,
        badge: "Online Service",
      },
      {
        title: "Student & Staff Login",
        href: "/login",
        description:
          "Secure single sign-on access to institutional profiles, internal records, and departmental tools.",
        icon: LogIn,
        badge: "Portal Login",
      },
      {
        title: "Student Registration",
        href: "/signup",
        description:
          "New student account creation and digital onboarding for newly enrolled diploma students.",
        icon: UserPlus,
      },
    ],
  },
];

export default function SiteDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const searchInputId = useId();

  // Filtered categories and items based on search query and selected tab
  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return DIRECTORY_CATEGORIES.map((category) => {
      // If a category tab is selected and doesn't match, exclude all items
      if (selectedCategory !== "all" && category.id !== selectedCategory) {
        return { ...category, items: [] };
      }

      // If no query, return category as is
      if (!query) {
        return category;
      }

      // Filter items matching query
      const matchingItems = category.items.filter((item) => {
        return (
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.href.toLowerCase().includes(query) ||
          category.title.toLowerCase().includes(query) ||
          item.badge?.toLowerCase().includes(query)
        );
      });

      return {
        ...category,
        items: matchingItems,
      };
    }).filter((category) => category.items.length > 0);
  }, [searchQuery, selectedCategory]);

  const totalIndexedLinks = useMemo(() => {
    return DIRECTORY_CATEGORIES.reduce((acc, cat) => acc + cat.items.length, 0);
  }, []);

  const totalVisibleLinks = useMemo(() => {
    return filteredCategories.reduce((acc, cat) => acc + cat.items.length, 0);
  }, [filteredCategories]);

  return (
    <>
      <PageHeader
        compact
        crumb="Directory"
        title="Site Directory"
        intro={`Central navigation guide and index of all academic programmes, administrative offices, departments, and online services at ${INSTITUTE.name}.`}
        introClassName="mt-3 w-full max-w-none text-base leading-relaxed text-muted-foreground"
        titleClassName="max-w-none"
      />

      <section className="bg-background pt-2 pb-16 md:pt-4 md:pb-24">
        <div className="container-page space-y-8">
          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
            <div className="card-premium flex flex-col justify-between p-4 sm:p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Programmes
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
                  8
                </span>
                <span className="text-xs font-medium text-brand">3-Yr Diplomas</span>
              </div>
            </div>

            <div className="card-premium flex flex-col justify-between p-4 sm:p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Sanctioned Seats
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
                  240
                </span>
                <span className="text-xs font-medium text-brand">Annual Intake</span>
              </div>
            </div>

            <div className="card-premium flex flex-col justify-between p-4 sm:p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Core Sections
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
                  {DIRECTORY_CATEGORIES.length}
                </span>
                <span className="text-xs font-medium text-brand">Categories</span>
              </div>
            </div>

            <div className="card-premium flex flex-col justify-between p-4 sm:p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Indexed Pages
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
                  {totalIndexedLinks}
                </span>
                <span className="text-xs font-medium text-brand">Direct Links</span>
              </div>
            </div>
          </div>

          {/* Search & Filter Toolbar */}
          <div className="card-premium space-y-4 p-4 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <label htmlFor={searchInputId} className="sr-only">
                  Search Site Directory
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  id={searchInputId}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search pages by keyword, department, or topic (e.g., hostel, medical, syllabus)..."
                  className="w-full rounded-xl border border-border bg-background py-2.5 pr-10 pl-10 text-sm text-navy placeholder:text-muted-foreground/70 transition-all focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-navy"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground sm:justify-end">
                <span>
                  Showing <strong className="font-semibold text-navy">{totalVisibleLinks}</strong>{" "}
                  of {totalIndexedLinks} resources
                </span>
              </div>
            </div>

            {/* Category Filter Jump Pills */}
            <nav
              aria-label="Directory Categories"
              className="no-scrollbar -mx-1 flex flex-nowrap items-center gap-1.5 overflow-x-auto px-1 pt-1"
            >
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-200",
                  selectedCategory === "all"
                    ? "border-brand bg-brand text-white shadow-sm"
                    : "border-border bg-surface-white text-navy hover:border-brand/40 hover:bg-light-blue hover:text-brand",
                )}
              >
                <FolderTree className="size-3.5" />
                All Categories ({totalIndexedLinks})
              </button>

              {DIRECTORY_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-200",
                      isSelected
                        ? "border-brand bg-brand text-white shadow-sm"
                        : "border-border bg-surface-white text-navy hover:border-brand/40 hover:bg-light-blue hover:text-brand",
                    )}
                  >
                    <Icon className="size-3.5" />
                    {cat.title} ({cat.items.length})
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Directory Content Categories */}
          {filteredCategories.length > 0 ? (
            <div className="space-y-10">
              {filteredCategories.map((category) => {
                const CategoryIcon = category.icon;
                return (
                  <section
                    key={category.id}
                    id={category.id}
                    aria-labelledby={`${category.id}-heading`}
                    className="space-y-4"
                  >
                    {/* Category Header */}
                    <div className="flex flex-col gap-1 border-b border-border pb-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-3">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-light-blue text-brand shadow-sm">
                          <CategoryIcon className="size-5" />
                        </span>
                        <div>
                          <h2
                            id={`${category.id}-heading`}
                            className="font-display text-lg font-bold text-navy sm:text-xl"
                          >
                            {category.title}
                          </h2>
                          <p className="text-xs text-muted-foreground">{category.description}</p>
                        </div>
                      </div>

                      <span className="self-start rounded-full border border-border bg-light-blue/50 px-2.5 py-0.5 text-[11px] font-semibold text-brand sm:self-auto">
                        {category.items.length} {category.items.length === 1 ? "Link" : "Links"}
                      </span>
                    </div>

                    {/* Category Links Grid */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
                      {category.items.map((item) => {
                        const ItemIcon = item.icon;
                        const { to, hash } = splitHref(item.href);

                        return (
                          <Link
                            key={item.href}
                            to={to as "/"}
                            {...(hash ? { hash } : {})}
                            className="group relative flex flex-col justify-between rounded-xl border border-border/80 bg-surface-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-light-blue/20 hover:shadow-md"
                          >
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-light-blue/60 text-brand transition-colors duration-200 group-hover:bg-brand group-hover:text-white">
                                  <ItemIcon className="size-4" />
                                </span>

                                <div className="flex items-center gap-1.5">
                                  {item.badge && (
                                    <span className="rounded-full border border-brand/20 bg-light-blue px-2 py-0.5 text-[10px] font-semibold text-brand">
                                      {item.badge}
                                    </span>
                                  )}
                                  <ArrowUpRight
                                    className="size-4 text-muted-foreground/60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                                    aria-hidden="true"
                                  />
                                </div>
                              </div>

                              <h3 className="mt-3 font-display text-sm font-bold text-navy transition-colors duration-150 group-hover:text-brand">
                                {item.title}
                              </h3>

                              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                {item.description}
                              </p>
                            </div>

                            <div className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-brand">
                              <span>Go to section</span>
                              <span className="transition-transform duration-200 group-hover:translate-x-1">
                                &rarr;
                              </span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          ) : (
            /* Empty State */
            <div className="card-premium flex flex-col items-center justify-center p-8 text-center sm:p-12">
              <span className="flex size-14 items-center justify-center rounded-full bg-light-blue text-brand">
                <Search className="size-7" />
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-navy">
                No matching directory entries
              </h3>
              <p className="mt-1.5 max-w-md text-xs text-muted-foreground">
                We couldn&apos;t find any pages or resources matching &ldquo;{searchQuery}&rdquo;.
                Try searching for a different keyword or view all categories.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
                >
                  Clear search query
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                  }}
                  className="rounded-full border border-border px-4 py-2 text-xs font-semibold text-navy transition-colors hover:bg-light-blue hover:text-brand"
                >
                  Reset all filters
                </button>
              </div>
            </div>
          )}

          {/* Institutional Help & Support Footer Note */}
          <div className="rounded-2xl border border-brand/20 bg-light-blue/30 p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-sm font-bold text-navy">
                  Need assistance finding a specific document or portal?
                </h3>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Our administrative desk and Virtual Office staff can direct your request to the
                  appropriate department.
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2.5">
                <Link
                  to="/virtual-office"
                  className="rounded-full border border-brand/30 bg-surface-white px-3.5 py-2 text-xs font-semibold text-brand shadow-sm transition-colors hover:bg-brand hover:text-white"
                >
                  Virtual Office
                </Link>
                <Link
                  to="/contact"
                  className="rounded-full bg-brand px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
                >
                  Contact Desk
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
