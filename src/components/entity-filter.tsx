"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { useOrgQueryParam } from "@/hooks/entity";
import { getEntities } from "@/actions/get-entities";
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { FilterField, FilterFieldSkeleton } from "@/components/filters/filter-field";

type EntityOption = { id: string; label: string };

export default function EntityFilter() {
  const { org, setOrg, clearOrg } = useOrgQueryParam();
  const { data, isLoading } = useQuery({
    queryKey: ["entities"],
    queryFn: getEntities,
  });

  const selected = useMemo(() => data?.find((item) => item.id === org) ?? null, [data, org]);

  if (!data || isLoading) {
    return <FilterFieldSkeleton label="Type of entity" />;
  }

  return (
    <FilterField htmlFor="entity-filter" label="Type of entity" count={org ? 1 : 0} onClear={clearOrg}>
      <Combobox
        items={data}
        value={selected}
        onValueChange={(item) => {
          if (item) {
            setOrg(item.id);
          } else {
            clearOrg();
          }
        }}
        itemToStringLabel={(item) => item.label}
        itemToStringValue={(item) => item.id}
        isItemEqualToValue={(a, b) => a.id === b.id}
      >
        <ComboboxInput id="entity-filter" placeholder="Any entity" className="h-9 w-full [&_input]:h-9" showClear />
        <ComboboxContent>
          <ComboboxEmpty>No entities found.</ComboboxEmpty>
          <ComboboxList>
            {(item: EntityOption) => (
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
