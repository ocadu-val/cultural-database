import Link from "next/link";
import { ArrowUpRightIcon, SearchXIcon } from "lucide-react";

import { Pagination } from "@/components/pagination";
import { PageSizeSelect } from "@/components/page-size-select";
import { paginatedMetadata } from "@/server/queries/paginatedMetadata";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const MICRO_LABEL = "text-[0.6875rem] font-semibold tracking-[0.09em] text-muted-foreground uppercase";

function MetaItem({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className={MICRO_LABEL}>{label}</dt>
      <dd className="mt-1 text-sm wrap-anywhere">{children}</dd>
    </div>
  );
}

function joinOrDash(values: string[] | undefined) {
  return values && values.length > 0 ? values.join(", ") : <span className="text-muted-foreground">—</span>;
}

function coverage(validFrom: number | null, validTo: number | null) {
  if (!validFrom && !validTo) return <span className="text-muted-foreground">—</span>;
  return `${validFrom ?? "…"} – ${validTo ?? "present"}`;
}

export async function Results(params: { page?: number; limit?: number; q?: string; province?: string[]; org?: string; theme?: string[]; category?: string[] }) {
  const { entries, total } = await paginatedMetadata(params);

  const page = params.page ?? 0;
  const limit = params.limit ?? 10;
  const firstItem = total === 0 ? 0 : page * limit + 1;
  const lastItem = Math.min(total, page * limit + entries.length);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {total === 0 ? (
            "No results"
          ) : (
            <>
              Showing{" "}
              <span className="font-medium text-foreground tabular-nums">
                {firstItem}–{lastItem}
              </span>{" "}
              of <span className="font-medium text-foreground tabular-nums">{total}</span> datasets
            </>
          )}
        </p>
        <div className="flex items-center gap-4">
          <PageSizeSelect />
          <Pagination total={total} />
        </div>
      </div>

      {entries.length === 0 ? (
        <Card className="items-center justify-center gap-3 border-2 border-dashed bg-transparent py-16 text-center ring-0">
          <SearchXIcon className="size-8 text-muted-foreground" strokeWidth={1.5} />
          <div className="px-6">
            <p className="font-medium">No datasets match your search</p>
            <p className="mt-1 text-sm text-muted-foreground">Try removing a filter or searching for a broader term.</p>
          </div>
        </Card>
      ) : (
        <ul className="flex flex-col gap-4">
          {entries.map((e) => (
            <li key={`row-${e.slug}`}>
              <Card className="relative h-full transition-shadow hover:shadow-md hover:ring-foreground/20">
                <CardHeader className="gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {e.orgType && <Badge variant="secondary">{e.orgType}</Badge>}
                    {e.accessType && (
                      <Badge variant="secondary" className={e.accessType === "Public" ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400" : ""}>
                        {e.accessType === "Public" ? "Open access" : "Closed access"}
                      </Badge>
                    )}
                    {e.indigenousData && <Badge variant="secondary" className="bg-amber-500/12 text-amber-700 dark:text-amber-400">Indigenous data</Badge>}
                    {e.provinceCode && (
                      <Badge variant="outline" className="ml-auto tracking-wide">
                        {e.provinceCode}
                      </Badge>
                    )}
                  </div>

                  <CardTitle className="text-lg leading-tight">
                    <Link href={`/catalogue/${e.slug}`} className="after:absolute after:inset-0 group-hover/card:underline focus-visible:underline focus-visible:outline-none">
                      {e.name}
                    </Link>
                    <ArrowUpRightIcon className="ml-1 inline size-4 shrink-0 text-muted-foreground transition-transform group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5" />
                  </CardTitle>

                  <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-muted-foreground">
                    <span>
                      Owner: <span className="text-foreground">{e.owner ?? "—"}</span>
                    </span>
                    <span aria-hidden>·</span>
                    <span>
                      Host: <span className="text-foreground">{e.host ?? "—"}</span>
                    </span>
                  </p>
                </CardHeader>

                <CardContent>
                  <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{e.description ?? "No description available"}</p>
                </CardContent>

                <CardFooter className="items-start">
                  <dl className="grid w-full gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                    <MetaItem label="Theme">{joinOrDash(e.themes)}</MetaItem>
                    <MetaItem label="Cultural categories">{joinOrDash(e.culturalDomains)}</MetaItem>
                    <MetaItem label="Transversal categories">{joinOrDash(e.transversalDomains)}</MetaItem>
                    <MetaItem label="Location relevance">{joinOrDash(e.locations)}</MetaItem>
                    <MetaItem label="Coverage">{coverage(e.validFrom, e.validTo)}</MetaItem>
                    <MetaItem label="Languages">
                      {e.languages && e.languages.length > 0 ? (
                        <span className="flex flex-wrap gap-1">
                          {e.languages.map((l, i) => (
                            <Badge key={`${e.slug}-lang-${i}`} variant="outline">
                              {l}
                            </Badge>
                          ))}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </MetaItem>
                  </dl>
                </CardFooter>
              </Card>
            </li>
          ))}
        </ul>
      )}

      {entries.length > 0 && (
        <div className="flex justify-end">
          <Pagination total={total} />
        </div>
      )}
    </div>
  );
}
