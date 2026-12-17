"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import { GitMerge } from "lucide-react";

export interface MergeEntry {
  id: number;
  [key: string]: unknown;
}

interface MergeDialogProps {
  onMerge: (_keeperId: number, _duplicateId: number) => Promise<void>;
  entry1: MergeEntry | null;
  entry2: MergeEntry | null;
  tableName: string;
}

export function MergeDialog({ onMerge, entry1, entry2, tableName }: MergeDialogProps) {
  const initializeSelectedFields = (): Record<string, "entry1" | "entry2"> => {
    if (!entry1 || !entry2) return {};
    const allKeys = Array.from(new Set([...Object.keys(entry1), ...Object.keys(entry2)])).filter((key) => key !== "id");
    const fields: Record<string, "entry1" | "entry2"> = {};
    allKeys.forEach((key) => {
      // Always default to entry1
      fields[key] = "entry1";
    });
    return fields;
  };

  const [selectedFields, setSelectedFields] = useState<Record<string, "entry1" | "entry2">>(initializeSelectedFields);
  const [isMerging, setIsMerging] = useState(false);

  const allKeys = Array.from(new Set([...Object.keys(entry1 ?? {}), ...Object.keys(entry2 ?? {})])).filter((key) => key !== "id");

  const handleMerge = async () => {
    if (!entry1 || !entry2) return;
    setIsMerging(true);
    try {
      await onMerge(entry1.id, entry2.id);
      toast.success(`${tableName} entries merged successfully`);
    } catch (error) {
      console.error("Merge error:", error);
      toast.error(error instanceof Error ? error.message : "Failed to merge entries. Please try again.");
    } finally {
      setIsMerging(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" className="bg-blue-50 hover:bg-blue-100 dark:bg-blue-950 dark:hover:bg-blue-900" />}>
        <GitMerge className="mr-2 h-4 w-4" />
        Merge Selected
      </DialogTrigger>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Merge {tableName} Entries</DialogTitle>
          <DialogDescription>
            Select which values to keep for each field. The duplicate entry will be deleted and all references will be updated to point to the kept entry.
          </DialogDescription>
        </DialogHeader>
        {entry1 && entry2 && (
          <MergeDialogContent entry1={entry1} entry2={entry2} allKeys={allKeys} selectedFields={selectedFields} onSelectedFieldsChange={setSelectedFields} />
        )}
        <DialogFooter>
          <DialogClose render={<Button type="button" variant="outline" disabled={isMerging} />}>Cancel</DialogClose>
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="destructive" disabled={isMerging} />}>Merge Entries</AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Confirm Merge</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to merge these {tableName} entries? The duplicate entry will be deleted and all references will be updated.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel disabled={isMerging}>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleMerge} disabled={isMerging}>
                  {isMerging ? "Merging..." : "Merge Entries"}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function MergeDialogContent({
  entry1,
  entry2,
  allKeys,
  selectedFields,
  onSelectedFieldsChange,
}: {
  entry1: MergeEntry;
  entry2: MergeEntry;
  allKeys: string[];
  selectedFields: Record<string, "entry1" | "entry2">;
  onSelectedFieldsChange: (fields: Record<string, "entry1" | "entry2">) => void;
}) {
  const formatValue = (value: unknown): string => {
    if (value === null || value === undefined) return "(empty)";
    if (typeof value === "boolean") return value ? "Yes" : "No";
    return String(value);
  };

  return (
    <div className="space-y-4 py-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-sm">Entry 1 (ID: {entry1.id})</h3>
          <div className="border rounded-lg p-3 bg-blue-50 dark:bg-blue-950">
            {allKeys.map((key) => (
              <div key={key} className="mb-2">
                <div className="text-xs font-medium text-gray-600 dark:text-gray-400">{key}</div>
                <div className="text-sm">{formatValue(entry1[key])}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold text-sm">Entry 2 (ID: {entry2.id})</h3>
          <div className="border rounded-lg p-3 bg-orange-50 dark:bg-orange-950">
            {allKeys.map((key) => (
              <div key={key} className="mb-2">
                <div className="text-xs font-medium text-gray-600 dark:text-gray-400">{key}</div>
                <div className="text-sm">{formatValue(entry2[key])}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t pt-4">
        <h3 className="font-semibold text-sm mb-3">Select values to keep:</h3>
        <div className="space-y-3">
          {allKeys.map((key) => (
            <div key={key} className="flex items-center gap-4">
              <label className="text-sm font-medium min-w-[120px]">{key}:</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name={`field-${key}`}
                    value="entry1"
                    checked={selectedFields[key] === "entry1"}
                    onChange={() =>
                      onSelectedFieldsChange({
                        ...selectedFields,
                        [key]: "entry1",
                      })
                    }
                    className="cursor-pointer"
                  />
                  <span className="text-sm">Entry 1</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name={`field-${key}`}
                    value="entry2"
                    checked={selectedFields[key] === "entry2"}
                    onChange={() =>
                      onSelectedFieldsChange({
                        ...selectedFields,
                        [key]: "entry2",
                      })
                    }
                    className="cursor-pointer"
                  />
                  <span className="text-sm">Entry 2</span>
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3">
        <p className="text-sm text-yellow-800 dark:text-yellow-200">
          <strong>Note:</strong> Entry 1 will be kept. Entry 2 will be deleted. All foreign key references pointing to Entry 2 will be updated to point to Entry
          1. Field values shown above are for reference only - the merge operation will keep Entry 1 and update references.
        </p>
      </div>
    </div>
  );
}
