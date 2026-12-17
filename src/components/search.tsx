"use client";

import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { SearchIcon, XIcon } from "lucide-react";

import { useSearchQueryParam } from "@/hooks/search";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";

export const Search = ({ search }: { search?: string }) => {
  const { setSearch, clearSearch } = useSearchQueryParam();
  const [localSearch, setLocalSearch] = useState(search ?? "");

  const handleSearch = useDebouncedCallback((s: string) => {
    setSearch(s);
  }, 800);

  const onTypeSearch = (s: string) => {
    setLocalSearch(s);
    handleSearch(s);
  };

  const onClearSearch = () => {
    setLocalSearch("");
    handleSearch.cancel();
    clearSearch();
  };

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="catalogue-search" className="text-[0.6875rem] font-semibold tracking-[0.09em] text-muted-foreground uppercase">
        Search
      </Label>
      <InputGroup className="h-11 rounded-xl">
        <InputGroupAddon align="inline-start" className="pl-3">
          <SearchIcon className="size-4.5 text-muted-foreground" />
        </InputGroupAddon>
        <InputGroupInput
          id="catalogue-search"
          type="search"
          className="h-11 text-base [&::-webkit-search-cancel-button]:hidden"
          placeholder="Search datasets by name, description, or organization…"
          value={localSearch}
          onChange={(e) => onTypeSearch(e.target.value)}
        />
        {localSearch && (
          <InputGroupAddon align="inline-end" className="pr-2">
            <InputGroupButton size="icon-sm" onClick={onClearSearch} aria-label="Clear search" className="size-7 rounded-lg">
              <XIcon />
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>
    </div>
  );
};
