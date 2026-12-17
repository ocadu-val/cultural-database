"use client";

import { useSearchParams, useRouter } from "next/navigation";

export function usePageQueryParam() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const page = Number(searchParams.get("page")) || 1;

  function setPage(page: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(page));
    router.replace(`?${params.toString()}`);
  }

  return { page, setPage };
}
