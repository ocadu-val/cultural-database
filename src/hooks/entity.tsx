"use client";

import { useSearchParams, useRouter } from "next/navigation";

export function useOrgQueryParam() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const org = searchParams.get("org");

  function setOrg(entityCode: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("org", entityCode);
    params.set("page", "1");
    router.replace(`?${params.toString()}`);
  }

  function clearOrg() {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("org");
    params.set("page", "1");
    router.replace(`?${params.toString()}`);
  }

  return { org, setOrg, clearOrg };
}
