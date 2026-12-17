"use client";

import { useSearchParams, useRouter } from "next/navigation";

export function useCategoryQueryParam() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const categories = searchParams.getAll("category");

  function toggleCategory(categorySlug: string) {
    const params = new URLSearchParams(searchParams.toString());
    let updatedCategories = [...categories];

    if (updatedCategories.includes(categorySlug)) {
      updatedCategories = updatedCategories.filter((t) => t !== categorySlug);
    } else {
      updatedCategories.push(categorySlug);
    }

    // Remove all existing theme params
    params.delete("category");

    // Add each theme as a separate parameter
    updatedCategories.forEach((category) => {
      params.append("category", category);
    });

    params.set("page", "1");
    router.replace(`?${params.toString()}`);
  }

  function setCategories(nextCategories: string[]) {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("category");
    nextCategories.forEach((category) => {
      params.append("category", category);
    });
    params.set("page", "1");
    router.replace(`?${params.toString()}`);
  }

  function clearCategories() {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("category");
    params.set("page", "1");
    router.replace(`?${params.toString()}`);
  }

  return { categories, toggleCategory, setCategories, clearCategories };
}
