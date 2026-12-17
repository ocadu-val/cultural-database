"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FilterXIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

const FILTER_PARAMS = ["q", "province", "org", "theme", "category"];

export function ClearAllFilters() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const activeCount = FILTER_PARAMS.reduce((count, param) => count + searchParams.getAll(param).filter(Boolean).length, 0);

  if (activeCount === 0) return null;

  const clearAll = () => {
    const params = new URLSearchParams(searchParams.toString());
    FILTER_PARAMS.forEach((param) => params.delete(param));
    params.set("page", "1");
    router.replace(`?${params.toString()}`);
  };

  return (
    <div className="flex items-center gap-3 border-t border-dashed pt-3 text-sm">
      <span className="text-muted-foreground">
        <span className="font-medium text-foreground tabular-nums">{activeCount}</span> filter{activeCount === 1 ? "" : "s"} applied
      </span>
      <Button variant="ghost" size="sm" onClick={clearAll} className="text-muted-foreground hover:text-foreground">
        <FilterXIcon />
        Clear all
      </Button>
    </div>
  );
}
