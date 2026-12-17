"use client";

import { useThemeQueryParam } from "@/hooks/theme";
import { getThemes, getThemesByIds } from "@/actions/get-themes";
import { MultiComboboxFilter } from "@/components/filters/multi-combobox-filter";

export default function ThemeFilter() {
  const { themes, setThemes, clearThemes } = useThemeQueryParam();

  return (
    <MultiComboboxFilter
      id="theme-filter"
      label="Theme"
      placeholder="Any theme"
      emptyMessage="No themes found."
      queryKey="themes"
      fetchOptions={getThemes}
      fetchOptionsByIds={getThemesByIds}
      value={themes}
      onChange={setThemes}
      onClear={clearThemes}
    />
  );
}
