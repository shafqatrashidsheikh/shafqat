import { createFileRoute, notFound } from "@tanstack/react-router";
import { DepartmentDetailContent } from "@/components/site/DepartmentDetailContent";
import { getDepartmentBySlug } from "@/lib/departments-data";
import {
  fetchDepartmentBySlug,
  fetchDepartmentGalleryBySlug,
} from "@/server/cda/site-extended";

export const Route = createFileRoute("/academics_/departments/$slug")({
  loader: async ({ params }) => {
    // Official programme content is maintained in GPW_DEPARTMENTS (static source of truth).
    // CMS may supply media overlays and gallery photos when available.
    const staticDepartment = getDepartmentBySlug(params.slug);
    let fromDb = null;
    let gallery = [];
    try {
      const [dbDept, dbGallery] = await Promise.all([
        fetchDepartmentBySlug({ data: { slug: params.slug } }).catch(() => null),
        fetchDepartmentGalleryBySlug({ data: { slug: params.slug } }).catch(() => []),
      ]);
      fromDb = dbDept;
      gallery = dbGallery ?? [];
    } catch {
      fromDb = null;
      gallery = [];
    }

    if (!staticDepartment && !fromDb) throw notFound();

    const baseDept = staticDepartment ?? fromDb!;
    return {
      ...baseDept,
      ...(fromDb?.image ? { image: fromDb.image } : {}),
      gallery,
    };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.name} — Departments — GPW Srinagar`
          : "Department — GPW Srinagar",
      },
      {
        name: "description",
        content:
          loaderData?.heroIntro ??
          loaderData?.overview ??
          "Department at Government Polytechnic for Women, Srinagar.",
      },
      {
        property: "og:title",
        content: loaderData
          ? `${loaderData.name} — GPW Srinagar`
          : "Department — GPW Srinagar",
      },
      {
        property: "og:description",
        content: loaderData?.summary ?? "Official department information at GPW Srinagar.",
      },
      {
        property: "og:url",
        content: loaderData ? `/academics/departments/${loaderData.slug}` : "/academics",
      },
    ],
    links: loaderData
      ? [{ rel: "canonical", href: `/academics/departments/${loaderData.slug}` }]
      : [],
  }),
  component: DepartmentPage,
});

function DepartmentPage() {
  const department = Route.useLoaderData();
  return (
    <DepartmentDetailContent
      department={department}
      gallery={department.gallery}
    />
  );
}
