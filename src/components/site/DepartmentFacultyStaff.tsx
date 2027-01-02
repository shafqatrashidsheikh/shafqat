import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Code,
  Compass,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  Laptop,
  Layers,
  LayoutGrid,
  Mail,
  Monitor,
  Phone,
  Plane,
  Quote,
  Shirt,
  Sparkles,
  Table2,
  User,
  UserCheck,
  Users,
  Utensils,
  Wrench,
} from "lucide-react";
import type {
  DepartmentFacultyMember,
  DepartmentFacultyStaff,
  NonTeachingStaffMember,
  TableSchemaType,
} from "@/lib/department-faculty-data";
import { departmentDetailPath } from "@/lib/departments-data";
import { getDepartmentImage } from "@/lib/department-images";
import encLabOriginal from "@/assets/departments/enc-lab.jpg";
import foodTechLabOriginal from "@/assets/departments/food-technology-lab.jpg";
import cseLabOriginal from "@/assets/departments/computer-engineering-lab.jpg";
import garmentTechLabOriginal from "@/assets/departments/garment-technology-lab.jpg";
import textileTechLabOriginal from "@/assets/departments/textile-technology-lab.jpg";
import omcaLabOriginal from "@/assets/departments/omca-lab.jpg";
import travelTourismLabOriginal from "@/assets/departments/travel-tourism-lab.jpg";

const FACULTY_SECTION_ORIGINAL_IMAGES: Record<
  string,
  { src: string; alt: string; objectPositionClass?: string }
> = {
  "electronics-communication-engineering": {
    src: encLabOriginal,
    alt: "Electronics and Communication Engineering laboratory panels and workstations at Government Polytechnic for Women, Srinagar",
    objectPositionClass: "object-center",
  },
  "food-technology": {
    src: foodTechLabOriginal,
    alt: "Food Technology laboratory with commercial baking oven and food processing equipment at Government Polytechnic for Women, Srinagar",
    objectPositionClass: "object-center",
  },
  "computer-engineering": {
    src: cseLabOriginal,
    alt: "Computer Engineering laboratory (Computer Lab-2) at Government Polytechnic for Women, Srinagar",
    objectPositionClass: "object-center",
  },
  "garment-technology": {
    src: garmentTechLabOriginal,
    alt: "Garment Technology workshop with garment pressing machines, sewing station, and pattern illustrations at Government Polytechnic for Women, Srinagar",
    objectPositionClass: "object-[center_68%]",
  },
  "textile-technology": {
    src: textileTechLabOriginal,
    alt: "Textile Technology weaving workshop with looms and yarn cone creel at Government Polytechnic for Women, Srinagar",
    objectPositionClass: "object-center",
  },
  "office-management-computer-applications": {
    src: omcaLabOriginal,
    alt: "Office Management and Computer Applications (OMCA) computer workstation laboratory at Government Polytechnic for Women, Srinagar",
    objectPositionClass: "object-center",
  },
  "travel-tourism": {
    src: travelTourismLabOriginal,
    alt: "Travel and Tourism smart classroom lecture with world and India maps at Government Polytechnic for Women, Srinagar",
    objectPositionClass: "object-[center_65%]",
  },
};

function getFacultySectionDepartmentImage(slug: string): {
  src: string;
  alt: string;
  objectPositionClass?: string;
} | undefined {
  const normalized = slug
    .toLowerCase()
    .trim()
    .replace(/^omca$/, "office-management-computer-applications")
    .replace(/^travel-and-tourism$/, "travel-tourism");
  if (normalized in FACULTY_SECTION_ORIGINAL_IMAGES) {
    return FACULTY_SECTION_ORIGINAL_IMAGES[normalized];
  }
  return getDepartmentImage(slug);
}

interface Props {
  data: DepartmentFacultyStaff;
  idPrefix?: string;
  showProgrammeLink?: boolean;
  defaultView?: "profiles" | "table";
}

export const FACULTY_BTN_PRIMARY =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#102D70] hover:bg-[#244BA0] text-white px-5 py-2.5 text-sm font-semibold transition-all shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BA0] focus-visible:ring-offset-2";

export const FACULTY_BTN_SECONDARY =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#B8C9E3] bg-white hover:bg-[#EAF0FF] hover:border-[#244BA0]/50 text-[#102D70] px-5 py-2.5 text-sm font-semibold transition-all shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BA0] focus-visible:ring-offset-2";

export const FACULTY_TAB_ACTIVE =
  "min-h-11 shrink-0 whitespace-nowrap rounded-full bg-[#102D70] text-white border border-[#102D70] px-5 py-2.5 text-sm font-semibold transition-all duration-200 inline-flex items-center gap-2 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BA0] focus-visible:ring-offset-2";

export const FACULTY_TAB_INACTIVE =
  "min-h-11 shrink-0 whitespace-nowrap rounded-full bg-white text-[#0B1E36] border border-[#B8C9E3] hover:bg-[#EAF0FF] hover:text-[#102D70] hover:border-[#244BA0]/40 px-5 py-2.5 text-sm font-semibold transition-all duration-200 inline-flex items-center gap-2 shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BA0] focus-visible:ring-offset-2";

function getInitials(name: string): string {
  return (
    name
      .replace(/^(Er\.|Ms\.|Mr\.|Dr\.)\s*/i, "")
      .split(" ")
      .map((part) => part[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase() || "HD"
  );
}

function normalizePersonName(name: string): string {
  return name
    .toLowerCase()
    .replace(/\b(er|ms|mrs|mr|dr)\.\s*/g, "")
    .replace(/\byousuf\b/g, "yusuf")
    .replace(/\s+/g, " ")
    .trim();
}

function isSamePerson(nameA: string, nameB: string): boolean {
  const normA = normalizePersonName(nameA);
  const normB = normalizePersonName(nameB);
  if (!normA || !normB) return false;
  if (normA === normB) return true;
  // Handle cases like "Shabina Nazir" vs "Shabina Nazir Shah"
  return normA.startsWith(`${normB} `) || normB.startsWith(`${normA} `);
}

function getUniqueFacultyExcludingHod(
  hodName: string,
  faculty: readonly DepartmentFacultyMember[],
): DepartmentFacultyMember[] {
  const seenNames: string[] = [];
  const filtered: DepartmentFacultyMember[] = [];

  for (const member of faculty) {
    if (isSamePerson(member.name, hodName)) continue;
    if (/^(hod|head of department)$/i.test(member.designation.trim())) continue;
    if (seenNames.some((existing) => isSamePerson(existing, member.name))) continue;

    seenNames.push(member.name);
    filtered.push({
      ...member,
      sNo: filtered.length + 1,
    });
  }

  return filtered;
}

/**
 * Returns an appropriate icon component for each academic department
 */
export function getDepartmentIcon(slug: string) {
  switch (slug) {
    case "food-technology":
      return Utensils;
    case "travel-tourism":
    case "travel-and-tourism":
      return Plane;
    case "garment-technology":
      return Shirt;
    case "textile-technology":
      return Layers;
    case "office-management-computer-applications":
    case "omca":
      return Monitor;
    case "computer-engineering":
      return Code;
    case "electronics-communication-engineering":
    case "electronics-communication":
    case "electronics":
      return Cpu;
    case "medical-lab-technology":
    case "medical-laboratory-technology":
    case "medical-lab":
      return Activity;
    default:
      return Building2;
  }
}

/**
 * 4-item Department Navigation Bar across all departments with rich directory & syllabus
 */
export function DepartmentNavTabs({
  hasHodMessage,
  hasFaculty,
}: {
  hasHodMessage?: boolean;
  hasFaculty?: boolean;
}) {
  return (
    <nav
      aria-label="Department sections navigation"
      className="mt-5 rounded-2xl border border-[#D5E1F5] bg-white p-2 shadow-xs backdrop-blur-xs font-sans"
    >
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <a
          href="#about-department"
          className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#102D70] transition-colors hover:bg-[#EAF0FF] hover:text-[#7650B8]"
        >
          <BookOpen className="size-4 text-[#7650B8]" aria-hidden="true" />
          <span>About the Department</span>
        </a>

        {hasHodMessage ? (
          <a
            href="#hod-message"
            className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#102D70] transition-colors hover:bg-[#EAF0FF] hover:text-[#7650B8]"
          >
            <Quote className="size-4 text-[#7650B8]" aria-hidden="true" />
            <span>Message by HOD</span>
          </a>
        ) : null}

        {hasFaculty ? (
          <a
            href="#faculty-information"
            className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#102D70] transition-colors hover:bg-[#EAF0FF] hover:text-[#7650B8]"
          >
            <Users className="size-4 text-[#7650B8]" aria-hidden="true" />
            <span>Faculty Information</span>
          </a>
        ) : null}

        <a
          href="#syllabus-download"
          className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#102D70] transition-colors hover:bg-[#EAF0FF] hover:text-[#7650B8]"
        >
          <Download className="size-4 text-[#7650B8]" aria-hidden="true" />
          <span>Syllabus View/Download</span>
        </a>
      </div>
    </nav>
  );
}

/**
 * Message by Head of Department Section
 */
export function DepartmentHodMessageSection({ data }: Props) {
  const { hod, departmentName } = data;
  if (!hod.message) return null;

  const initials = getInitials(hod.name);

  return (
    <section
      id="hod-message"
      aria-labelledby="hod-message-heading"
      className="scroll-mt-24 space-y-4 pt-2 font-sans"
    >
      <div className="border-b border-[#D5E1F5] pb-3">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#7650B8] uppercase">
          Leadership Message
        </p>
        <h2
          id="hod-message-heading"
          className="mt-1 font-brand text-xl font-bold text-[#102D70] md:text-2xl"
        >
          Message by Head of Department
        </h2>
        <p className="mt-1 text-sm sm:text-base text-[#1A2E4C] font-medium">
          Academic vision and welcome message for prospective and enrolled students of {departmentName}.
        </p>
      </div>

      <div className="rounded-2xl border border-[#D5E1F5] bg-white p-6 sm:p-7 shadow-xs hover:shadow-sm transition-all duration-200">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#EAF0FF] text-[#102D70] font-brand font-bold text-xl border border-[#D5E1F5] shadow-xs">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="font-brand text-lg font-bold text-[#102D70] sm:text-xl">
                {hod.name}
              </h3>
              <span className="inline-flex items-center rounded-full bg-[#EFEAFF] text-[#7650B8] px-3 py-0.5 text-xs font-semibold">
                {hod.designation}
              </span>
            </div>
            <p className="mt-1 text-sm font-semibold text-[#1A2E4C]">
              Department of {departmentName} · Government Polytechnic for Women, Srinagar
            </p>

            <blockquote className="mt-4 border-l-2 border-[#7650B8] pl-4 py-1 text-sm sm:text-base leading-relaxed text-[#0E1E38] font-medium italic">
              &ldquo;{hod.message}&rdquo;
            </blockquote>

            <div className="mt-5 flex flex-wrap items-center gap-3 pt-3 border-t border-[#E5EDF9]">
              <a
                href={`tel:${hod.contact.replace(/\s+/g, "")}`}
                className={FACULTY_BTN_SECONDARY}
                title={`Call ${hod.name}`}
              >
                <Phone className="size-4 text-[#102D70]" aria-hidden="true" />
                <span>{hod.contact}</span>
              </a>
              {hod.email ? (
                <a
                  href={`mailto:${hod.email}`}
                  className={FACULTY_BTN_SECONDARY}
                  title={`Email ${hod.name}`}
                >
                  <Mail className="size-4 text-[#102D70]" aria-hidden="true" />
                  <span>{hod.email}</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Dedicated Syllabus View / Download Section
 */
export function DepartmentSyllabusSection({ departmentName }: { departmentName: string }) {
  return (
    <section
      id="syllabus-download"
      aria-labelledby="syllabus-download-heading"
      className="scroll-mt-24 space-y-4 pt-2 font-sans"
    >
      <div className="border-b border-[#D5E1F5] pb-3">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#7650B8] uppercase">
          Curriculum &amp; Downloads
        </p>
        <h2
          id="syllabus-download-heading"
          className="mt-1 font-brand text-xl font-bold text-[#102D70] md:text-2xl"
        >
          Syllabus View / Download
        </h2>
        <p className="mt-1 text-sm sm:text-base text-[#1A2E4C] font-medium">
          Official semester-wise curriculum schemes and board syllabus issued by JKBOTE for {departmentName}.
        </p>
      </div>

      <div className="rounded-2xl border border-[#D5E1F5] bg-white p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF0FF] text-[#102D70] border border-[#D5E1F5]">
              <FileText className="size-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-brand text-base font-bold text-[#102D70] sm:text-lg">
                {departmentName} — 3-Year Diploma Syllabus
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#1A2E4C] font-medium">
                Official JKBOTE scheme covering Semester 1 through Semester 6, course outcomes, practical evaluation guidelines and recommended reference books.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
            <a href="/downloads" className={FACULTY_BTN_PRIMARY}>
              <Download className="size-4" aria-hidden="true" />
              <span>Download Syllabus</span>
            </a>
            <a
              href="https://admission.jkbote.ac.in"
              target="_blank"
              rel="noopener noreferrer"
              className={FACULTY_BTN_SECONDARY}
            >
              <span>JKBOTE Portal</span>
              <ExternalLink className="size-3.5 text-[#102D70]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Desktop Table Header Configuration by Schema
 */
function renderTableHeader(schema: TableSchemaType) {
  switch (schema) {
    case "ece":
    case "textile":
      return (
        <tr className="border-b border-[#D5E1F5] bg-[#F7F9FF] text-xs font-bold uppercase tracking-wider text-[#102D70]">
          <th scope="col" className="w-16 px-4 py-3.5 text-center">S.No.</th>
          <th scope="col" className="px-4 py-3.5 min-w-[180px]">Name</th>
          <th scope="col" className="px-4 py-3.5 min-w-[120px]">Experience</th>
          <th scope="col" className="px-4 py-3.5 min-w-[130px]">Designation</th>
          <th scope="col" className="px-4 py-3.5 min-w-[280px]">Specialization</th>
        </tr>
      );

    case "garment":
      return (
        <tr className="border-b border-[#D5E1F5] bg-[#F7F9FF] text-xs font-bold uppercase tracking-wider text-[#102D70]">
          <th scope="col" className="w-16 px-4 py-3.5 text-center">S.No.</th>
          <th scope="col" className="px-4 py-3.5 min-w-[180px]">Name</th>
          <th scope="col" className="px-4 py-3.5 min-w-[220px]">Qualification</th>
          <th scope="col" className="px-4 py-3.5 min-w-[120px]">Designation</th>
          <th scope="col" className="px-4 py-3.5 min-w-[280px]">Specialization</th>
          <th scope="col" className="px-4 py-3.5 min-w-[110px]">Experience</th>
        </tr>
      );

    case "tourism":
      return (
        <tr className="border-b border-[#D5E1F5] bg-[#F7F9FF] text-xs font-bold uppercase tracking-wider text-[#102D70]">
          <th scope="col" className="w-16 px-4 py-3.5 text-center">S.No.</th>
          <th scope="col" className="px-4 py-3.5 min-w-[190px]">Name</th>
          <th scope="col" className="px-4 py-3.5 min-w-[120px]">Designation</th>
          <th scope="col" className="px-4 py-3.5 min-w-[240px]">Qualification</th>
          <th scope="col" className="px-4 py-3.5 min-w-[280px]">Specialization</th>
          <th scope="col" className="px-4 py-3.5 min-w-[110px]">Experience</th>
        </tr>
      );

    case "food-tech":
      return (
        <tr className="border-b border-[#D5E1F5] bg-[#F7F9FF] text-xs font-bold uppercase tracking-wider text-[#102D70]">
          <th scope="col" className="w-16 px-4 py-3.5 text-center">S.No.</th>
          <th scope="col" className="px-4 py-3.5 min-w-[190px]">Name</th>
          <th scope="col" className="px-4 py-3.5 min-w-[120px]">Designation</th>
          <th scope="col" className="px-4 py-3.5 min-w-[260px]">Qualification</th>
          <th scope="col" className="px-4 py-3.5 min-w-[110px]">Experience</th>
        </tr>
      );

    case "omca":
      return (
        <tr className="border-b border-[#D5E1F5] bg-[#F7F9FF] text-xs font-bold uppercase tracking-wider text-[#102D70]">
          <th scope="col" className="w-16 px-4 py-3.5 text-center">S.No.</th>
          <th scope="col" className="px-4 py-3.5 min-w-[170px]">Name</th>
          <th scope="col" className="px-4 py-3.5 min-w-[120px]">Designation</th>
          <th scope="col" className="px-4 py-3.5 min-w-[210px]">Qualification</th>
          <th scope="col" className="px-4 py-3.5 min-w-[240px]">Specialisation</th>
          <th scope="col" className="px-4 py-3.5 min-w-[110px]">Experience</th>
        </tr>
      );

    case "cse":
    default:
      return (
        <tr className="border-b border-[#D5E1F5] bg-[#F7F9FF] text-xs font-bold uppercase tracking-wider text-[#102D70]">
          <th scope="col" className="w-16 px-4 py-3.5 text-center">S.No.</th>
          <th scope="col" className="px-4 py-3.5 min-w-[180px]">Faculty Name</th>
          <th scope="col" className="px-4 py-3.5 min-w-[110px]">Experience</th>
          <th scope="col" className="px-4 py-3.5 min-w-[130px]">Designation</th>
          <th scope="col" className="px-4 py-3.5 min-w-[280px]">Specialization</th>
        </tr>
      );
  }
}

/**
 * Desktop Table Row Configuration by Schema
 */
function renderTableRow(member: DepartmentFacultyMember, schema: TableSchemaType) {
  switch (schema) {
    case "ece":
    case "textile":
      return (
        <tr key={member.sNo} className="transition-colors hover:bg-[#EAF0FF]/50">
          <td className="px-4 py-3.5 text-center text-sm font-bold text-[#334861] whitespace-nowrap">{member.sNo}</td>
          <td className="px-4 py-3.5 text-sm font-bold text-[#102D70]">{member.name}</td>
          <td className="px-4 py-3.5 text-sm font-semibold text-[#244BA0] whitespace-nowrap">{member.experience}</td>
          <td className="px-4 py-3.5 text-sm font-semibold text-[#1A3D80]">{member.designation}</td>
          <td className="px-4 py-3.5 text-sm leading-relaxed text-[#1A2E4C] font-medium">{member.specialization}</td>
        </tr>
      );

    case "garment":
      return (
        <tr key={member.sNo} className="transition-colors hover:bg-[#EAF0FF]/50">
          <td className="px-4 py-3.5 text-center text-sm font-bold text-[#334861] whitespace-nowrap">{member.sNo}</td>
          <td className="px-4 py-3.5 text-sm font-bold text-[#102D70]">{member.name}</td>
          <td className="px-4 py-3.5 text-sm text-[#0E1E38] font-medium">{member.qualification}</td>
          <td className="px-4 py-3.5 text-sm font-semibold text-[#1A3D80]">{member.designation}</td>
          <td className="px-4 py-3.5 text-sm leading-relaxed text-[#1A2E4C] font-medium">{member.specialization}</td>
          <td className="px-4 py-3.5 text-sm font-semibold text-[#244BA0] whitespace-nowrap">{member.experience}</td>
        </tr>
      );

    case "tourism":
      return (
        <tr key={member.sNo} className="transition-colors hover:bg-[#EAF0FF]/50">
          <td className="px-4 py-3.5 text-center text-sm font-bold text-[#334861] whitespace-nowrap">{member.sNo}</td>
          <td className="px-4 py-3.5 text-sm font-bold text-[#102D70]">{member.name}</td>
          <td className="px-4 py-3.5 text-sm font-semibold text-[#1A3D80]">{member.designation}</td>
          <td className="px-4 py-3.5 text-sm text-[#0E1E38] font-medium">{member.qualification}</td>
          <td className="px-4 py-3.5 text-sm leading-relaxed text-[#1A2E4C] font-medium">{member.specialization}</td>
          <td className="px-4 py-3.5 text-sm font-semibold text-[#244BA0] whitespace-nowrap">{member.experience}</td>
        </tr>
      );

    case "food-tech":
      return (
        <tr key={member.sNo} className="transition-colors hover:bg-[#EAF0FF]/50">
          <td className="px-4 py-3.5 text-center text-sm font-bold text-[#334861] whitespace-nowrap">{member.sNo}</td>
          <td className="px-4 py-3.5 text-sm font-bold text-[#102D70]">{member.name}</td>
          <td className="px-4 py-3.5 text-sm font-semibold text-[#1A3D80]">{member.designation}</td>
          <td className="px-4 py-3.5 text-sm text-[#0E1E38] font-medium">{member.qualification}</td>
          <td className="px-4 py-3.5 text-sm font-semibold text-[#244BA0] whitespace-nowrap">{member.experience}</td>
        </tr>
      );

    case "omca":
      return (
        <tr key={member.sNo} className="transition-colors hover:bg-[#EAF0FF]/50">
          <td className="px-4 py-3.5 text-center text-sm font-bold text-[#334861] whitespace-nowrap">{member.sNo}</td>
          <td className="px-4 py-3.5 text-sm font-bold text-[#102D70]">{member.name}</td>
          <td className="px-4 py-3.5 text-sm font-semibold text-[#1A3D80]">{member.designation}</td>
          <td className="px-4 py-3.5 text-sm text-[#0E1E38] font-medium">{member.qualification}</td>
          <td className="px-4 py-3.5 text-sm leading-relaxed text-[#1A2E4C] font-medium">{member.specialization}</td>
          <td className="px-4 py-3.5 text-sm font-semibold text-[#244BA0] whitespace-nowrap">{member.experience}</td>
        </tr>
      );

    case "cse":
    default:
      return (
        <tr key={member.sNo} className="transition-colors hover:bg-[#EAF0FF]/50">
          <td className="px-4 py-3.5 text-center text-sm font-bold text-[#334861] whitespace-nowrap">{member.sNo}</td>
          <td className="px-4 py-3.5 text-sm font-bold text-[#102D70]">{member.name}</td>
          <td className="px-4 py-3.5 text-sm font-semibold text-[#244BA0] whitespace-nowrap">{member.experience}</td>
          <td className="px-4 py-3.5 text-sm font-semibold text-[#1A3D80]">{member.designation}</td>
          <td className="px-4 py-3.5 text-sm leading-relaxed text-[#1A2E4C] font-medium">{member.specialization}</td>
        </tr>
      );
  }
}

/**
 * Mobile Card Layout Configuration by Schema
 */
function renderMobileCard(member: DepartmentFacultyMember, schema: TableSchemaType) {
  return (
    <div
      key={member.sNo}
      className="rounded-xl border border-[#D5E1F5] bg-white p-4 shadow-xs transition-colors hover:bg-[#EAF0FF]/30 font-sans"
    >
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#E5EDF9] pb-2.5">
        <div className="min-w-0">
          <span className="text-xs font-semibold text-[#7650B8] uppercase tracking-wider">
            #{member.sNo} · {member.designation}
          </span>
          <h4 className="font-brand text-base font-bold text-[#102D70] leading-snug break-words">
            {member.name}
          </h4>
        </div>
        <span className="shrink-0 rounded-full bg-[#EAF0FF] px-2.5 py-0.5 text-xs font-semibold text-[#244BA0] border border-[#244BA0]/15">
          {member.experience}
        </span>
      </div>
      <div className="mt-3 space-y-2.5">
        {member.qualification ? (
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#334861]">
              Qualification
            </p>
            <p className="mt-0.5 text-sm font-medium text-[#0E1E38] leading-relaxed">{member.qualification}</p>
          </div>
        ) : null}
        {member.specialization ? (
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#334861]">
              {schema === "omca" ? "Specialisation" : "Specialization"}
            </p>
            <p className="mt-0.5 text-sm leading-relaxed text-[#1A2E4C] font-medium">
              {member.specialization}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Faculty Profile Card - Clean, modern, accessible profile presentation matching reference image
 */
function FacultyProfileCard({
  member,
  tableSchema,
}: {
  member: DepartmentFacultyMember;
  tableSchema: TableSchemaType;
}) {
  return (
    <article className="group flex flex-col justify-between rounded-xl border border-[#D5E1F5] bg-white p-4 sm:p-5 shadow-2xs hover:-translate-y-1 hover:shadow-[0_10px_24px_-8px_rgba(16,45,112,0.16)] hover:border-[#244BA0]/35 motion-reduce:hover:translate-y-0 transition-all duration-200 h-full font-sans">
      <div>
        {/* Top: Avatar and Experience badge */}
        <div className="flex items-center justify-between gap-2">
          {member.profileImage ? (
            <img
              src={member.profileImage}
              alt={member.name}
              width={44}
              height={44}
              className="size-11 shrink-0 rounded-full object-cover object-top border border-[#244BA0]/15 shadow-2xs"
              loading="lazy"
            />
          ) : (
            <div
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#EAF0FF] text-[#244BA0] border border-[#244BA0]/15 leading-none shadow-2xs"
              aria-hidden="true"
            >
              <User className="size-5 shrink-0 text-[#244BA0]" strokeWidth={2} />
            </div>
          )}

          <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#EAF0FF] text-[#244BA0] px-2.5 py-0.5 text-xs font-semibold border border-[#244BA0]/10">
            <Briefcase className="size-3.5 text-[#244BA0]" aria-hidden="true" />
            <span>{member.experience}</span>
          </span>
        </div>

        {/* Middle: Name & Designation */}
        <div className="mt-3">
          <h5 className="font-brand text-base font-bold text-[#102D70] leading-snug break-words">
            {member.name}
          </h5>
          <p className="mt-0.5 text-sm font-semibold text-[#1A3D80]">
            {member.designation}
          </p>
        </div>

        {/* Bottom: Qualification & Specialization */}
        {(member.qualification || member.specialization) && (
          <div className="mt-3 pt-2.5 border-t border-[#E5EDF9] space-y-2">
            {member.qualification ? (
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#334861]">
                  Qualification:
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#0E1E38] leading-relaxed break-words">
                  {member.qualification}
                </p>
              </div>
            ) : null}
            {member.specialization ? (
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#334861]">
                  {tableSchema === "omca" ? "Specialisation:" : "Specialization:"}
                </p>
                <p className="mt-0.5 text-sm text-[#1A2E4C] font-medium leading-relaxed break-words">
                  {member.specialization}
                </p>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </article>
  );
}

/**
 * Non-Teaching Staff Profile Card
 */
function NonTeachingStaffCard({
  staff,
  departmentName,
}: {
  staff: NonTeachingStaffMember;
  departmentName: string;
}) {
  const initials = getInitials(staff.name);

  return (
    <article className="flex items-start sm:items-center justify-between gap-4 rounded-xl border border-[#D5E1F5] bg-white p-4 shadow-2xs hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-8px_rgba(16,45,112,0.14)] hover:border-[#244BA0]/35 motion-reduce:hover:translate-y-0 transition-all duration-200 font-sans">
      <div className="flex items-start sm:items-center gap-3.5 min-w-0">
        {staff.profileImage ? (
          <img
            src={staff.profileImage}
            alt={staff.name}
            width={44}
            height={44}
            className="size-11 shrink-0 rounded-full object-cover object-top border border-[#244BA0]/15"
            loading="lazy"
          />
        ) : (
          <div
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#EAF0FF] text-[#102D70] font-brand font-bold text-xs border border-[#D5E1F5]"
            aria-hidden="true"
          >
            {initials}
          </div>
        )}
        <div className="min-w-0">
          <h4 className="font-brand text-base font-bold text-[#102D70] leading-snug break-words">
            {staff.name}
          </h4>
          <p className="text-sm font-semibold text-[#1A3D80] break-words">
            {staff.designation}
          </p>
          <p className="text-xs text-[#334861] font-medium break-words">
            {departmentName}
          </p>
        </div>
      </div>
      <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#EAF0FF] px-2.5 py-0.5 text-xs font-semibold text-[#244BA0] border border-[#244BA0]/15">
        <Briefcase className="size-3.5 text-[#244BA0]" aria-hidden="true" />
        <span>{staff.experience}</span>
      </span>
    </article>
  );
}

/**
 * Main Faculty & Staff Section with Header Strip, HOD Card, Faculty Profiles/Table, and Non-Teaching Staff
 */
export function DepartmentFacultyStaffSection({
  data,
  idPrefix,
  showProgrammeLink = false,
  defaultView = "profiles",
}: Props) {
  const { hod, faculty, nonTeachingStaff, departmentName, tableSchema, departmentSlug } = data;
  const visibleFaculty = getUniqueFacultyExcludingHod(hod.name, faculty);
  const hasNonTeachingStaff = Boolean(nonTeachingStaff && nonTeachingStaff.length > 0);
  const initials = getInitials(hod.name);
  const sectionId = idPrefix ? `${idPrefix}-faculty-information` : "faculty-information";
  const headingId = idPrefix ? `${idPrefix}-heading` : "faculty-information-heading";
  const [viewMode, setViewMode] = useState<"profiles" | "table">(defaultView);
  const DeptIcon = getDepartmentIcon(departmentSlug);
  const deptImage = getFacultySectionDepartmentImage(departmentSlug);

  return (
    <section
      id={sectionId}
      aria-labelledby={headingId}
      className="scroll-mt-24 space-y-6 pt-2 font-sans"
    >
      {/* Anchor alias for in-page linking */}
      {!idPrefix ? <span id="faculty-staff" className="scroll-mt-24 block" aria-hidden="true" /> : null}

      {/* Unified Department Card Container matching Reference Design */}
      <div className="rounded-2xl border border-[#D5E1F5] bg-white shadow-[0_4px_24px_rgba(16,45,112,0.06)] hover:shadow-[0_10px_30px_rgba(16,45,112,0.09)] overflow-hidden transition-all duration-300">
        
        {/* 0. Department Header Strip - Dark Navy Blue #102D70 */}
        <div className="relative overflow-hidden bg-[#102D70] text-white px-5 sm:px-7 py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white border border-white/20">
              <DeptIcon className="size-5 text-white" aria-hidden="true" />
            </div>
            <div className="flex items-center gap-2 min-w-0">
              <h3
                id={headingId}
                className="font-brand text-lg sm:text-2xl font-bold text-white tracking-tight leading-snug"
              >
                {departmentName}
              </h3>
              {/* Slanted Purple Accent Stripe from Reference */}
              <span className="inline-block w-1.5 h-6 bg-[#7650B8] rounded-full -skew-x-12 shrink-0" aria-hidden="true" />
            </div>
          </div>

          {showProgrammeLink ? (
            <Link
              to={departmentDetailPath(departmentSlug)}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white hover:text-[#EAF0FF] transition-colors self-start sm:self-auto shrink-0"
            >
              <span>View Programme</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          ) : visibleFaculty.length > 0 ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-xs font-medium text-white border border-white/25 self-start sm:self-auto shrink-0">
              <Users className="size-3.5" aria-hidden="true" />
              <span>{visibleFaculty.length} Teaching Faculty</span>
            </span>
          ) : null}
        </div>

        {/* 1. Department Showcase Area: HOD Profile + Department Realistic Photo Banner */}
        <div className={`grid grid-cols-1 md:grid-cols-12 items-stretch md:min-h-[340px] ${visibleFaculty.length > 0 || hasNonTeachingStaff ? "border-b border-[#E5EDF9]" : ""}`}>
          
          {/* Left Column: Head of Department Details */}
          <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-center">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              {/* HOD Photo */}
              <div className="relative shrink-0">
                {hod.profileImage ? (
                  <img
                    src={hod.profileImage}
                    alt={hod.name}
                    width={112}
                    height={128}
                    className="w-24 h-28 sm:w-28 sm:h-32 object-cover object-top rounded-xl border-2 border-[#D5E1F5] shadow-xs"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex w-24 h-28 sm:w-28 sm:h-32 items-center justify-center rounded-xl bg-[#EAF0FF] text-[#102D70] font-brand font-extrabold text-2xl border-2 border-[#D5E1F5]">
                    {initials}
                  </div>
                )}
              </div>

              {/* HOD Details */}
              <div className="min-w-0 space-y-1.5">
                <span className="inline-block rounded-full bg-[#EFEAFF] text-[#7650B8] font-semibold text-xs px-3 py-0.5">
                  Head of Department
                </span>
                <h4 className="font-brand text-xl sm:text-2xl font-bold text-[#102D70] tracking-tight">
                  {hod.name}
                </h4>
                <p className="text-sm font-bold text-[#1A3D80]">
                  Head of {departmentName} Department
                </p>

                {/* Contact Links */}
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 border-t border-[#E5EDF9] text-sm font-semibold text-[#0E1E38]">
                  <a
                    href={`tel:${hod.contact.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#7650B8] transition-colors"
                    title={`Call ${hod.name}`}
                  >
                    <Phone className="size-4 text-[#102D70]" aria-hidden="true" />
                    <span>{hod.contact}</span>
                  </a>
                  {hod.email ? (
                    <a
                      href={`mailto:${hod.email}`}
                      className="inline-flex items-center gap-1.5 hover:text-[#7650B8] transition-colors break-all"
                      title={`Email ${hod.name}`}
                    >
                      <Mail className="size-4 text-[#102D70]" aria-hidden="true" />
                      <span>{hod.email}</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </div>

            {hod.message ? (
              <blockquote className="mt-4 border-l-2 border-[#7650B8] pl-3.5 py-0.5 text-sm sm:text-base italic text-[#1A2E4C] font-medium leading-relaxed">
                &ldquo;{hod.message}&rdquo;
              </blockquote>
            ) : null}
          </div>

          {/* Right Column: High Quality Realistic Department Banner Image with Smooth Curve */}
          {deptImage ? (
            <div className="relative overflow-hidden h-52 sm:h-60 md:h-auto md:col-span-5 md:min-h-[340px] bg-slate-50 border-t md:border-t-0 border-[#E5EDF9]">
              <svg
                viewBox="0 0 50 100"
                preserveAspectRatio="none"
                className="hidden md:block absolute top-0 bottom-0 left-0 h-full w-12 text-white fill-current z-10 -ml-0.5"
                aria-hidden="true"
              >
                <path d="M0,0 C30,30 25,70 0,100 L0,0 Z" />
              </svg>
              <img
                src={deptImage.src}
                alt={deptImage.alt}
                className={`absolute inset-0 h-full w-full object-cover ${deptImage.objectPositionClass ?? "object-center"} transition-transform duration-700 hover:scale-105`}
                loading="lazy"
              />
            </div>
          ) : null}
        </div>

        {/* 2. Faculty Members Bar with Pill View Toggle */}
        {visibleFaculty.length > 0 ? (
          <div className="px-6 sm:px-7 py-3.5 sm:py-4 bg-[#F7F9FF] border-b border-[#E5EDF9] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2">
              <Users className="size-4 text-[#102D70]" aria-hidden="true" />
              <h4 className="font-brand text-base sm:text-lg font-bold text-[#102D70]">
                Faculty Members ({visibleFaculty.length} {visibleFaculty.length === 1 ? "Member" : "Members"})
              </h4>
            </div>

            {/* Clean View Mode Toggle */}
            <div className="flex items-center rounded-full bg-[#EAF0FF] p-1 border border-[#B8C9E3] self-start sm:self-auto">
              <button
                type="button"
                aria-pressed={viewMode === "profiles"}
                onClick={() => setViewMode("profiles")}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BA0] focus-visible:ring-offset-1 ${
                  viewMode === "profiles"
                    ? "bg-[#102D70] text-white shadow-xs"
                    : "text-[#0E1E38] hover:text-[#102D70]"
                }`}
                title="Profile Cards Layout"
              >
                <LayoutGrid className="size-4" aria-hidden="true" />
                <span>Profiles</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "table"}
                onClick={() => setViewMode("table")}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BA0] focus-visible:ring-offset-1 ${
                  viewMode === "table"
                    ? "bg-[#102D70] text-white shadow-xs"
                    : "text-[#0E1E38] hover:text-[#102D70]"
                }`}
                title="Table Layout"
              >
                <Table2 className="size-4" aria-hidden="true" />
                <span>Table</span>
              </button>
            </div>
          </div>
        ) : null}

        {/* 3. Faculty Members Content (Profiles or Table) */}
        {visibleFaculty.length > 0 || hasNonTeachingStaff ? (
          <div className="p-6 sm:p-7">
            {visibleFaculty.length > 0 ? (
              viewMode === "profiles" ? (
                /* Responsive Faculty Cards Grid: 1 col mobile -> 2 col sm -> 3 col tablet/laptop -> 4 col xl desktop */
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                  {visibleFaculty.map((member) => (
                    <FacultyProfileCard
                      key={member.sNo}
                      member={member}
                      tableSchema={tableSchema}
                    />
                  ))}
                </div>
              ) : (
                /* Table Layout */
                <>
                  <div className="hidden md:block overflow-hidden rounded-xl border border-[#D5E1F5] bg-white shadow-xs">
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-sm">
                        <thead>
                          {renderTableHeader(tableSchema)}
                        </thead>
                        <tbody className="divide-y divide-[#E5EDF9]">
                          {visibleFaculty.map((member) => renderTableRow(member, tableSchema))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="grid gap-3.5 md:hidden">
                    {visibleFaculty.map((member) => renderMobileCard(member, tableSchema))}
                  </div>
                </>
              )
            ) : null}

            {/* Non-Teaching Staff Section if present */}
            {hasNonTeachingStaff && nonTeachingStaff ? (
              <div className={`${visibleFaculty.length > 0 ? "mt-8 pt-6 border-t border-[#E5EDF9]" : ""} space-y-4`}>
                <div className="flex items-center gap-2">
                  <Wrench className="size-4 text-[#102D70]" aria-hidden="true" />
                  <h4 className="font-brand text-base font-bold text-[#102D70] sm:text-lg">
                    Non-Teaching Staff ({nonTeachingStaff.length})
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {nonTeachingStaff.map((staff) => (
                    <NonTeachingStaffCard
                      key={staff.sNo}
                      staff={staff}
                      departmentName={departmentName}
                    />
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
