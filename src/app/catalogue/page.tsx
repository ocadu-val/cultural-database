import { Suspense } from "react";
import { Results } from "@/components/results";
import { FilterBar } from "@/components/catalogue/filter-bar";
import { Skeleton } from "@/components/ui/skeleton";

const toArray = (value: string | string[] | undefined) => {
  if (Array.isArray(value)) return value;
  return value ? [value] : undefined;
};

export default async function CatalogueResults({
  searchParams,
}: {
  searchParams: Promise<{
    limit?: string;
    page?: string;
    q?: string;
    province?: string | string[];
    org?: string;
    theme?: string | string[];
    category?: string | string[];
  }>;
}) {
  const query = await searchParams;
  const page = parseInt(query.page ?? "1") - 1;
  const limit = parseInt(query.limit ?? "10");

  const params = {
    page,
    limit,
    q: query.q,
    province: toArray(query.province),
    org: query.org,
    theme: toArray(query.theme),
    category: toArray(query.category),
  };

  return (
    <main className="flex-1 pb-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-2xl py-8">
          <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">Explore</p>
          <h1 className="mt-2 font-heading text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">Canadian Cultural Data Catalogue</h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty">
            Search and filter cultural datasets from museums, archives, governments, research initiatives, and the private sector across Canada.
          </p>
        </header>

        <FilterBar search={query.q} />

        <div className="mt-8">
          <Suspense key={JSON.stringify(params)} fallback={<ResultsSkeleton />}>
            <Results {...params} />
          </Suspense>
        </div>
      </div>
    </main>
  );
}

function ResultsSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-8 w-56" />
      </div>
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={i} className="h-64 w-full rounded-xl" />
      ))}
    </div>
  );
}
