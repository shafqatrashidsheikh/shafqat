import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/env";
import {
  ADMISSIONS_APPLY_LABEL,
  ADMISSIONS_ASSISTANT_BODY,
  ADMISSIONS_ASSISTANT_LABEL,
  ADMISSIONS_ASSISTANT_TITLE,
  ADMISSIONS_DOCUMENTS_NOTE,
  ADMISSIONS_ELIGIBILITY_INTRO,
  ADMISSIONS_ELIGIBILITY_NOTE,
  ADMISSIONS_FEE_AMOUNT,
  ADMISSIONS_FEE_NOTE,
  ADMISSIONS_INTRO,
  ADMISSIONS_NOTICE_HREF,
  ADMISSIONS_NOTICE_LABEL,
  ADMISSIONS_PROGRAMMES_NOTE,
  ADMISSIONS_STRIP,
  ADMISSIONS_TITLE,
  JKBOTE_APPLY_URL,
} from "@/lib/admissions-data";
import { formatDate, getStaticAdmissionsData } from "@/lib/supabase/fallback";
import { GPW_DEPARTMENTS } from "@/lib/departments-data";
import type { NoticeItem } from "@/lib/notices-data";
import { getSupabaseAdmin, getSupabaseServer } from "@/lib/supabase/server";
import { requireAdmin } from "@/server/cma/auth";
import type {
  AdmissionsData,
  DbAdmissionCycle,
  DbAdmissionDocument,
  DbAdmissionEligibilityGroup,
  DbAdmissionProgramme,
} from "@/lib/supabase/types";

function asText(value: unknown, fallback: string): string {
  return typeof value === "string" && value.trim() ? value : fallback;
}

function asCycle(row: Record<string, unknown>): DbAdmissionCycle {
  return {
    id: String(row["id"]),
    year: Number(row["year"]),
    title: asText(row["title"], ADMISSIONS_TITLE),
    intro: asText(row["intro"], ADMISSIONS_INTRO),
    strip_text: asText(row["strip_text"], ADMISSIONS_STRIP),
    apply_url: asText(row["apply_url"], JKBOTE_APPLY_URL),
    apply_label: asText(row["apply_label"], ADMISSIONS_APPLY_LABEL),
    fee_amount: asText(row["fee_amount"], ADMISSIONS_FEE_AMOUNT),
    fee_note: asText(row["fee_note"], ADMISSIONS_FEE_NOTE),
    notice_url: asText(row["notice_url"], ADMISSIONS_NOTICE_HREF),
    notice_label: asText(row["notice_label"], ADMISSIONS_NOTICE_LABEL),
    eligibility_intro: asText(row["eligibility_intro"], ADMISSIONS_ELIGIBILITY_INTRO),
    eligibility_note: asText(row["eligibility_note"], ADMISSIONS_ELIGIBILITY_NOTE),
    documents_note: asText(row["documents_note"], ADMISSIONS_DOCUMENTS_NOTE),
    programmes_note: asText(row["programmes_note"], ADMISSIONS_PROGRAMMES_NOTE),
    assistant_title: asText(row["assistant_title"], ADMISSIONS_ASSISTANT_TITLE),
    assistant_body: asText(row["assistant_body"], ADMISSIONS_ASSISTANT_BODY),
    assistant_label: asText(row["assistant_label"], ADMISSIONS_ASSISTANT_LABEL),
    is_active: Boolean(row["is_active"]),
  };
}

function asDocuments(rows: Record<string, unknown>[] | null): DbAdmissionDocument[] {
  return (rows ?? []).map((row) => ({
    id: String(row["id"]),
    cycle_id: String(row["cycle_id"]),
    label: String(row["label"] ?? ""),
    detail: typeof row["detail"] === "string" ? row["detail"] : "",
    sort_order: Number(row["sort_order"] ?? 0),
  }));
}

function asProgrammes(rows: Record<string, unknown>[] | null): DbAdmissionProgramme[] {
  return (rows ?? []).map((row) => ({
    id: String(row["id"]),
    cycle_id: String(row["cycle_id"]),
    name: String(row["name"] ?? ""),
    credential: asText(row["credential"], "Diploma"),
    duration: asText(row["duration"], "3 Years"),
    seats: Number(row["seats"] ?? 0),
    category: asText(row["category"], ""),
    slug: asText(row["slug"], ""),
    badge: asText(row["badge"], ""),
    badge_note: asText(row["badge_note"], ""),
    sort_order: Number(row["sort_order"] ?? 0),
    is_active: row["is_active"] !== false,
  }));
}

function asEligibility(rows: Record<string, unknown>[] | null): DbAdmissionEligibilityGroup[] {
  return (rows ?? []).map((row) => ({
    id: String(row["id"]),
    cycle_id: String(row["cycle_id"]),
    heading: String(row["heading"] ?? ""),
    body: String(row["body"] ?? ""),
    sort_order: Number(row["sort_order"] ?? 0),
  }));
}

async function adminOrPublicClient(accessToken?: string) {
  if (accessToken) {
    const { supabase } = await requireAdmin(accessToken);
    return supabase;
  }
  return getSupabaseServer();
}

/** CDA — read admissions content */
let admissionsMissingTablesLogged = false;

function isMissingRelationError(
  error: { code?: string; message?: string } | null | undefined,
): boolean {
  if (!error) return false;
  return error.code === "PGRST205" || /Could not find the table/i.test(error.message ?? "");
}

export const fetchAdmissionsData = createServerFn({ method: "GET" }).handler(
  async (): Promise<AdmissionsData> => {
    if (!isSupabaseConfigured()) return getStaticAdmissionsData();

    try {
      let supabase = getSupabaseServer();
      try {
        supabase = getSupabaseAdmin();
      } catch {
        // use getSupabaseServer
      }
      const { data: cycle, error: cycleError } = await supabase
        .from("admission_cycles")
        .select("*")
        .order("year", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (cycleError) {
        console.error("[CDA] fetchAdmissionsData cycle query failed:", cycleError);
        return getStaticAdmissionsData();
      }

      if (!cycle) {
        console.error(
          "[CDA] fetchAdmissionsData: no active admission cycle, using static fallback",
        );
        return getStaticAdmissionsData();
      }

      const staticFallback = getStaticAdmissionsData();
      const [steps, documents, dates, faqs, programmes, eligibility] = await Promise.all([
        supabase.from("admission_steps").select("*").eq("cycle_id", cycle.id).order("sort_order"),
        supabase
          .from("admission_documents")
          .select("*")
          .eq("cycle_id", cycle.id)
          .order("sort_order"),
        supabase.from("admission_dates").select("*").eq("cycle_id", cycle.id).order("sort_order"),
        supabase.from("admission_faqs").select("*").eq("cycle_id", cycle.id).order("sort_order"),
        supabase
          .from("admission_programmes")
          .select("*")
          .eq("cycle_id", cycle.id)
          .eq("is_active", true)
          .order("sort_order"),
        supabase
          .from("admission_eligibility_groups")
          .select("*")
          .eq("cycle_id", cycle.id)
          .order("sort_order"),
      ]);

      const missingExtendedTables =
        isMissingRelationError(programmes.error) || isMissingRelationError(eligibility.error);

      if (missingExtendedTables && !admissionsMissingTablesLogged) {
        admissionsMissingTablesLogged = true;
        console.warn(
          "[CDA] admission_programmes / admission_eligibility_groups missing in Supabase — using static programme & eligibility copy. Apply migrations 20260902120000_admissions_cms.sql and 20260902220000_admissions_eligibility.sql (supabase db push).",
        );
      }

      const otherErrors = [steps.error, documents.error, dates.error, faqs.error].filter(Boolean);
      if (otherErrors.length > 0) {
        console.error("[CDA] fetchAdmissionsData partial query failures:", otherErrors);
      }

      const result = {
        cycle: asCycle(cycle as Record<string, unknown>),
        steps: steps.error ? [] : (steps.data ?? []),
        documents: documents.error
          ? []
          : asDocuments(documents.data as Record<string, unknown>[] | null),
        dates: dates.error ? [] : (dates.data ?? []),
        faqs: faqs.error ? [] : (faqs.data ?? []),
        programmes:
          programmes.error || !programmes.data?.length
            ? staticFallback.programmes
            : asProgrammes(programmes.data as Record<string, unknown>[]),
        eligibilityGroups:
          eligibility.error || !eligibility.data?.length
            ? staticFallback.eligibilityGroups
            : asEligibility(eligibility.data as Record<string, unknown>[]),
      };

      const hasContent =
        result.steps.length > 0 ||
        result.documents.length > 0 ||
        result.dates.length > 0 ||
        result.faqs.length > 0 ||
        result.programmes.length > 0 ||
        result.eligibilityGroups.length > 0;

      if (!hasContent) {
        console.error("[CDA] fetchAdmissionsData returned no CMS rows, using static fallback");
        return getStaticAdmissionsData();
      }

      return { ...result, source: "supabase" as const };
    } catch (error) {
      console.error("[CDA] fetchAdmissionsData failed, using static fallback:", error);
      return getStaticAdmissionsData();
    }
  },
);

/** CDA — read all notices (public or admin with token) */
export const fetchNotices = createServerFn({ method: "POST" })
  .validator(z.object({ accessToken: z.string().optional() }).optional())
  .handler(async ({ data }) => {
    if (!isSupabaseConfigured()) return [];

    const supabase = await adminOrPublicClient(data?.accessToken);
    let query = supabase
      .from("notices")
      .select("*")
      .order("sort_order")
      .order("published_at", { ascending: false });
    if (!data?.accessToken) query = query.eq("is_published", true);
    const { data: rows, error } = await query;
    if (error) throw error;
    return rows ?? [];
  });

/** CDA — read departments */
export const fetchDepartments = createServerFn({ method: "POST" })
  .validator(z.object({ accessToken: z.string().optional() }).optional())
  .handler(async ({ data }) => {
    const fallbackDepartments = GPW_DEPARTMENTS.map((d, i) => ({
      id: d.slug,
      slug: d.slug,
      name: d.name,
      summary: d.summary,
      overview: d.overview,
      category_label: d.categoryLabel,
      duration: d.duration,
      eligibility: d.eligibility,
      program_type: d.programType,
      stream: d.stream,
      icon: d.icon,
      has_departmental_labs: d.hasDepartmentalLabs,
      career_areas: Array.from(d.careerAreas ?? []),
      image_asset_key: null,
      image_alt: d.image?.alt || "",
      head_name: null,
      sort_order: d.sortOrder ?? i,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }));

    if (!isSupabaseConfigured()) return fallbackDepartments;

    try {
      const supabase = await adminOrPublicClient(data?.accessToken);
      let query = supabase.from("departments").select("*").order("sort_order");
      if (!data?.accessToken) query = query.eq("is_active", true);
      const { data: rows, error } = await query;
      if (error) throw error;
      if (rows && rows.length > 0) return rows;
    } catch {
      // Fall through to fallback below
    }

    return fallbackDepartments;
  });

/** CDA — read programs */
export const fetchPrograms = createServerFn({ method: "POST" })
  .validator(z.object({ accessToken: z.string().optional() }).optional())
  .handler(async ({ data }) => {
    if (!isSupabaseConfigured()) return [];

    const supabase = await adminOrPublicClient(data?.accessToken);
    let query = supabase.from("programs").select("*").order("sort_order");
    if (!data?.accessToken) query = query.eq("is_active", true);
    const { data: rows, error } = await query;
    if (error) throw error;
    return rows ?? [];
  });

/** CDA — read events */
export const fetchEvents = createServerFn({ method: "POST" })
  .validator(z.object({ accessToken: z.string().optional() }).optional())
  .handler(async ({ data }) => {
    if (!isSupabaseConfigured()) return [];

    const supabase = await adminOrPublicClient(data?.accessToken);
    let query = supabase.from("events").select("*").order("sort_order");
    if (!data?.accessToken) query = query.eq("is_published", true);
    const { data: rows, error } = await query;
    if (error) throw error;
    return rows ?? [];
  });

/** CDA — read homepage CMS blocks (admin token required for full list) */
export const fetchHomepageBlocks = createServerFn({ method: "POST" })
  .validator(z.object({ accessToken: z.string().optional() }).optional())
  .handler(async ({ data }) => {
    if (!isSupabaseConfigured()) return null;

    const supabase = data?.accessToken
      ? (await requireAdmin(data.accessToken)).supabase
      : getSupabaseServer();

    const statQuery = supabase.from("institute_stats").select("*").order("sort_order");
    const spotlightQuery = supabase.from("institute_spotlights").select("*").order("sort_order");
    const unitQuery = supabase.from("academic_units").select("*").order("sort_order");
    const faqQuery = supabase.from("home_faqs").select("*").order("sort_order");

    const [stats, spotlights, units, faqs] = await Promise.all([
      data?.accessToken ? statQuery : statQuery.eq("is_active", true),
      data?.accessToken ? spotlightQuery : spotlightQuery.eq("is_active", true),
      data?.accessToken ? unitQuery : unitQuery.eq("is_active", true),
      data?.accessToken ? faqQuery : faqQuery.eq("is_active", true),
    ]);

    return {
      stats: stats.data ?? [],
      spotlights: spotlights.data ?? [],
      academicUnits: units.data ?? [],
      faqs: faqs.data ?? [],
    };
  });

/** Map CMS notice row to public notices page item */
export function mapNoticeRow(row: {
  title: string;
  category: string;
  published_at: string;
  priority: "Urgent" | "Important" | "General" | "New";
  file_label: string | null;
  file_url: string | null;
}): NoticeItem {
  const publishedAt = row.published_at.slice(0, 10);
  return {
    title: row.title,
    cat: row.category,
    date: formatDate(row.published_at),
    publishedAt,
    priority: row.priority,
    file: row.file_label ?? "Official notice · JKBOTE",
    fileUrl: row.file_url?.trim() || "https://jkbote.ac.in/notice.php",
    source: "JKBOTE",
  };
}

/** CDA — public notices list for /notices page */
export const fetchPublicNotices = createServerFn({ method: "GET" }).handler(
  async (): Promise<NoticeItem[]> => {
    const rows = await fetchNotices({ data: {} });
    if (!rows?.length) return [];
    return rows.map(mapNoticeRow);
  },
);

/** CDA — page sections (public or admin) */
export const fetchPageSections = createServerFn({ method: "POST" })
  .validator(z.object({ accessToken: z.string().optional() }).optional())
  .handler(async ({ data }) => {
    if (!isSupabaseConfigured()) return [];

    const supabase = data?.accessToken
      ? (await requireAdmin(data.accessToken)).supabase
      : getSupabaseServer();

    let query = supabase.from("page_sections").select("*").order("sort_order");
    if (!data?.accessToken) query = query.eq("is_active", true);
    const { data: rows, error } = await query;
    if (error) throw error;
    return rows ?? [];
  });

/** CDA — explore carousel cards */
export const fetchExploreCards = createServerFn({ method: "POST" })
  .validator(z.object({ accessToken: z.string().optional() }).optional())
  .handler(async ({ data }) => {
    if (!isSupabaseConfigured()) return [];

    const supabase = data?.accessToken
      ? (await requireAdmin(data.accessToken)).supabase
      : getSupabaseServer();

    let query = supabase.from("explore_cards").select("*").order("sort_order");
    if (!data?.accessToken) query = query.eq("is_active", true);
    const { data: rows, error } = await query;
    if (error) throw error;
    return rows ?? [];
  });

/** CDA — media library (images, videos, PDFs) */
export const fetchMediaAssets = createServerFn({ method: "POST" })
  .validator(z.object({ accessToken: z.string().optional() }).optional())
  .handler(async ({ data }) => {
    if (!isSupabaseConfigured()) return [];

    const supabase = data?.accessToken
      ? (await requireAdmin(data.accessToken)).supabase
      : getSupabaseServer();

    let query = supabase.from("media_assets").select("*").order("created_at", { ascending: false });
    if (!data?.accessToken) query = query.eq("is_active", true);
    const { data: rows, error } = await query;
    if (error) throw error;
    return rows ?? [];
  });

/** Build asset_key → public_url map for image resolution */
export function buildMediaUrlMap(
  assets: { asset_key: string | null; public_url: string; is_active: boolean }[] = [],
): Record<string, string> {
  return Object.fromEntries(
    (assets ?? [])
      .filter((a) => a.is_active && a.asset_key && a.public_url)
      .map((a) => [a.asset_key as string, a.public_url]),
  );
}

/** Fetch active media assets and return asset_key → public_url map */
export async function loadMediaUrlMap(): Promise<Record<string, string>> {
  if (!isSupabaseConfigured()) return {};

  try {
    const supabase = getSupabaseServer();
    const { data, error } = await supabase
      .from("media_assets")
      .select("asset_key, public_url, is_active")
      .eq("is_active", true);
    if (error) return {};
    return buildMediaUrlMap(data ?? []);
  } catch {
    return {};
  }
}

/** CDA — admission status (true = open, false = closed) */
export const fetchAdmissionStatus = createServerFn({ method: "GET" }).handler(
  async (): Promise<boolean> => {
    if (!isSupabaseConfigured()) return true;

    try {
      // 1. Prefer service role client on server to bypass RLS and read actual boolean flag
      try {
        const adminSupabase = getSupabaseAdmin();
        const { data: cycle, error } = await adminSupabase
          .from("admission_cycles")
          .select("is_active")
          .order("year", { ascending: false })
          .limit(1)
          .maybeSingle();

        if (!error && cycle) {
          return Boolean(cycle.is_active);
        }
      } catch {
        // Fall back to public client below
      }

      // 2. Public / anon client fallback:
      // Due to RLS policy `Public read admission_cycles` using (is_active = true),
      // if anon query returns a row, is_active is true. If 0 rows return, admissions are closed (false).
      const publicSupabase = getSupabaseServer();
      const { data: publicCycle, error: publicError } = await publicSupabase
        .from("admission_cycles")
        .select("is_active")
        .order("year", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (publicError) {
        return false;
      }

      return Boolean(publicCycle?.is_active);
    } catch {
      return false;
    }
  },
);

/** CDA — read admissions admin data */
export const fetchAdmissionsAdmin = createServerFn({ method: "POST" })
  .validator(z.object({ accessToken: z.string() }))
  .handler(async ({ data }) => {
    if (!isSupabaseConfigured()) return getStaticAdmissionsData();

    const { supabase } = await requireAdmin(data.accessToken);
    const { data: cycle } = await supabase
      .from("admission_cycles")
      .select("*")
      .order("year", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (!cycle) return getStaticAdmissionsData();

    const [steps, documents, dates, faqs, programmes, eligibility] = await Promise.all([
      supabase.from("admission_steps").select("*").eq("cycle_id", cycle.id).order("sort_order"),
      supabase.from("admission_documents").select("*").eq("cycle_id", cycle.id).order("sort_order"),
      supabase.from("admission_dates").select("*").eq("cycle_id", cycle.id).order("sort_order"),
      supabase.from("admission_faqs").select("*").eq("cycle_id", cycle.id).order("sort_order"),
      supabase
        .from("admission_programmes")
        .select("*")
        .eq("cycle_id", cycle.id)
        .order("sort_order"),
      supabase
        .from("admission_eligibility_groups")
        .select("*")
        .eq("cycle_id", cycle.id)
        .order("sort_order"),
    ]);

    return {
      cycle: asCycle(cycle as Record<string, unknown>),
      steps: steps.data ?? [],
      documents: asDocuments(documents.data as Record<string, unknown>[] | null),
      dates: dates.data ?? [],
      faqs: faqs.data ?? [],
      programmes: asProgrammes(programmes.data as Record<string, unknown>[] | null),
      eligibilityGroups: asEligibility(eligibility.data as Record<string, unknown>[] | null),
      source: "supabase" as const,
    };
  });
