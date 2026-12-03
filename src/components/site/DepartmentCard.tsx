import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BriefcaseBusiness,
  CircuitBoard,
  FlaskConical,
  Layers,
  Microscope,
  Monitor,
  Plane,
  Shirt,
  type LucideIcon,
} from "lucide-react";
import type { GpwDepartment } from "@/lib/departments-data";
import { departmentDetailPath } from "@/lib/departments-data";
import type { ProgramIcon } from "@/lib/site-data";
import { AmpersandText } from "@/components/site/AmpersandText";
import { cn } from "@/lib/utils";

const DEPARTMENT_ICONS: Record<ProgramIcon, LucideIcon> = {
  monitor: Monitor,
  "circuit-board": CircuitBoard,
  shirt: Shirt,
  layers: Layers,
  briefcase: BriefcaseBusiness,
  flask: FlaskConical,
  microscope: Microscope,
  plane: Plane,
};

type DepartmentCardProps = {
  department: GpwDepartment;
  className?: string;
};

export function DepartmentCard({ department, className }: DepartmentCardProps) {
  const Icon = DEPARTMENT_ICONS[department.icon] ?? Monitor;
  const detailPath = departmentDetailPath(department.slug);

  return (
    <article
      className={cn(
        "group card-premium flex h-full flex-col p-5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-raised sm:p-6",
        className,
      )}
    >
      {/* Icon + stream badge row */}
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-light-blue text-brand transition-[background-color,color] duration-300 group-hover:bg-brand group-hover:text-white">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        {department.hasDepartmentalLabs && (
          <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-brand bg-light-blue">
            <FlaskConical className="size-3" aria-hidden="true" />
            Lab
          </span>
        )}
      </div>

      <h3 className="mt-4 min-w-0 hyphens-none font-display text-[0.9375rem] font-bold leading-snug text-navy sm:text-base">
        <AmpersandText>{department.name}</AmpersandText>
      </h3>

      <p className="mt-2 min-w-0 flex-1 text-sm leading-relaxed text-muted-foreground">
        {department.summary}
      </p>

      {/* Meta row */}
      <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
        <span className="font-medium text-navy">{department.duration}</span>
        <span aria-hidden="true" className="text-border">·</span>
        <span>{department.intake}</span>
      </div>

      <Link
        to={detailPath}
        className="mt-4 inline-flex min-h-[2.25rem] items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        aria-label={`Explore ${department.name} department`}
      >
        Explore
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </article>
  );
}
