import { Suspense } from "react";

import { Search } from "@/components/search";
import { ProvinceFilter } from "@/components/province-filter";
import EntityFilter from "@/components/entity-filter";
import ThemeFilter from "@/components/theme-filter";
import CategoryFilter from "@/components/catalogue/category-filter";
import { ClearAllFilters } from "@/components/filters/clear-all-filters";
import { FilterFieldSkeleton } from "@/components/filters/filter-field";
import { Skeleton } from "@/components/ui/skeleton";

export function FilterBar({ search }: { search?: string }) {
  return (
    <section aria-label="Catalogue filters" className="rounded-2xl bg-card p-4 ring-1 ring-foreground/10 sm:p-5">
      <div className="flex flex-col gap-5">
        <Suspense fallback={<Skeleton className="h-[4.25rem] w-full rounded-xl" />}>
          <Search search={search} />
        </Suspense>

        <div className="grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2 xl:grid-cols-3">
          <Suspense fallback={<FilterFieldSkeleton label="Type of entity" />}>
            <EntityFilter />
          </Suspense>
          <Suspense fallback={<FilterFieldSkeleton label="Theme" />}>
            <ThemeFilter />
          </Suspense>
          <Suspense fallback={<FilterFieldSkeleton label="Category" />}>
            <CategoryFilter />
          </Suspense>
        </div>

        <Suspense fallback={<FilterFieldSkeleton label="Location" />}>
          <ProvinceFilter />
        </Suspense>

        <Suspense fallback={null}>
          <ClearAllFilters />
        </Suspense>
      </div>
    </section>
  );
}
