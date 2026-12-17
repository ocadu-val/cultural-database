"use client";

import { useSearchParams, useRouter } from "next/navigation";

export function useProvinceQueryParam() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const provinces = searchParams.getAll("province");

  function toggleProvince(provinceCode: string) {
    const params = new URLSearchParams(searchParams.toString());
    let updatedProvinces = [...provinces];

    if (updatedProvinces.includes(provinceCode)) {
      updatedProvinces = updatedProvinces.filter((p) => p !== provinceCode);
    } else {
      updatedProvinces.push(provinceCode);
    }

    // Remove all existing province params
    params.delete("province");

    // Add each province as a separate parameter
    updatedProvinces.forEach((province) => {
      params.append("province", province);
    });

    params.set("page", "1");
    router.replace(`?${params.toString()}`);
  }

  function setProvinces(nextProvinces: string[]) {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("province");
    nextProvinces.forEach((province) => {
      params.append("province", province);
    });
    params.set("page", "1");
    router.replace(`?${params.toString()}`);
  }

  function clearProvinces() {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("province");
    params.set("page", "1");
    router.replace(`?${params.toString()}`);
  }

  return { provinces, toggleProvince, setProvinces, clearProvinces };
}
