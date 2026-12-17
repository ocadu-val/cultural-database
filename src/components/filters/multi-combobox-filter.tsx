"use client";

import { useMemo, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useDebounce } from "use-debounce";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from "@/components/ui/combobox";
import { FilterField, FilterFieldSkeleton } from "@/components/filters/filter-field";

export type ComboboxOption = { id: string; label: string };

/**
 * Selected ids can outlive the current search results, so labels resolved in
 * earlier fetches are cached to keep chips readable while filtering. Ids that
 * were never fetched — e.g. preselected through the URL — are resolved by
 * `fetchOptionsByIds`, since the search results are capped and may not contain
 * them.
 */
export function MultiComboboxFilter({
  id,
  label,
  placeholder,
  emptyMessage,
  queryKey,
  fetchOptions,
  fetchOptionsByIds,
  value,
  onChange,
  onClear,
}: {
  id: string;
  label: string;
  placeholder: string;
  emptyMessage: string;
  queryKey: string;
  fetchOptions: (search: string) => Promise<ComboboxOption[]>;
  fetchOptionsByIds?: (ids: string[]) => Promise<ComboboxOption[]>;
  value: string[];
  onChange: (ids: string[]) => void;
  onClear: () => void;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch] = useDebounce(searchQuery, 300);
  const [knownItems, setKnownItems] = useState<Record<string, ComboboxOption>>({});

  const { data, isLoading, isFetching } = useQuery({
    queryKey: [queryKey, debouncedSearch],
    queryFn: () => fetchOptions(debouncedSearch),
    placeholderData: keepPreviousData,
  });

  const selectedIds = useMemo(() => [...value].sort(), [value]);

  const { data: selectedData, isLoading: isLoadingSelected } = useQuery({
    queryKey: [queryKey, "by-ids", selectedIds],
    queryFn: () => fetchOptionsByIds!(selectedIds),
    enabled: !!fetchOptionsByIds && selectedIds.length > 0,
    staleTime: Infinity,
  });

  const selectedItems = useMemo(() => {
    const byId: Record<string, ComboboxOption> = { ...knownItems };
    data?.forEach((item) => {
      byId[item.id] = item;
    });
    selectedData?.forEach((item) => {
      byId[item.id] = item;
    });
    return value.map((itemId) => byId[itemId] ?? { id: itemId, label: itemId });
  }, [value, data, selectedData, knownItems]);

  const items = useMemo(() => {
    const merged = [...(data ?? [])];
    selectedItems.forEach((item) => {
      if (!merged.some((result) => result.id === item.id)) {
        merged.push(item);
      }
    });
    return merged;
  }, [data, selectedItems]);

  const rememberItems = (options: ComboboxOption[]) => {
    setKnownItems((prev) => {
      const next = { ...prev };
      options.forEach((item) => {
        next[item.id] = item;
      });
      return next;
    });
  };

  if ((!data && isLoading) || isLoadingSelected) {
    return <FilterFieldSkeleton label={label} />;
  }

  return (
    <FilterField htmlFor={id} label={label} count={value.length} onClear={onClear}>
      <Combobox
        items={items}
        multiple
        filter={null}
        value={selectedItems}
        onValueChange={(nextItems) => {
          rememberItems(nextItems);
          onChange(nextItems.map((item) => item.id));
        }}
        onInputValueChange={(nextValue, { reason }) => {
          if (reason === "item-press") return;
          if (data) rememberItems(data);
          setSearchQuery(nextValue);
        }}
        itemToStringLabel={(item) => item.label}
        itemToStringValue={(item) => item.id}
        isItemEqualToValue={(a, b) => a.id === b.id}
      >
        <ComboboxChips className="min-h-9 w-full">
          <ComboboxValue>
            {selectedItems.map((item) => (
              <ComboboxChip key={item.id} aria-label={item.label}>
                {item.label}
              </ComboboxChip>
            ))}
          </ComboboxValue>
          <ComboboxChipsInput id={id} placeholder={selectedItems.length > 0 ? "" : placeholder} />
        </ComboboxChips>
        <ComboboxContent>
          {isFetching && <div className="px-2 py-1.5 text-sm text-muted-foreground">Searching…</div>}
          <ComboboxEmpty>{emptyMessage}</ComboboxEmpty>
          <ComboboxList>
            {(item: ComboboxOption) => (
              <ComboboxItem key={item.id} value={item}>
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </FilterField>
  );
}
