import { datasetsIndex } from "../db/search";

export async function paginatedMetadata({
  page = 0,
  limit = 10,
  q,
  province,
  org,
  theme,
  category,
}: {
  page?: number;
  limit?: number;
  q?: string;
  province?: string[];
  org?: string;
  theme?: string[];
  category?: string[];
}) {
  const filter = [];

  if (province) filter.push(`(${province.map((p) => `provinceCode = ${p}`).join(" OR ")})`);
  if (org) filter.push(`orgTypeSlug = ${org}`);
  if (theme) filter.push(`(${theme.map((t) => `themeIds = ${t}`).join(" OR ")})`);
  if (category) {
    filter.push(
      `(${category.map((c) => `culturalDomainIds = ${c}`).join(" OR ")}) OR (${category.map((c) => `transversalDomainIds = ${c}`).join(" OR ")}) OR (${category.map((c) => `relatedDomainIds = ${c}`).join(" OR ")})`,
    );
  }

  const es = await datasetsIndex.search(q ?? "", {
    page: page + 1,
    hitsPerPage: limit,
    filter,
  });
  return { entries: es.hits, total: es.totalHits };
}
