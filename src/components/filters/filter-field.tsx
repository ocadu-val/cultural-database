"use client";

import type * as React from "react";
import { XIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export function FilterField({
  htmlFor,
  label,
  count = 0,
  onClear,
  className,
  children,
}: {
  htmlFor?: string;
  label: string;
  count?: number;
  onClear?: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <div className="flex h-5 items-center gap-1.5">
        <Label htmlFor={htmlFor} className="text-[0.6875rem] font-semibold tracking-[0.09em] text-muted-foreground uppercase">
          {label}
        </Label>
        {count > 0 && (
          <Badge variant="secondary" className="h-4 min-w-4 px-1 text-[0.625rem] tabular-nums">
            {count}
          </Badge>
        )}
        {onClear && count > 0 && (
          <Button variant="ghost" size="xs" onClick={onClear} className="ml-auto h-5 px-1 text-[0.6875rem] text-muted-foreground hover:text-foreground">
            <XIcon />
            Clear
          </Button>
        )}
      </div>
      {children}
    </div>
  );
}

export function FilterFieldSkeleton({ label, className }: { label: string; className?: string }) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <div className="flex h-5 items-center">
        <span className="text-[0.6875rem] font-semibold tracking-[0.09em] text-muted-foreground uppercase">{label}</span>
      </div>
      <div className="h-9 w-full animate-pulse rounded-lg bg-muted" />
    </div>
  );
}
