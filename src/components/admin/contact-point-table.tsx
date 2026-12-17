"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ContactPointForm, ContactPointFormData } from "./contact-point-form";
import { AdminPagination } from "./admin-pagination";
import { AdminSearch } from "./admin-search";
import { MergeDialog, type MergeEntry } from "./merge-dialog";
import { DeleteConfirmButton } from "@/components/ui/confirm-dialog";
import { Pencil, Trash2, Plus, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { getEntriesByIds } from "@/actions/admin/get-entries-by-ids";
import { useQuery } from "@tanstack/react-query";

interface ContactPointTableProps {
  data: Array<{
    id: number;
    slug: string;
    name: string;
    email?: string | null;
    phone?: string | null;
    type: string;
  }>;
  total: number;
  currentPage: number;
  totalPages: number;
  limit: number;
  searchParams: Record<string, string | string[] | undefined>;
  onAdd: (_data: Omit<ContactPointFormData, "id">) => Promise<void>;
  onEdit: (_data: ContactPointFormData) => Promise<void>;
  onDelete: (_id: number) => Promise<void>;
  onMerge: (_keeperId: number, _duplicateId: number) => Promise<void>;
  tableName: string;
  tableDescription: string;
}

export function ContactPointTable({
  data,
  total,
  currentPage,
  totalPages,
  limit,
  searchParams,
  onAdd,
  onEdit,
  onDelete,
  onMerge,
  tableName,
  tableDescription,
}: ContactPointTableProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ContactPointFormData | undefined>();
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [selectedEntryIds, setSelectedEntryIds] = useState<number[]>([]);

  const { data: selectedEntriesData, isLoading: isSelectedEntriesLoading } = useQuery({
    queryKey: ["contact-point", "entries", selectedEntryIds],
    queryFn: () => getEntriesByIds("contact-point", selectedEntryIds),
    enabled: selectedEntryIds.length === 2,
  });

  const selectedEntries: MergeEntry[] = selectedEntriesData || [];

  const handleAdd = () => {
    setEditingItem(undefined);
    setIsFormOpen(true);
  };

  const handleEdit = (item: { id: number; slug: string; name: string; email?: string | null; phone?: string | null; type: string }) => {
    setEditingItem({
      id: item.id,
      slug: item.slug,
      name: item.name,
      email: item.email || null,
      phone: item.phone || null,
      type: item.type,
    });
    setIsFormOpen(true);
  };

  const handleDelete = async (id: number) => {
    setDeletingId(id);
    try {
      await onDelete(id);
      toast.success("Entry deleted successfully");
      // Remove from selected if it was selected
      setSelectedEntryIds((prev) => prev.filter((entryId) => entryId !== id));
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Failed to delete item. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleFormSubmit = async (data: ContactPointFormData) => {
    if (data.id) {
      await onEdit(data);
    } else {
      await onAdd(data);
    }
  };

  const handleSelectEntry = (id: number) => {
    setSelectedEntryIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((e) => e !== id);
      } else if (prev.length < 2) {
        return [...prev, id];
      } else {
        // Replace the first selected entry
        return [prev[1], id];
      }
    });
  };

  const handleMerge = async (keeperId: number, duplicateId: number) => {
    try {
      await onMerge(keeperId, duplicateId);
      setSelectedEntryIds([]);
      toast.success("Entries merged successfully");
    } catch (error) {
      console.error("Merge error:", error);
      toast.error(error instanceof Error ? error.message : "Failed to merge entries. Please try again.");
    }
  };

  const handleClearSelectedEntries = () => {
    setSelectedEntryIds([]);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">{tableName}</h2>
          <p className="text-gray-500 dark:text-gray-400">{tableDescription}</p>
        </div>
        <div className="flex gap-2">
          {isSelectedEntriesLoading && <Loader2 className="h-4 w-4 animate-spin" />}
          <Button variant="outline" size="sm" onClick={handleClearSelectedEntries} disabled={selectedEntryIds.length === 0}>
            Clear
          </Button>
          {selectedEntries.length === 2 && (
            <MergeDialog
              key={selectedEntryIds.join("-")}
              onMerge={handleMerge}
              entry1={selectedEntries[0] ?? null}
              entry2={selectedEntries[1] ?? null}
              tableName={tableName}
            />
          )}
          <Button onClick={handleAdd}>
            <Plus className="mr-2 h-4 w-4" />
            Add New
          </Button>
        </div>
      </div>

      <div className="flex justify-between items-center gap-4">
        <AdminSearch />
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Showing {data.length > 0 ? (currentPage - 1) * limit + 1 : 0}-{Math.min(currentPage * limit, total)} of {total} entries
        </div>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12"></TableHead>
              <TableHead>ID</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8">
                  <p className="text-gray-500 dark:text-gray-400">
                    {searchParams.q ? "No entries found matching your search." : 'No entries yet. Click "Add New" to create one.'}
                  </p>
                </TableCell>
              </TableRow>
            ) : (
              data.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <input
                      type="checkbox"
                      checked={selectedEntryIds.includes(item.id)}
                      onChange={() => handleSelectEntry(item.id)}
                      className="cursor-pointer"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell>
                    <code className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-sm">{item.slug}</code>
                  </TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.email || "-"}</TableCell>
                  <TableCell>{item.phone || "-"}</TableCell>
                  <TableCell>{item.type}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(item)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <DeleteConfirmButton onConfirm={() => handleDelete(item.id)} disabled={deletingId === item.id} itemName={item.slug}>
                        <Trash2 className="h-4 w-4" />
                      </DeleteConfirmButton>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <AdminPagination currentPage={currentPage} totalPages={totalPages} searchParams={searchParams} />

      <ContactPointForm
        key={editingItem?.id}
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSubmit={handleFormSubmit}
        initialData={editingItem}
        title={editingItem ? `Edit ${tableName}` : `Add ${tableName}`}
        description={editingItem ? `Update the ${tableName.toLowerCase()} information.` : `Create a new ${tableName.toLowerCase()} entry.`}
      />
    </div>
  );
}
