import { fetchHeaderNav, fetchInstituteSettings, fetchNavLinks } from "@/server/cda/site-extended";
import { fetchLiveJkboteNotices } from "@/server/cda/jkbote-notices";
import { fetchAdmissionStatus } from "@/server/cda/content";
import {
  INSTITUTE,
  HEADER_CTA_PILLS,
  UTILITY_STRIP,
  FOOTER_QUICK_LINKS,
  FOOTER_ACADEMIC_LINKS,
  FOOTER_MANDATORY_LINKS,
} from "@/lib/site-data";
import type { HeaderCtaPill } from "@/lib/site-data";
import type { InstituteSettings } from "@/lib/supabase/types";
import type { DbNavLink } from "@/lib/supabase/types";
import type { JkboteCachePayload } from "@/lib/jkbote-live";

export type SiteChromeData = {
  institute: InstituteSettings;
  headerNav: HeaderCtaPill[];
  navLinks: DbNavLink[];
  liveNotices: JkboteCachePayload | null;
  isAdmissionOpen: boolean;
};

/** Prefer current official Academics and About menus — ensures canonical options are present. */
function normalizeHeaderNav(nav: HeaderCtaPill[], isAdmissionOpen = true): HeaderCtaPill[] {
  let result = [...nav];

  const aboutCanonical = HEADER_CTA_PILLS.find((p) => p.label === "About");
  if (aboutCanonical) {
    const existingIndex = result.findIndex((p) => p.label === "About");
    if (existingIndex >= 0) {
      result[existingIndex] = {
        ...result[existingIndex],
        to: aboutCanonical.to,
        items: aboutCanonical.items.map((item) => ({ ...item })),
      };
    } else {
      result.unshift(aboutCanonical);
    }
  }

  const admissionsCanonical = HEADER_CTA_PILLS.find((p) => p.label === "Admissions");
  if (admissionsCanonical) {
    const existingIndex = result.findIndex((p) => p.label === "Admissions");
    const baseItems = admissionsCanonical.items.map((item) => ({ ...item }));
    const filteredItems = isAdmissionOpen
      ? baseItems
      : baseItems.filter((item) => item.action !== "apply-online" && item.label !== "Apply Now");

    if (existingIndex >= 0) {
      result[existingIndex] = {
        ...result[existingIndex],
        to: admissionsCanonical.to,
        items: filteredItems,
      };
    } else {
      result.push({
        ...admissionsCanonical,
        items: filteredItems,
      });
    }
  }

  const academicsCanonical = HEADER_CTA_PILLS.find((p) => p.label === "Academics");
  if (academicsCanonical) {
    result = result.map((pill) => {
      if (pill.label !== "Academics") return pill;
      return {
        ...pill,
        to: academicsCanonical.to,
        items: academicsCanonical.items.map((item) => ({ ...item })),
      };
    });
  }

  if (!isAdmissionOpen) {
    result = result.map((pill) => {
      if (
        pill.label === "Admissions" ||
        pill.items.some((i) => i.action === "apply-online" || i.label === "Apply Now")
      ) {
        return {
          ...pill,
          items: pill.items.filter(
            (item) => item.action !== "apply-online" && item.label !== "Apply Now",
          ),
        };
      }
      return pill;
    });
  }

  return result;
}

function canonicalFooterGroup(
  group: "footer_quick" | "footer_academic" | "footer_mandatory",
  items: readonly { label: string; to: string }[],
): DbNavLink[] {
  return items.map((item, i) => ({
    id: `${group}-canonical-${i}`,
    link_group: group,
    label: item.label,
    href: item.to,
    sort_order: i + 1,
    is_active: true,
  }));
}

/**
 * Keep utility/header CMS rows, but always publish the official footer link sets.
 * Prevents empty Quick Links / mandatory bar when CMS only has utility_strip rows.
 */
function normalizeNavLinks(links: DbNavLink[]): DbNavLink[] {
  const preserved = links.filter(
    (l) =>
      l.link_group !== "footer_quick" &&
      l.link_group !== "footer_academic" &&
      l.link_group !== "footer_mandatory",
  );

  return [
    ...preserved,
    ...canonicalFooterGroup("footer_quick", FOOTER_QUICK_LINKS),
    ...canonicalFooterGroup("footer_academic", FOOTER_ACADEMIC_LINKS),
    ...canonicalFooterGroup("footer_mandatory", FOOTER_MANDATORY_LINKS),
  ];
}

function utilityAsNavLinks(): DbNavLink[] {
  return UTILITY_STRIP.map((l, i) => ({
    id: String(i),
    link_group: "utility_strip",
    label: l.label,
    href: l.to,
    sort_order: i + 1,
    is_active: true,
  }));
}

export async function loadSiteChrome(): Promise<SiteChromeData> {
  try {
    const [institute, headerNav, navLinks, liveNotices, isAdmissionOpen] = await Promise.all([
      fetchInstituteSettings(),
      fetchHeaderNav(),
      fetchNavLinks(),
      fetchLiveJkboteNotices({ data: { limit: 20 } }).catch(() => null),
      fetchAdmissionStatus().catch(() => true),
    ]);

    const resolvedNav = headerNav?.length ? headerNav : [...HEADER_CTA_PILLS];
    const resolvedLinks = navLinks?.length ? navLinks : utilityAsNavLinks();

    return {
      institute: institute ?? INSTITUTE,
      headerNav: normalizeHeaderNav(resolvedNav, isAdmissionOpen),
      navLinks: normalizeNavLinks(resolvedLinks),
      liveNotices,
      isAdmissionOpen,
    };
  } catch {
    return {
      institute: INSTITUTE,
      headerNav: normalizeHeaderNav([...HEADER_CTA_PILLS], true),
      navLinks: normalizeNavLinks(utilityAsNavLinks()),
      liveNotices: null,
      isAdmissionOpen: true,
    };
  }
}

export function navLinksByGroup(links: DbNavLink[] | null | undefined, group: string) {
  return (links ?? [])
    .filter((l) => l.link_group === group && l.is_active)
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((l) => ({ label: l.label, to: l.href }));
}
