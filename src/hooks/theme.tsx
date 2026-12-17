"use client";

import { useSearchParams, useRouter } from "next/navigation";

export function useThemeQueryParam() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const themes = searchParams.getAll("theme");

  function toggleTheme(themeSlug: string) {
    const params = new URLSearchParams(searchParams.toString());
    let updatedThemes = [...themes];

    if (updatedThemes.includes(themeSlug)) {
      updatedThemes = updatedThemes.filter((t) => t !== themeSlug);
    } else {
      updatedThemes.push(themeSlug);
    }

    // Remove all existing theme params
    params.delete("theme");

    // Add each theme as a separate parameter
    updatedThemes.forEach((theme) => {
      params.append("theme", theme);
    });

    params.set("page", "1");
    router.replace(`?${params.toString()}`);
  }

  function setThemes(nextThemes: string[]) {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("theme");
    nextThemes.forEach((theme) => {
      params.append("theme", theme);
    });
    params.set("page", "1");
    router.replace(`?${params.toString()}`);
  }

  function clearThemes() {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("theme");
    params.set("page", "1");
    router.replace(`?${params.toString()}`);
  }

  return { themes, toggleTheme, setThemes, clearThemes };
}
