"use client";

import { useCategoryQueryParam } from "@/hooks/category";
import { getCategories, getCategoriesByIds } from "@/actions/get-categories";
import { MultiComboboxFilter } from "@/components/filters/multi-combobox-filter";

export default function CategoryFilter() {
  const { categories, setCategories, clearCategories } = useCategoryQueryParam();

  return (
    <MultiComboboxFilter
      id="category-filter"
      label="Category"
      placeholder="Any category"
      emptyMessage="No categories found."
      queryKey="categories"
      fetchOptions={getCategories}
      fetchOptionsByIds={getCategoriesByIds}
      value={categories}
      onChange={setCategories}
      onClear={clearCategories}
    />
  );
}
