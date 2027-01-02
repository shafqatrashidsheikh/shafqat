import { useEffect, useState, type CSSProperties, type PointerEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Award, Users } from "lucide-react";
import {
  COMPUTER_ENGINEERING_FACULTY_STAFF,
  FOOD_TECH_FACULTY_STAFF,
  GARMENT_FACULTY_STAFF,
  OMCA_FACULTY_STAFF,
  TEXTILE_FACULTY_STAFF,
  TRAVEL_TOURISM_FACULTY_STAFF,
} from "@/lib/department-faculty-data";
import { departmentDetailPath } from "@/lib/departments-data";

interface FacultyPreviewItem {
  name: string;
  designation: string;
  department: string;
  departmentSlug: string;
  experience?: string;
  specialization?: string;
  profileImage?: string;
}

const FEATURED_FACULTY: readonly FacultyPreviewItem[] = [
  {
    name: COMPUTER_ENGINEERING_FACULTY_STAFF.hod.name,
    designation: COMPUTER_ENGINEERING_FACULTY_STAFF.hod.designation,
    department: COMPUTER_ENGINEERING_FACULTY_STAFF.departmentName,
    departmentSlug: COMPUTER_ENGINEERING_FACULTY_STAFF.departmentSlug,
    experience: "7+ Years",
    specialization: "Operating Systems, Python, Networking & Software",
    profileImage: COMPUTER_ENGINEERING_FACULTY_STAFF.hod.profileImage,
  },
  {
    name: OMCA_FACULTY_STAFF.hod.name,
    designation: OMCA_FACULTY_STAFF.hod.designation,
    department: OMCA_FACULTY_STAFF.departmentName,
    departmentSlug: OMCA_FACULTY_STAFF.departmentSlug,
    experience: "22+ Years",
    specialization: "Stenography, Management & Modern Office Practices",
    profileImage: OMCA_FACULTY_STAFF.hod.profileImage,
  },
  {
    name: FOOD_TECH_FACULTY_STAFF.hod.name,
    designation: FOOD_TECH_FACULTY_STAFF.hod.designation,
    department: FOOD_TECH_FACULTY_STAFF.departmentName,
    departmentSlug: FOOD_TECH_FACULTY_STAFF.departmentSlug,
    experience: "Ph.D · 2+ Years",
    specialization: "Food Preservation, Quality Assurance & Processing",
    profileImage: FOOD_TECH_FACULTY_STAFF.hod.profileImage,
  },
  {
    name: GARMENT_FACULTY_STAFF.hod.name,
    designation: GARMENT_FACULTY_STAFF.hod.designation,
    department: GARMENT_FACULTY_STAFF.departmentName,
    departmentSlug: GARMENT_FACULTY_STAFF.departmentSlug,
    experience: "20+ Years",
    specialization: "Fashion Illustration, Pattern Making & Design",
    profileImage: GARMENT_FACULTY_STAFF.hod.profileImage,
  },
  {
    name: TEXTILE_FACULTY_STAFF.hod.name,
    designation: TEXTILE_FACULTY_STAFF.hod.designation,
    department: TEXTILE_FACULTY_STAFF.departmentName,
    departmentSlug: TEXTILE_FACULTY_STAFF.departmentSlug,
    experience: "Senior Faculty",
    specialization: "Weaving Mechanisms, Fabric Structure & Fibre Science",
    profileImage: TEXTILE_FACULTY_STAFF.hod.profileImage,
  },
  {
    name: TRAVEL_TOURISM_FACULTY_STAFF.hod.name,
    designation: TRAVEL_TOURISM_FACULTY_STAFF.hod.designation,
    department: TRAVEL_TOURISM_FACULTY_STAFF.departmentName,
    departmentSlug: TRAVEL_TOURISM_FACULTY_STAFF.departmentSlug,
    experience: "Senior Faculty",
    specialization: "Tour Operations, Travel Geography & Hospitality",
    profileImage: TRAVEL_TOURISM_FACULTY_STAFF.hod.profileImage,
  },
];

function getInitials(name: string): string {
  return (
    name
      .replace(/^(Er\.|Ms\.|Mr\.|Dr\.)\s*/i, "")
      .split(" ")
      .map((part) => part[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase() || "FC"
  );
}

interface TiltState {
  rotateX: number;
  rotateY: number;
  glowX: number;
  glowY: number;
  isHovered: boolean;
}

const DEFAULT_TILT: TiltState = {
  rotateX: 0,
  rotateY: 0,
  glowX: 50,
  glowY: 35,
  isHovered: false,
};

function FacultyPreview3DCard({
  member,
  index,
  prefersReducedMotion,
}: {
  member: FacultyPreviewItem;
  index: number;
  prefersReducedMotion: boolean;
}) {
  const [tilt, setTilt] = useState<TiltState>(DEFAULT_TILT);
  const initials = getInitials(member.name);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-py * 10).toFixed(2)),
      rotateY: Number((px * 11).toFixed(2)),
      glowX: Number(((px + 0.5) * 100).toFixed(1)),
      glowY: Number(((py + 0.5) * 100).toFixed(1)),
      isHovered: true,
    });
  };

  const resetTilt = () => setTilt(DEFAULT_TILT);

  const wrapperStyle: CSSProperties = {
    perspective: "1100px",
    ["--motion-delay" as string]: `${index * 65}ms`,
  };

  const cardStyle: CSSProperties = {
    transformStyle: "preserve-3d",
    backgroundImage:
      "linear-gradient(165deg, rgba(255, 255, 255, 0.96) 0%, rgba(244, 248, 255, 0.9) 100%)",
    boxShadow: tilt.isHovered
      ? "0 8px 0 0 #cedbf0, 0 22px 42px -12px rgba(16, 45, 112, 0.22), 0 0 28px -6px rgba(36, 107, 214, 0.2), inset 0 1px 0 0 rgba(255, 255, 255, 1)"
      : "0 4px 0 0 #dce6f5, 0 12px 26px -12px rgba(16, 45, 112, 0.14), inset 0 1px 0 0 rgba(255, 255, 255, 0.95)",
    transform: prefersReducedMotion
      ? undefined
      : tilt.isHovered
        ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translate3d(0, -6px, 12px) scale3d(1.012, 1.012, 1.012)`
        : "rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)",
    transition: tilt.isHovered
      ? "transform 100ms ease-out, box-shadow 260ms ease, border-color 260ms ease"
      : "transform 420ms cubic-bezier(0.22, 0.61, 0.36, 1), box-shadow 300ms ease, border-color 300ms ease",
  };

  return (
    <div className="h-full" style={wrapperStyle} data-motion-from="up">
      <article
        data-motion="off"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        onPointerCancel={resetTilt}
        style={cardStyle}
        className="group relative flex h-full flex-col justify-between rounded-[20px] border border-[#CFDCF0] bg-white/90 p-5 backdrop-blur-sm will-change-transform hover:border-brand/45 sm:p-6"
      >
        {/* Subtle interactive 3D blue-tinted specular highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px] transition-opacity duration-300"
          style={{
            opacity: tilt.isHovered ? 1 : 0.3,
            background: `radial-gradient(circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(255, 255, 255, 0.9) 0%, rgba(36, 107, 214, 0.08) 40%, transparent 74%)`,
          }}
        />

        <div className="relative" style={{ transformStyle: "preserve-3d" }}>
          <div
            className="flex items-start justify-between gap-3"
            style={{ transform: "translateZ(12px)" }}
          >
            <span className="inline-flex items-center text-[11px] font-bold tracking-[0.12em] text-brand uppercase">
              {member.department}
            </span>
            {member.experience ? (
              <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-brand/15 bg-white/95 px-2.5 py-0.5 text-xs font-semibold text-[#244BA0] shadow-2xs transition-colors duration-200 group-hover:border-brand/30 group-hover:bg-light-blue/70">
                <Award className="size-3 shrink-0 text-brand" aria-hidden="true" />
                {member.experience}
              </span>
            ) : null}
          </div>

          <div
            className="mt-4 flex items-center gap-3.5"
            style={{ transform: "translateZ(22px)" }}
          >
            {member.profileImage ? (
              <div className="size-12 shrink-0 overflow-hidden rounded-xl border-2 border-white bg-light-blue shadow-[0_6px_14px_-4px_rgba(16,45,112,0.24)] transition-shadow duration-300 group-hover:shadow-[0_10px_20px_-4px_rgba(36,75,160,0.3)]">
                <img
                  src={member.profileImage}
                  alt={member.name}
                  width={48}
                  height={48}
                  className="size-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-110"
                  loading="lazy"
                />
              </div>
            ) : (
              <div
                className="flex size-12 shrink-0 items-center justify-center rounded-xl border-2 border-white bg-light-blue font-display text-sm font-extrabold text-brand shadow-[0_6px_14px_-4px_rgba(16,45,112,0.2)] transition-transform duration-300 ease-out group-hover:scale-105"
                aria-hidden="true"
              >
                {initials}
              </div>
            )}
            <div className="min-w-0">
              <h3 className="truncate font-display text-[17px] leading-snug font-extrabold tracking-tight text-navy transition-colors duration-200 group-hover:text-brand sm:text-lg">
                {member.name}
              </h3>
              <p className="mt-0.5 truncate text-xs font-semibold text-[#1E448E]">
                {member.designation}
              </p>
            </div>
          </div>

          {member.specialization ? (
            <p
              className="mt-4 line-clamp-2 text-[13px] leading-relaxed text-[#42556E]"
              style={{ transform: "translateZ(14px)" }}
            >
              <span className="font-semibold text-navy/90">Specialisation: </span>
              {member.specialization}
            </p>
          ) : null}
        </div>

        <div
          className="relative mt-5 flex items-center justify-between border-t border-[#E5EDF9] pt-3.5 text-xs"
          style={{ transform: "translateZ(12px)" }}
        >
          <Link
            to={departmentDetailPath(member.departmentSlug)}
            className="-ml-2 inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium text-[#3F536E] transition-all duration-200 hover:bg-brand/8 hover:text-brand"
          >
            View Department
          </Link>
          <Link
            to="/faculty"
            className="group/link -mr-2 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-semibold text-brand transition-all duration-200 hover:bg-brand/8 hover:text-brand-deep"
          >
            Full Profile
            <ArrowRight
              className="size-3.5 transition-transform duration-200 group-hover/link:translate-x-1 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </article>
    </div>
  );
}

export function HomeFacultyPreview() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <section className="section-misty section-y !pt-0">
      <div className="container-page">
        {/* Section Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between" data-motion-from="up">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              Academic Mentorship & Leadership
            </p>
            <h2 className="heading-section mt-3 font-display font-extrabold text-balance text-navy">
              Department Faculty & Staff
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Dedicated educators, demonstrators and industry practitioners guiding students across
              our JKBOTE diploma engineering and technical programmes.
            </p>
          </div>

          <Link
            to="/faculty"
            className="link-cta group shrink-0 rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            <span>View More</span>
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Faculty Cards Grid (3D cards on Home page only) */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {FEATURED_FACULTY.map((member, index) => (
            <FacultyPreview3DCard
              key={member.departmentSlug}
              member={member}
              index={index}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        {/* Centered Explore More Action */}
        <div className="mt-8 flex justify-center" data-motion-from="up">
          <Link
            to="/faculty"
            className="btn-primary inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold shadow-xs"
          >
            <span>Explore More</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Bottom CTA Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-soft" data-motion-from="up">
          <div className="flex items-center gap-3.5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <Users className="size-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-navy sm:text-base">
                Looking for the full faculty and staff roster?
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Browse all teaching lecturers, demonstrators, technical staff and HOD contact numbers by department.
              </p>
            </div>
          </div>

          <div className="flex w-full sm:w-auto items-center gap-2.5 shrink-0">
            <Link to="/faculty" className="btn-secondary w-full sm:w-auto text-xs sm:text-sm">
              <span>View More</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
