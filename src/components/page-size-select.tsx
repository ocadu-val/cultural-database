"use client";

import { useLimitQueryParam } from "@/hooks/limit";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const PAGE_SIZES = [10, 25, 50];

export function PageSizeSelect() {
  const { limit, setLimit } = useLimitQueryParam();

  return (
    <div className="flex items-center gap-2">
      <Label htmlFor="page-size" className="text-sm text-muted-foreground">
        Per page
      </Label>
      <Select
        value={limit}
        onValueChange={(value) => {
          if (value !== null) setLimit(value);
        }}
        items={PAGE_SIZES.map((size) => ({ label: String(size), value: size }))}
      >
        <SelectTrigger id="page-size" size="sm" className="w-18 tabular-nums">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {PAGE_SIZES.map((size) => (
              <SelectItem key={size} value={size} className="tabular-nums">
                {size}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
