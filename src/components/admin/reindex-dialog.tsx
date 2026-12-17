"use client";

import * as React from "react";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { reindexAllMetadata } from "@/actions/admin/reindex-metadata";
import { RefreshCw, CheckCircle2, AlertCircle } from "lucide-react";

type ProgressUpdate = {
  phase: "cleanup" | "indexing" | "complete" | "error";
  current?: number;
  total?: number;
  status: string;
  error?: string;
};

export function ReindexDialog({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isIndexing, setIsIndexing] = useState(false);
  const [phase, setPhase] = useState<ProgressUpdate["phase"] | null>(null);
  const [current, setCurrent] = useState(0);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);

  const handleStart = async () => {
    setIsIndexing(true);
    setError(null);
    setIsComplete(false);
    setCurrent(0);
    setTotal(0);
    setStatus("Initializing...");

    try {
      const stream = await reindexAllMetadata();
      const reader = stream.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (line.trim()) {
            try {
              const update: ProgressUpdate = JSON.parse(line);
              setPhase(update.phase);
              setStatus(update.status);

              if (update.current !== undefined) {
                setCurrent(update.current);
              }
              if (update.total !== undefined) {
                setTotal(update.total);
              }

              if (update.error) {
                setError(update.error);
                setIsIndexing(false);
              }

              if (update.phase === "complete") {
                setIsComplete(true);
                setIsIndexing(false);
              }

              if (update.phase === "error") {
                setIsIndexing(false);
              }
            } catch (parseError) {
              console.error("Failed to parse progress update:", parseError);
            }
          }
        }
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error occurred";
      setError(errorMessage);
      setIsIndexing(false);
      setPhase("error");
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (!isIndexing) {
      setIsOpen(open);
      if (!open) {
        // Reset state when dialog closes
        setPhase(null);
        setCurrent(0);
        setTotal(0);
        setStatus("");
        setError(null);
        setIsComplete(false);
      }
    }
  };

  const progressPercentage = total > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger render={children as React.ReactElement} />
      <DialogContent className="sm:max-w-md" showCloseButton={!isIndexing}>
        <DialogHeader>
          <DialogTitle>Re-index Meilisearch</DialogTitle>
          <DialogDescription>
            This will sync all metadata entries from the database to Meilisearch and remove any orphaned documents that no longer exist in the database.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {error ? (
            <div className="flex items-center gap-2 text-destructive">
              <AlertCircle className="h-5 w-5" />
              <div className="flex-1">
                <p className="font-medium">Error</p>
                <p className="text-sm">{error}</p>
              </div>
            </div>
          ) : isComplete ? (
            <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
              <CheckCircle2 className="h-5 w-5" />
              <p className="font-medium">Re-indexing complete!</p>
            </div>
          ) : null}

          {phase && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {phase === "cleanup" && "Phase 1: Cleaning up orphaned documents"}
                  {phase === "indexing" && "Phase 2: Indexing entries"}
                  {phase === "complete" && "Complete"}
                  {phase === "error" && "Error"}
                </span>
                {total > 0 && (
                  <span className="font-medium">
                    {current} / {total}
                  </span>
                )}
              </div>
              {total > 0 && <Progress value={progressPercentage} className="h-2" />}
              <p className="text-sm text-muted-foreground">{status}</p>
            </div>
          )}

          {!phase && !isIndexing && <p className="text-sm text-muted-foreground">Click Start to begin re-indexing.</p>}
        </div>

        <DialogFooter>
          {isIndexing ? (
            <Button variant="outline" disabled>
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              Indexing...
            </Button>
          ) : (
            <>
              <Button variant="outline" onClick={() => handleOpenChange(false)}>
                {isComplete || error ? "Close" : "Cancel"}
              </Button>
              {!isComplete && !error && (
                <Button onClick={handleStart} disabled={isIndexing}>
                  Start
                </Button>
              )}
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
