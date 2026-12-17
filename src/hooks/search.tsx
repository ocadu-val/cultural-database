"use client";

import { useSearchParams, useRouter } from "next/navigation";

export function useSearchQueryParam() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const search = searchParams.get("q");

  function setSearch(search: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("q", search);
    params.set("page", "1");
    router.push(`?${params.toString()}`);
  }

  function clearSearch() {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("q");
    params.set("page", "1");
    router.push(`?${params.toString()}`);
  }

  return { search, setSearch, clearSearch };
}
