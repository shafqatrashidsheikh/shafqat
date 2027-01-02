import { useState, useEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  ArrowUp,
  Award,
  Briefcase,
  Building2,
  Code,
  Cpu,
  GraduationCap,
  Layers,
  LayoutGrid,
  Mail,
  Monitor,
  Phone,
  Plane,
  Shirt,
  Users,
  Utensils,
} from "lucide-react";
import collegeHeroWinter from "@/assets/college-hero-winter.jpg";
import {
  DepartmentFacultyStaffSection,
  FACULTY_BTN_PRIMARY,
  FACULTY_BTN_SECONDARY,
  FACULTY_TAB_ACTIVE,
  FACULTY_TAB_INACTIVE,
} from "@/components/site/DepartmentFacultyStaff";
import {
  COMPUTER_ENGINEERING_FACULTY_STAFF,
  ELECTRONICS_COMMUNICATION_FACULTY_STAFF,
  FOOD_TECH_FACULTY_STAFF,
  GARMENT_FACULTY_STAFF,
  MEDICAL_LAB_FACULTY_STAFF,
  OMCA_FACULTY_STAFF,
  TEXTILE_FACULTY_STAFF,
  TRAVEL_TOURISM_FACULTY_STAFF,
  type DepartmentFacultyStaff,
} from "@/lib/department-faculty-data";
import { departmentDetailPath } from "@/lib/departments-data";
import { FACULTY_LEADERSHIP, FACULTY_ROLE_GROUPS } from "@/lib/faculty-data";
import { INSTITUTE } from "@/lib/site-data";

export const Route = createFileRoute("/faculty")({
  head: () => ({
    meta: [
      { title: "Faculty & Staff Directory — GPW Srinagar" },
      {
        name: "description",
        content: `Official faculty directory, department leadership and verified staff contacts for ${INSTITUTE.name}, Bemina.`,
      },
      { property: "og:title", content: "Faculty & Staff Directory — GPW Srinagar" },
      { property: "og:url", content: "/faculty" },
    ],
    links: [{ rel: "canonical", href: "/faculty" }],
  }),
  component: FacultyPage,
});

/**
 * All departments arranged in the user-specified order:
 * 1. Food Technology
 * 2. Travel & Tourism
 * 3. Garment Technology
 * 4. Textile Technology
 * 5. OMCA
 * 6. Computer Engineering
 * 7. Electronics & Communication Engineering
 * 8. Medical Lab Technology
 */
const ALL_DEPARTMENT_FACULTIES: readonly DepartmentFacultyStaff[] = [
  FOOD_TECH_FACULTY_STAFF,
  TRAVEL_TOURISM_FACULTY_STAFF,
  GARMENT_FACULTY_STAFF,
  TEXTILE_FACULTY_STAFF,
  OMCA_FACULTY_STAFF,
  COMPUTER_ENGINEERING_FACULTY_STAFF,
  ELECTRONICS_COMMUNICATION_FACULTY_STAFF,
  MEDICAL_LAB_FACULTY_STAFF,
];

const DEPARTMENT_TABS = [
  { id: "all", label: "All Departments", icon: LayoutGrid },
  { id: "food-technology", label: "Food Technology", icon: Utensils },
  { id: "travel-tourism", label: "Travel & Tourism", icon: Plane },
  { id: "garment-technology", label: "Garment Technology", icon: Shirt },
  { id: "textile-technology", label: "Textile Technology", icon: Layers },
  { id: "office-management-computer-applications", label: "OMCA", icon: Monitor },
  { id: "computer-engineering", label: "Computer Engineering", icon: Code },
  { id: "electronics-communication-engineering", label: "Electronics & Communication", icon: Cpu },
  { id: "medical-lab-technology", label: "Medical Lab Technology", icon: Activity },
] as const;

type DepartmentTabId = (typeof DEPARTMENT_TABS)[number]["id"];

function FacultyPage() {
  const [activeTab, setActiveTab] = useState<DepartmentTabId>("all");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrollY(y);
      setShowScrollTop(y > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const relY = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5
    setMousePos({ x: relX * 36, y: relY * 24 });
  };

  const handleHeroMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const visibleDepartments =
    activeTab === "all"
      ? ALL_DEPARTMENT_FACULTIES
      : ALL_DEPARTMENT_FACULTIES.filter((d) => d.departmentSlug === activeTab);

  return (
    <div className="min-h-screen bg-[#F7F9FF] font-sans text-[#0E1E38] relative overflow-x-clip">
      
      {/* 1. Hero Section with Cinematic Movable College Campus Background */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative overflow-hidden border-b border-[#D5E1F5] cursor-default"
      >
        {/* Parallax Cursor & Scroll Movement Outer Container */}
        <div
          className="absolute -inset-10 transition-transform duration-500 ease-out will-change-transform pointer-events-none overflow-hidden"
          style={{
            transform: `translate3d(${-mousePos.x}px, ${-mousePos.y + scrollY * 0.14}px, 0)`,
          }}
          aria-hidden="true"
        >
          {/* Central Architectural Portion Visible + Cinematic Ken Burns Slow Zoom/Pan */}
          <div
            className="w-full h-full hero-college-bg animate-ken-burns scale-105"
            style={{
              backgroundImage: `url(${collegeHeroWinter})`,
              filter: "blur(3px)",
            }}
          />
        </div>

        {/* Balanced Gradient Overlay - Improves text contrast while keeping campus building clear */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-white/92 via-white/75 to-white/45 pointer-events-none backdrop-blur-[0.5px]"
          aria-hidden="true"
        />

        {/* Seamless bottom fade into page background */}
        <div
          className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#F7F9FF] to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Decorative Watercolor Leaf Flourishes (Left & Right) matching reference image */}
        <div className="absolute top-0 left-0 w-44 h-44 pointer-events-none opacity-40 z-0" aria-hidden="true">
          <svg viewBox="0 0 200 200" fill="none" className="w-full h-full text-[#7650B8]">
            <path d="M10,80 C30,40 70,20 110,20 C80,50 60,90 50,130 C30,120 15,100 10,80 Z" fill="currentColor" fillOpacity="0.15" />
            <path d="M5,120 C25,100 55,90 90,95 C65,115 50,145 40,175 C25,160 10,140 5,120 Z" fill="currentColor" fillOpacity="0.2" />
            <path d="M30,50 C50,20 90,10 130,15 C100,40 85,75 80,110 C55,95 40,70 30,50 Z" fill="#244BA0" fillOpacity="0.12" />
          </svg>
        </div>

        <div className="absolute top-0 right-0 w-52 h-52 pointer-events-none opacity-30 z-0" aria-hidden="true">
          <svg viewBox="0 0 200 200" fill="none" className="w-full h-full text-[#244BA0]">
            <path d="M190,40 C170,70 130,85 90,80 C120,55 140,20 150,-10 C170,-5 185,15 190,40 Z" fill="currentColor" fillOpacity="0.15" />
            <path d="M195,100 C175,120 145,130 110,125 C135,105 150,75 160,45 C175,60 190,80 195,100 Z" fill="#7650B8" fillOpacity="0.12" />
          </svg>
        </div>

        <div className="container-page relative z-10 pt-10 pb-8 sm:pt-12 sm:pb-10 md:pt-14 md:pb-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#1A2E4C] font-semibold">
                <Link to="/" className="hover:text-[#102D70] transition-colors text-[#1A2E4C]">
                  Home
                </Link>
                <span className="text-[#3B4F68]">/</span>
                <span className="font-bold text-[#7650B8]">Faculty &amp; Staff Directory</span>
              </nav>

              {/* Header Icon + Main Heading */}
              <div className="flex items-start gap-4">
                {/* Academic Silhouettes Emblem Icon */}
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#102D70] text-white shadow-md border border-[#102D70] mt-1">
                  <div className="relative">
                    <Users className="size-7 text-white" />
                    <GraduationCap className="size-4 text-[#EAF0FF] absolute -top-2.5 -right-2" />
                  </div>
                </div>

                <div className="space-y-1">
                  <h1 className="font-brand text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                    <span className="text-[#102D70]">Faculty &amp; Staff </span>
                    <span className="text-[#7650B8]">Directory</span>
                  </h1>

                  {/* Subtitle with Purple Accent Underline */}
                  <p className="text-sm sm:text-base leading-relaxed text-[#0E1E38] font-medium pt-1">
                    Our dedicated faculty and staff are the backbone of our institution, committed to excellence in education and innovation.
                  </p>
                  
                  {/* Purple Accent Underline Bar */}
                  <div className="w-20 h-1 bg-gradient-to-r from-[#7650B8] to-[#EAF0FF] rounded-full mt-2.5" aria-hidden="true" />
                </div>
              </div>

              {/* Department Count & Verification Highlights */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2 text-xs font-semibold text-[#0E1E38]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 border border-[#B8C9E3] shadow-xs text-[#0E1E38]">
                  <Building2 className="size-3.5 text-[#102D70]" />
                  <span className="font-bold">8 Academic Departments</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 border border-[#B8C9E3] shadow-xs text-[#0E1E38]">
                  <Award className="size-3.5 text-[#7650B8]" />
                  <span className="font-bold">Verified JKBOTE Curriculum</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 border border-[#B8C9E3] shadow-xs text-[#0E1E38]">
                  <Users className="size-3.5 text-[#244BA0]" />
                  <span className="font-bold">Practical Mentorship</span>
                </span>
              </div>
            </div>

            {/* Right Script Accent matching reference design */}
            <div className="hidden lg:flex flex-col items-end justify-center self-center pr-6 text-right">
              <p className="font-brand italic text-3xl xl:text-4xl font-bold text-[#102D70] tracking-wider drop-shadow-sm whitespace-nowrap">
                Learn · Innovate · Excel
              </p>
              <div className="w-16 h-0.5 bg-gradient-to-l from-[#7650B8] to-transparent rounded-full mt-1.5" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Page Content */}
      <main className="container-page pt-5 pb-10 sm:pt-6 sm:pb-12 md:pt-7 md:pb-14 space-y-10 md:space-y-12">
        
        {/* 2. Faculty and Staff Section (immediately after Hero Section) */}
        <section aria-labelledby="faculty-roles" className="space-y-4">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7650B8]">
              Academic Staffing Structure
            </p>
            <h2
              id="faculty-roles"
              className="font-brand text-2xl sm:text-3xl font-bold text-[#102D70] tracking-tight"
            >
              Academic &amp; Technical Staffing
            </h2>
            <p className="text-sm sm:text-base text-[#1A2E4C] leading-relaxed max-w-2xl font-medium">
              Official academic teaching personnel, laboratory demonstrators, workshop instructors,
              and administrative support services of Government Polytechnic for Women, Srinagar.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
            {FACULTY_ROLE_GROUPS.map((group) => {
              const titleLower = group.title.toLowerCase();
              const isTeaching = titleLower.includes("teaching");
              const isTechnical = titleLower.includes("technical");
              const targetId = isTeaching || isTechnical
                ? "department-directory-heading"
                : "principal-leadership-section";
              const actionLabel = isTeaching
                ? "Browse faculty rosters"
                : isTechnical
                  ? "View technical staff"
                  : "View leadership & office";

              const handleCardClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
                e.preventDefault();
                if (isTeaching || isTechnical) {
                  setActiveTab("all");
                }
                const targetEl = document.getElementById(targetId);
                targetEl?.scrollIntoView({ behavior: "smooth", block: "start" });
              };

              return (
                <li key={group.title} className="h-full min-w-0 [perspective:1000px]">
                  <a
                    href={`#${targetId}`}
                    onClick={handleCardClick}
                    className="group flex h-full min-w-0 flex-col justify-between rounded-2xl border border-[#CFDCF0] bg-white p-5 sm:p-6 shadow-[0_4px_0_0_#DCE6F5,0_8px_20px_-10px_rgba(16,45,112,0.12)] transition-all duration-300 ease-out transform-gpu hover:border-[#244BA0]/45 hover:shadow-[0_8px_0_0_#CEDBF0,0_18px_32px_-12px_rgba(16,45,112,0.2)] hover:[transform:perspective(1000px)_rotateX(1.5deg)_translateY(-5px)_scale(1.012)] motion-reduce:hover:[transform:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BA0] focus-visible:ring-offset-2"
                  >
                    <div className="min-w-0">
                      <div className="flex size-11 items-center justify-center rounded-xl bg-[#EAF0FF] text-[#102D70] border border-[#D5E1F5] mb-3.5 transition-colors duration-200 group-hover:bg-[#102D70] group-hover:text-white group-hover:border-[#102D70]">
                        {isTeaching ? (
                          <GraduationCap className="size-5 text-[#102D70] transition-colors group-hover:text-white" aria-hidden="true" />
                        ) : isTechnical ? (
                          <Building2 className="size-5 text-[#244BA0] transition-colors group-hover:text-white" aria-hidden="true" />
                        ) : (
                          <Users className="size-5 text-[#7650B8] transition-colors group-hover:text-white" aria-hidden="true" />
                        )}
                      </div>
                      <h3 className="font-brand text-base sm:text-lg font-bold text-[#102D70] break-words transition-colors group-hover:text-[#244BA0]">
                        {group.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#0E1E38] font-medium break-words">
                        {group.body}
                      </p>
                    </div>

                    <span className="mt-4 inline-flex items-center gap-1.5 pt-3 border-t border-[#E5EDF9] text-xs font-semibold text-[#244BA0] group-hover:text-[#102D70] transition-colors">
                      <span>{actionLabel}</span>
                      <ArrowRight
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 3. Principal / Leadership Section (immediately after Faculty and Staff) */}
        <section
          id="principal-leadership-section"
          aria-labelledby="principal-leadership-heading"
          className="scroll-mt-24 space-y-3"
        >
          {/* Header Strip matching the Department Section design */}
          <div className="relative overflow-hidden rounded-2xl bg-[#102D70] text-white px-5 sm:px-7 py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-sm border border-[#102D70]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white border border-white/20">
                <GraduationCap className="size-5 text-white" aria-hidden="true" />
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <h3
                  id="principal-leadership-heading"
                  className="font-brand text-lg sm:text-2xl font-bold text-white tracking-tight leading-snug"
                >
                  Institute Leadership
                </h3>
                <span className="inline-block w-1.5 h-6 bg-[#7650B8] rounded-full -skew-x-12 shrink-0" aria-hidden="true" />
              </div>
            </div>

            <Link
              to="/principal-message"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#EAF0FF] transition-colors self-start sm:self-auto shrink-0"
            >
              <span>Read Principal&apos;s Message</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Principal Information Card */}
          <div className="rounded-2xl border border-[#D5E1F5] bg-white p-6 sm:p-7 shadow-[0_4px_20px_rgba(16,45,112,0.06)] hover:shadow-md transition-all duration-200">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 min-w-0">
                <img
                  src={FACULTY_LEADERSHIP.portrait}
                  alt={FACULTY_LEADERSHIP.portraitAlt}
                  width={96}
                  height={112}
                  className="w-24 h-28 sm:w-28 sm:h-32 shrink-0 rounded-xl object-cover object-top border-2 border-[#D5E1F5] shadow-xs"
                  loading="lazy"
                />

                <div className="min-w-0 space-y-1.5">
                  <span className="inline-block rounded-full bg-[#EFEAFF] text-[#7650B8] font-semibold text-xs px-3 py-0.5">
                    {FACULTY_LEADERSHIP.role}
                  </span>
                  <h4 className="font-brand text-xl sm:text-2xl font-bold text-[#102D70]">
                    {FACULTY_LEADERSHIP.name}
                  </h4>
                  <p className="text-sm font-bold text-[#1A3D80]">
                    {FACULTY_LEADERSHIP.institute}
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-[#0E1E38] font-medium max-w-2xl">
                    {FACULTY_LEADERSHIP.note}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1 md:pt-0 shrink-0">
                <Link
                  to="/principal-message"
                  className={FACULTY_BTN_SECONDARY}
                  title="Read Principal's Message"
                >
                  <span>Read Full Message</span>
                  <ArrowRight className="size-4 text-[#102D70]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Departments Section (starts after Principal Section) */}
        <section aria-labelledby="department-directory-heading" className="space-y-8">
          
          {/* Horizontal Department Navigation Tabs with Icons matching reference */}
          <div className="space-y-4">
            <div
              id="department-directory-heading"
              className="scroll-mt-24 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7650B8]">
                Select Department to View Faculty &amp; Staff
              </p>
              <p className="text-xs font-semibold text-[#334861]">
                Showing {visibleDepartments.length}{" "}
                {visibleDepartments.length === 1 ? "Department" : "Departments"}
              </p>
            </div>

            {/* Pill-shaped buttons row */}
            <div
              role="tablist"
              aria-label="Department faculty filters"
              className="flex items-center gap-2.5 overflow-x-auto pb-2 sm:pb-0 sm:flex-wrap sm:justify-start no-scrollbar"
            >
              {DEPARTMENT_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                const TabIcon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={isActive ? FACULTY_TAB_ACTIVE : FACULTY_TAB_INACTIVE}
                  >
                    <TabIcon
                      className={`size-4 ${isActive ? "text-white" : "text-[#102D70]"}`}
                      aria-hidden="true"
                    />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Department Faculty Rosters */}
          <div className="space-y-12">
            {visibleDepartments.map((deptData) => (
              <div key={deptData.departmentSlug} className="space-y-8">
                <DepartmentFacultyStaffSection
                  data={deptData}
                  idPrefix={`dept-${deptData.departmentSlug}`}
                  showProgrammeLink
                />
              </div>
            ))}
          </div>

          {/* Bottom Wave Banner matching reference screenshot */}
          <div className="mt-14 relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#102D70] via-[#1B3B82] to-[#102D70] py-4 sm:py-5 px-6 text-center text-white shadow-md border border-[#102D70]">
            <p className="font-brand italic text-xl sm:text-2xl md:text-3xl font-medium tracking-wide text-white">
              Empowering Women Through Technical Education
            </p>
          </div>

          {/* Institute Office Contact Card */}
          <section
            aria-labelledby="faculty-office"
            className="rounded-2xl border border-[#D5E1F5] bg-white p-6 sm:p-7 shadow-[0_4px_20px_rgba(16,45,112,0.05)]"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#D5E1F5] bg-[#EAF0FF] text-[#102D70]">
                    <Building2 className="size-5" aria-hidden="true" />
                  </div>
                  <h2 id="faculty-office" className="font-brand text-lg font-bold text-[#102D70] sm:text-xl">
                    Institute Office &amp; Verification
                  </h2>
                </div>
                <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#0E1E38] font-medium">
                  For official correspondence, verification of faculty credentials, or department inquiries,
                  please reach out to the institute administrative office.
                </p>
                <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm sm:text-base">
                  <li className="flex items-center gap-2 text-[#102D70]">
                    <Phone className="size-4 shrink-0 text-[#7650B8]" aria-hidden="true" />
                    <a
                      href={`tel:${INSTITUTE.phone.replace(/-/g, "")}`}
                      className="font-semibold hover:text-[#7650B8] transition-colors"
                    >
                      {INSTITUTE.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-2 text-[#102D70]">
                    <Mail className="size-4 shrink-0 text-[#7650B8]" aria-hidden="true" />
                    <a
                      href={`mailto:${INSTITUTE.email}`}
                      className="font-semibold hover:text-[#7650B8] transition-colors break-all"
                    >
                      {INSTITUTE.email}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                <Link to="/contact" className={`${FACULTY_BTN_PRIMARY} w-full sm:w-auto`}>
                  <span>Contact Office</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link to="/academics" className={`${FACULTY_BTN_SECONDARY} w-full sm:w-auto`}>
                  Explore Diploma Programmes
                </Link>
              </div>
            </div>
          </section>
        </section>
      </main>

      {/* Floating Dark-Navy Back-To-Top Button positioned above Assistant Launcher */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="fixed bottom-24 right-4 sm:right-5 z-40 flex size-11 items-center justify-center rounded-full bg-[#102D70] hover:bg-[#244BA0] text-white shadow-lg transition-all hover:scale-110 active:scale-95 border border-white/20"
        >
          <ArrowUp className="size-5" />
        </button>
      )}
    </div>
  );
}
