"use client";

import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SectionSaveState } from "./types";

export function SaveButton({ state, onSaveAction }: { state: SectionSaveState; onSaveAction: () => void }) {
  return (
    <Button
      onClick={onSaveAction}
      disabled={state === "saving"}
      variant={state === "error" ? "destructive" : "default"}
      size="sm"
      className="min-w-22 transition-all duration-200"
    >
      {state === "saving" && <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />}
      {state === "success" && <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />}
      {state === "error" && <AlertCircle className="mr-1.5 h-3.5 w-3.5" />}
      {state === "saving" ? "Saving…" : state === "success" ? "Saved" : state === "error" ? "Retry" : "Save"}
    </Button>
  );
}

export function SectionDot({ color }: { color: string }) {
  return <span className={`inline-block w-2 h-2 rounded-full shrink-0 ${color}`} />;
}
