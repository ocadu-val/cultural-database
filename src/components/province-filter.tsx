"use client";

import { useProvinceQueryParam } from "@/hooks/province-code";
import { FilterField } from "@/components/filters/filter-field";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const AVAILABLE_PROVINCES = [
  { code: "NL", name: "Newfoundland and Labrador" },
  { code: "QC", name: "Quebec" },
  { code: "ON", name: "Ontario" },
  { code: "BC", name: "British Columbia" },
  { code: "CA", name: "National Level" },
];

export const ProvinceFilter = () => {
  const { provinces, setProvinces, clearProvinces } = useProvinceQueryParam();

  return (
    <FilterField label="Location" count={provinces.length} onClear={clearProvinces}>
      <ToggleGroup multiple value={provinces} onValueChange={setProvinces} variant="outline" spacing={1.5} className="flex-wrap">
        {AVAILABLE_PROVINCES.map(({ code, name }) => (
          <Tooltip key={code}>
            <TooltipTrigger
              render={
                <ToggleGroupItem
                  value={code}
                  aria-label={name}
                  className="h-9 px-3.5 font-medium tracking-wide aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                />
              }
            >
              {code}
            </TooltipTrigger>
            <TooltipContent>{name}</TooltipContent>
          </Tooltip>
        ))}
      </ToggleGroup>
    </FilterField>
  );
};
