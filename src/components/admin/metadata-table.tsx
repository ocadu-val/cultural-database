"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AdminPagination } from "./admin-pagination";
import { AdminSearch } from "./admin-search";
import { DeleteConfirmButton } from "@/components/ui/confirm-dialog";
import { Pencil, Trash2, Plus } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

interface MetadataTableProps {
  data: Array<{
    id: number;
    slug: string;
    name: string;
    provinceCode: string;
    accessType: string;
    ownerName?: string | null;
  }>;
  total: number;
  currentPage: number;
  totalPages: number;
  limit: number;
  searchParams: Record<string, string | string[] | undefined>;
  onDelete: (_id: number) => Promise<void>;
  tableName: string;
  tableDescription: string;
}

export function MetadataTable({ data, total, currentPage, totalPages, limit, searchParams, onDelete, tableName, tableDescription }: MetadataTableProps) {
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleDelete = async (id: number) => {
    setDeletingId(id);
    try {
      await onDelete(id);
      toast.success("Metadata entry deleted successfully");
      // Remove from selected if it was selected
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Failed to delete item. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">{tableName}</h2>
          <p className="text-gray-500 dark:text-gray-400">{tableDescription}</p>
        </div>
        <div className="flex gap-2">
          <Button nativeButton={false} render={<Link href="/admin/metadata/new" />}>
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
              <TableHead>ID</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Province</TableHead>
              <TableHead>Access Type</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8">
                  <p className="text-gray-500 dark:text-gray-400">
                    {searchParams.q ? "No entries found matching your search." : 'No entries yet. Click "Add New" to create one.'}
                  </p>
                </TableCell>
              </TableRow>
            ) : (
              data.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell>
                    <code className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-sm">{item.slug}</code>
                  </TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.provinceCode}</TableCell>
                  <TableCell>{item.accessType}</TableCell>
                  <TableCell>{item.ownerName || "-"}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" nativeButton={false} render={<Link href={`/admin/metadata/${item.id}`} />}>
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
    </div>
  );
}
