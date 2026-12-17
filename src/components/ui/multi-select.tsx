"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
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

type Option = { value: string; label: string };

interface MultiSelectProps {
  options: Option[];
  value?: string[];
  onChange?: (value: string[]) => void;
  placeholder?: string;
  className?: string;
  width?: string;
  isLoading?: boolean;
  id?: string;
  disabled?: boolean;
}

export function MultiSelect({
  options,
  value = [],
  onChange,
  placeholder = "Select items...",
  className,
  width = "w-full",
  isLoading = false,
  id,
  disabled = false,
}: MultiSelectProps) {
  const selectedItems = React.useMemo(() => options.filter((option) => value.includes(option.value)), [options, value]);

  return (
    <Combobox
      items={options}
      multiple
      value={selectedItems}
      onValueChange={(items) => onChange?.(items.map((item) => item.value))}
      itemToStringLabel={(item) => item.label}
      itemToStringValue={(item) => item.value}
      isItemEqualToValue={(a, b) => a.value === b.value}
      disabled={disabled || isLoading}
    >
      <ComboboxChips className={cn(width, className)}>
        <ComboboxValue>
          {selectedItems.map((item) => (
            <ComboboxChip key={item.value} aria-label={item.label}>
              {item.label}
            </ComboboxChip>
          ))}
        </ComboboxValue>
        <ComboboxChipsInput id={id} placeholder={isLoading ? "Loading..." : selectedItems.length > 0 ? "" : placeholder} disabled={disabled || isLoading} />
      </ComboboxChips>
      <ComboboxContent>
        <ComboboxEmpty>{isLoading ? "Loading..." : "No options found."}</ComboboxEmpty>
        <ComboboxList>
          {(item: Option) => (
            <ComboboxItem key={item.value} value={item}>
              {item.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
