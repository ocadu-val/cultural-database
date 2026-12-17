"use client";

import { useSearchParams, useRouter } from "next/navigation";

export function useLimitQueryParam() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const limit = Number(searchParams.get("limit") ?? "10");

  function setLimit(limit: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("limit", String(limit));
    params.set("page", "1");
    router.replace(`?${params.toString()}`);
  }

  return { limit, setLimit };
}
